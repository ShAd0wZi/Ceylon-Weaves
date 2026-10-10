import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const { data: enquiries, error } = await supabaseAdmin
      .from('contact_enquiries')
      // ⚡ Bolt: Performance Optimization
      // Replaced `.select('*')` with explicitly requested fields for the admin contact enquiries list.
      // This prevents over-fetching unused data and reduces the database query payload size.
      .select('id, first_name, last_name, email, message, is_read, submitted_at, created_at')
      .order('submitted_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json({ enquiries });
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    return NextResponse.json({ error: 'Failed to fetch enquiries' }, { status: 500 });
  }
}
