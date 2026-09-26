import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { z } from 'zod';

const enquiryPatchSchema = z.object({
  is_read: z.boolean(),
});

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const id = (await params).id;
    const rawBody = await req.json().catch(() => ({}));
    const parsed = enquiryPatchSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.issues }, { status: 400 });
    }

    const { data: enquiry, error } = await supabaseAdmin
      .from('contact_enquiries')
      .update({ is_read: parsed.data.is_read })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ enquiry });
  } catch (error) {
    console.error('Error updating enquiry:', error);
    return NextResponse.json({ error: 'Failed to update enquiry' }, { status: 500 });
  }
}
