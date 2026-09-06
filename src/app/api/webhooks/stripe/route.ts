import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import Stripe from "stripe";

// Create a Supabase client with the service role key to bypass RLS for inserts
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

export async function POST(req: Request) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error("Webhook signature verification failed.", message);
    return NextResponse.json({ error: "Webhook Error" }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;

    // Parse cart items from session metadata
    let cartItems: Array<{ id: string; quantity: number; price: number; name: string }> = [];
    try {
      if (session.metadata?.cartItems) {
        cartItems = JSON.parse(session.metadata.cartItems);
      }
    } catch (e) {
      console.error("Error parsing cart metadata:", e);
    }

    // Attempt to look up user_id via Stripe customer email
    let userId: string | null = null;
    try {
      if (session.customer_details?.email) {
        const { data: profile } = await supabaseAdmin
          .from('users') // adjust table name if using profiles table
          .select('id')
          .eq('email', session.customer_details.email)
          .single();
        if (profile) userId = profile.id;
      }
    } catch {
      // user_id is optional — orders placed by guests will have null user_id
    }

    try {
      // Insert the order using the schema from migrations/003_orders_table.sql
      const { error: orderError } = await supabaseAdmin
        .from('orders')
        .insert({
          user_id: userId,
          stripe_session_id: session.id,
          status: 'paid',
          total_amount: session.amount_total ? session.amount_total / 100 : 0,
          currency: session.currency || 'gbp',
          items: cartItems,              // stored as JSONB
          shipping_address: session.collected_information?.shipping_details?.address || null,
        });

      if (orderError) {
        // If this is a duplicate (webhook fired twice), silently succeed
        if (orderError.code === '23505') {
          console.log('Order already exists for session', session.id);
        } else {
          throw orderError;
        }
      }
    } catch (dbError) {
      console.error("Error inserting order to Supabase:", dbError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
