import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  let body: { email?: unknown };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Valid email required' }, { status: 400 });
  }

  const { email } = body;

  // Validate email presence and format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== 'string' || !emailRegex.test(email)) {
    return NextResponse.json({ error: 'Valid email required' }, { status: 400 });
  }

  const { error } = await supabase
    .from('newsletter_subscribers')
    .insert({ email, subscribed_at: new Date().toISOString() });

  if (error) {
    // Postgres unique-violation error code
    if (error.code === '23505') {
      return NextResponse.json({ message: 'Already subscribed!' }, { status: 200 });
    }
    console.error('Newsletter insert error:', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }

  return NextResponse.json({ message: 'Subscribed successfully!' }, { status: 200 });
}
