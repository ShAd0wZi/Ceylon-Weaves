import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

// Create a Supabase client with the service role key to bypass RLS for inserts
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

const newsletterSchema = z.object({
  email: z.string().email('Valid email required'),
  cfTurnstileResponse: z.string().optional(),
});

async function verifyTurnstile(token?: string) {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  if (!secretKey) return true; // Gracefully bypass if not configured yet
  if (!token) return false;

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: `secret=${encodeURIComponent(secretKey)}&response=${encodeURIComponent(token)}`,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    const data = await res.json();
    return data.success;
  } catch (err) {
    console.error('Turnstile verification failed:', err);
    return false;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate with Zod
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { email, cfTurnstileResponse } = parsed.data;

    // Turnstile validation
    const isHuman = await verifyTurnstile(cfTurnstileResponse);
    if (!isHuman) {
      return NextResponse.json({ error: 'Security check failed. Please try again.' }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from('newsletter_subscribers')
      .insert({ email, subscribed_at: new Date().toISOString() });

    if (error) {
      // Postgres unique-violation error code
      if (error.code === '23505') {
        // 🛡️ Sentinel: Fix User Enumeration Risk
        // Always use a generic success message to prevent leaking whether an email is already subscribed.
        return NextResponse.json({ message: 'Subscribed successfully!' }, { status: 200 });
      }
      console.error('Newsletter insert error:', error);
      return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }

    return NextResponse.json({ message: 'Subscribed successfully!' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Valid email required' }, { status: 400 });
  }
}
