import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    // ⚡ Bolt: Performance Optimization
    // Replaced `.select('*')` with explicitly requested fields for the admin products list.
    // This prevents over-fetching heavy text fields (like descriptions and HTML content)
    // reducing payload size, memory usage, and database query latency.
    const { data: products, error } = await supabaseAdmin
      .from('products')
      .select('id, name, category, price, stock_quantity, images, is_bestseller')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json({ products });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

import { z } from 'zod';

const productSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  category: z.string().min(1),
  images: z.array(z.string()).optional(),
  variants: z.any().optional(),
  is_bestseller: z.boolean().optional(),
  material: z.string().optional(),
  care_instructions: z.string().optional(),
  origin: z.string().optional(),
  stock_quantity: z.number().int().min(0).optional(),
});

export async function POST(req: Request) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const rawBody = await req.json().catch(() => ({}));
    const parsed = productSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.issues }, { status: 400 });
    }

    const { 
      name, slug, description, price, category, images, variants, is_bestseller,
      material, care_instructions, origin, stock_quantity
    } = parsed.data;

    const { data: product, error } = await supabaseAdmin
      .from('products')
      .insert([
        {
          name, slug, description, price, category, images, variants, is_bestseller,
          material, care_instructions, origin, stock_quantity
        }
      ])
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ product });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
