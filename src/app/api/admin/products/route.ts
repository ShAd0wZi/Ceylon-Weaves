import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function GET() {
  try {
    const { data: products, error } = await supabaseAdmin
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json({ products });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      name, slug, description, price, category, images, variants, is_bestseller,
      material, care_instructions, origin, stock_quantity
    } = body;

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
