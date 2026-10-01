import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { createClient } from '@supabase/supabase-js';

export async function GET(req: Request) {
  // 🛡️ Sentinel: Secure Session Management
  // Extract token from request headers and explicitly pass it to getUser(token).
  // Relying on implicit global server-side state can lead to cross-tenant data leakage.
  const authHeader = req.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser(token);

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // 🛡️ Sentinel: Enforce Row Level Security (RLS)
  // Create a scoped Supabase client with the user's JWT to ensure RLS policies
  // are properly evaluated at the database level. Using the global anon client
  // without the JWT header would evaluate auth.uid() as null.
  const supabaseAuthClient = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    {
      global: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    }
  );

  // ⚡ Bolt: Performance Optimization
  // Replaced `.select('*')` with explicitly requested fields for the customer's orders list.
  // This prevents over-fetching heavy JSONB columns (`items`, `shipping_address`) that aren't needed on the list view,
  // reducing payload size, memory usage, and database query latency.
  const { data: orders, error } = await supabaseAuthClient
    .from('orders')
    .select('id, created_at, total_amount, status')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Orders fetch error:', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }

  return NextResponse.json({ orders });
}
