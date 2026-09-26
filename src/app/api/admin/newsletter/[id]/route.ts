import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { z } from 'zod';

const newsletterPatchSchema = z.object({
  is_active: z.boolean(),
});

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const id = (await params).id;
    const rawBody = await req.json().catch(() => ({}));
    const parsed = newsletterPatchSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.issues }, { status: 400 });
    }

    const { data: subscriber, error } = await supabaseAdmin
      .from('newsletter_subscribers')
      .update({ is_active: parsed.data.is_active })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ subscriber });
  } catch (error) {
    console.error('Error updating subscriber:', error);
    return NextResponse.json({ error: 'Failed to update subscriber' }, { status: 500 });
  }
}
