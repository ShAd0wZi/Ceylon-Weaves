import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const id = (await params).id;
    const body = await req.json();
    const { is_read } = body;

    const { data: enquiry, error } = await supabaseAdmin
      .from('contact_enquiries')
      .update({ is_read })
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
