import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    // ⚡ Bolt: Performance Optimization
    // Prevent over-fetching by requesting exactly the fields needed by the UI
    // rather than using .select('*')
    const { data: subscribers, error } = await supabaseAdmin
      .from('newsletter_subscribers')
      .select('id, email, is_active, subscribed_at, created_at')
      .order('subscribed_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json({ subscribers });
  } catch (error) {
    console.error('Error fetching newsletter subscribers:', error);
    return NextResponse.json({ error: 'Failed to fetch subscribers' }, { status: 500 });
  }
}
