import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    // Total Revenue (Sum of all completed orders)
    const { data: revenueData, error: revError } = await supabaseAdmin
      .from('orders')
      .select('total_amount')
      .neq('status', 'cancelled');
      
    const totalRevenue = revenueData?.reduce((acc, order) => acc + (Number(order.total_amount) || 0), 0) || 0;

    // Total Orders
    const { count: totalOrders, error: ordersError } = await supabaseAdmin
      .from('orders')
      .select('*', { count: 'exact', head: true });

    // Total Customers (from auth.users)
    const { data: { users }, error: customersError } = await supabaseAdmin.auth.admin.listUsers();
    const totalCustomers = users ? users.length : 0;

    // Active Subscribers
    const { count: activeSubscribers, error: subsError } = await supabaseAdmin
      .from('newsletter_subscribers')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true);

    // Recent Orders (last 5)
    const { data: recentOrders, error: recentError } = await supabaseAdmin
      .from('orders')
      .select('*') // Can't easily join auth.users without a view, we'll map emails manually below
      .order('created_at', { ascending: false })
      .limit(5);

    if (revError || ordersError || customersError || subsError || recentError) {
      console.error('Error fetching admin stats', { revError, ordersError, customersError, subsError, recentError });
      return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
    }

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
