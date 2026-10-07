import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    // ⚡ Bolt: Performance Optimization
    // By using Promise.all to fetch the 5 independent dashboard queries concurrently,
    // we eliminate a severe server-side data fetching waterfall.
    // Impact: Reduces overall admin dashboard API latency significantly.
    const [
      revenueResponse,
      ordersResponse,
      customersResponse,
      subsResponse,
      recentOrdersResponse
    ] = await Promise.all([
      // Total Revenue (Sum of all completed orders)
      supabaseAdmin.from('orders').select('total_amount').neq('status', 'cancelled'),
      // Total Orders
      // ⚡ Bolt: Performance Optimization
      // Explicitly selecting minimal column 'id' instead of '*' for count queries to avoid over-fetching
      supabaseAdmin.from('orders').select('id', { count: 'exact', head: true }),
      // Total Customers (from auth.users)
      supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      // Active Subscribers
      // ⚡ Bolt: Performance Optimization
      // Explicitly selecting minimal column 'id' instead of '*' for count queries to avoid over-fetching
      supabaseAdmin.from('newsletter_subscribers').select('id', { count: 'exact', head: true }).eq('is_active', true),
      // Recent Orders (last 5)
      // ⚡ Bolt: Performance Optimization
      // Replaced '*' with explicitly required fields to prevent over-fetching
      // Impact: Reduces payload size and latency.
      supabaseAdmin.from('orders').select('id, user_id, created_at, total_amount, status').order('created_at', { ascending: false }).limit(5)
    ]);

    const { data: revenueData, error: revError } = revenueResponse;
    const { count: totalOrders, error: ordersError } = ordersResponse;
    const { data: { users }, error: customersError } = customersResponse;
    const { count: activeSubscribers, error: subsError } = subsResponse;
    const { data: recentOrders, error: recentError } = recentOrdersResponse;

    if (revError || ordersError || customersError || subsError || recentError) {
      console.error('Error fetching admin stats', { revError, ordersError, customersError, subsError, recentError });
      return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
    }

    const totalRevenue = (revenueData?.reduce((acc, order) => acc + (Number(order.total_amount) || 0), 0) || 0) / 100;
    const totalCustomers = users ? users.length : 0;

    return NextResponse.json({
      totalRevenue,
      totalOrders,
      totalCustomers,
      activeSubscribers,
      recentOrders
    });
  } catch (error) {
    console.error('Unexpected error fetching admin stats:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
