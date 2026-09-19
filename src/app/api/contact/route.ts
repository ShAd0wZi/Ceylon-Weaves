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

const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(100, 'First name is too long'),
  lastName: z.string().min(1, 'Last name is required').max(100, 'Last name is too long'),
  email: z.string().email('Please provide a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000, 'Message is too long'),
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

    // Zod validation
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { firstName, lastName, email, message, cfTurnstileResponse } = parsed.data;

    // Turnstile validation
    const isHuman = await verifyTurnstile(cfTurnstileResponse);
    if (!isHuman) {
      return NextResponse.json({ error: 'Security check failed. Please try again.' }, { status: 400 });
    }

    const { error } = await supabaseAdmin.from('contact_enquiries').insert({
      first_name: firstName,
      last_name: lastName,
      email,
      message,
      submitted_at: new Date().toISOString(),
    });

    if (error) throw error;

    return NextResponse.json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Contact form error:', err);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
