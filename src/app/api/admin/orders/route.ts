import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    // ⚡ Bolt: Performance Optimization
    // Replaced `.select('*')` with explicitly requested fields for the admin orders list.
    // This prevents over-fetching heavy JSONB columns (`items`, `shipping_address`) that aren't needed on the list view,
    // reducing payload size, memory usage, and database query latency.
    const { data: orders, error } = await supabaseAdmin
      .from('orders')
      .select('id, user_id, created_at, total_amount, status')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json({ orders });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}
