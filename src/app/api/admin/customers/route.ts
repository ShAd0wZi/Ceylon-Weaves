import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    // ⚡ Bolt: Performance Optimization
    // By using Promise.all to fetch the independent users and orders queries concurrently,
    // we eliminate a server-side data fetching waterfall.
    // Impact: Reduces overall admin customers API latency.
    const [usersResponse, ordersResponse] = await Promise.all([
      supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      supabaseAdmin.from('orders').select('user_id')
    ]);

    const { data: { users }, error: usersError } = usersResponse;
    if (usersError) throw usersError;
    
    const { data: allOrders } = ordersResponse;
    const orderCounts: Record<string, number> = {};
    if (allOrders) {
      allOrders.forEach(order => {
        if (order.user_id) {
          orderCounts[order.user_id] = (orderCounts[order.user_id] || 0) + 1;
        }
      });
    }

    const customers = users.map(user => ({
      id: user.id,
      email: user.email,
      full_name: user.app_metadata?.full_name || user.user_metadata?.full_name || 'N/A',
      phone: user.phone || 'N/A',
      created_at: user.created_at,
      order_count: orderCounts[user.id] || 0
    }));

    return NextResponse.json({ customers });
  } catch (error) {
    console.error('Error fetching customers:', error);
    return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 });
  }
}
