import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabase } from "@/lib/supabase";
import { z } from "zod";

// 🛡️ Sentinel: Fix Missing Input Validation
// Validate the incoming JSON payload to prevent malformed requests and potential DoS
// by limiting the number of items and ensuring valid positive quantities.
const checkoutSchema = z.object({
  items: z.array(
    z.object({
      product: z.object({
        id: z.string().uuid(),
        name: z.string().optional(),
        image: z.string().optional(),
        price: z.number().optional(),
      }),
      quantity: z.number().int().positive().max(10, "Maximum 10 per item"),
      variant: z.string().optional(),
    })
  ).min(1, "Cart is empty").max(100, "Too many items in cart"),
});


export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request payload", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { items } = parsed.data;



    // 🛡️ Sentinel: Fix Open Redirect / Host Header Injection
    // Rely on the server environment configuration for sensitive redirect URLs.
    // If NEXT_PUBLIC_SITE_URL is not set, use the request URL origin as a safe fallback
    const requestUrl = new URL(req.url);
    const origin = process.env.NEXT_PUBLIC_SITE_URL || requestUrl.origin;
    const successUrl = `${origin}/checkout/success`;
    const cancelUrl = `${origin}/cart`;

    // Try to get user ID for the checkout session
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');
    let userId = null;
    
    if (token) {
      const { data: { user } } = await supabase.auth.getUser(token);
      if (user) userId = user.id;
    }

    const productIds = items.map(item => item.product.id);
    const { data: dbProducts, error } = await supabase
      .from('products')
      .select('id, price, name, images')
      .in('id', productIds);

    if (error || !dbProducts) {
      console.error("Error fetching products from database:", error);
      return NextResponse.json({ error: "Error verifying product prices" }, { status: 500 });
    }

    // Create a dictionary of products for O(1) lookup
    const dbProductMap = new Map(dbProducts.map(p => [p.id, p]));

    // Convert cart items to Stripe line items
    const lineItems = items.map(item => {
      const dbProduct = dbProductMap.get(item.product.id);

      if (!dbProduct) {
        throw new Error(`Product not found: ${item.product.id}`);
      }

      return {
        price_data: {
          currency: 'gbp',
          product_data: {
            name: dbProduct.name || item.product.name,
            images: dbProduct.images && dbProduct.images.length > 0 ? [dbProduct.images[0]] : [item.product.image],
          },
          // Stripe expects amounts in cents/pence - using database price
          unit_amount: Math.round(dbProduct.price * 100),
        },
        quantity: item.quantity,
      };
    });

    // Check if free shipping applies using verified prices
    const subtotal = items.reduce((acc, item) => {
      const dbProduct = dbProductMap.get(item.product.id);
      const price = dbProduct ? dbProduct.price : item.product.price;
      return acc + (price * item.quantity);
    }, 0);
    const shippingAmount = subtotal > 50 ? 0 : 499; // 4.99 in pence

    if (shippingAmount > 0) {
      // Add custom shipping line item if not free
      // Alternatively use Stripe's Shipping Rates feature
    }

    // Create Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      billing_address_collection: 'required',
      shipping_address_collection: {
        allowed_countries: ['GB'], // UK domestic shipping only as requested
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: shippingAmount,
              currency: 'gbp',
            },
            display_name: shippingAmount === 0 ? 'Free Standard Shipping' : 'Standard Shipping',
            delivery_estimate: {
              minimum: { unit: 'business_day', value: 3 },
              maximum: { unit: 'business_day', value: 5 },
            },
          },
        },
      ],
      // Pass the product IDs in metadata for fulfilling the order later
      metadata: {
        cartItems: JSON.stringify(items.map(i => {
          const dbProduct = dbProductMap.get(i.product.id);
          return {
            id: i.product.id,
            quantity: i.quantity,
            price: dbProduct ? dbProduct.price : i.product.price,
            name: dbProduct ? dbProduct.name : i.product.name
          };
        })),
        userId: userId || '',
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (err: unknown) {
    console.error("Error creating checkout session:", err);
    return NextResponse.json({ error: "An error occurred while creating the checkout session" }, { status: 500 });
  }
}
