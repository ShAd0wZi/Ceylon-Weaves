import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import Stripe from "stripe";

// Create a Supabase client with the service role key to bypass RLS for inserts
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '', // Using anon fallback if service key missing, but usually a bad idea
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
  } catch (err: any) {
    console.error("Webhook signature verification failed.", err.message);
    return NextResponse.json({ error: "Webhook Error" }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    
    // Parse metadata
    let items = [];
    try {
      if (session.metadata?.cartItems) {
        items = JSON.parse(session.metadata.cartItems);
      }
    } catch (e) {
      console.error("Error parsing cart metadata:", e);
    }

    try {
      // 1. Create the order
      const { data: order, error: orderError } = await supabaseAdmin
        .from('orders')
        .insert({
          total: session.amount_total ? session.amount_total / 100 : 0,
          status: 'paid',
          stripe_session_id: session.id,
          shipping_address: session.shipping_details?.address || null,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // 2. Insert order items
      if (order && items.length > 0) {
        const orderItems = items.map((item: any) => ({
          order_id: order.id,
          product_id: item.id,
          quantity: item.quantity,
          price: 0, // In a real app, you might want to store the actual price paid per item. We'd fetch it or pass it.
        }));

        const { error: itemsError } = await supabaseAdmin
          .from('order_items')
          .insert(orderItems);

        if (itemsError) throw itemsError;
      }
    } catch (dbError) {
      console.error("Error inserting order to Supabase:", dbError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
