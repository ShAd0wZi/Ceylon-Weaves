import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { CartItem } from "@/store/cartStore";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { items } = await req.json() as {
      items: CartItem[]
    };

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // 🛡️ Sentinel: Fix Open Redirect / Host Header Injection
    // Do not trust the 'Origin' header from the client as it can be spoofed in direct API requests.
    // Always rely on the server environment configuration for sensitive redirect URLs.
    const origin = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const successUrl = `${origin}/checkout/success`;
    const cancelUrl = `${origin}/cart`;

    const productIds = items.map(item => item.product.id);
    const { data: dbProducts, error } = await supabase
      .from('products')
      .select('id, price, name, images')
      .in('id', productIds);

    if (error || !dbProducts) {
      console.error("Error fetching products from database:", error);
      return NextResponse.json({ error: "Error verifying product prices" }, { status: 500 });
    }

    // Create a dictionary for O(1) product lookups
    const dbProductsMap = new Map();
    dbProducts.forEach(p => dbProductsMap.set(p.id, p));

    // Convert cart items to Stripe line items
    const lineItems = items.map(item => {
      const dbProduct = dbProductsMap.get(item.product.id);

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
      const dbProduct = dbProductsMap.get(item.product.id);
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
        cartItems: JSON.stringify(items.map(i => ({ id: i.product.id, quantity: i.quantity }))),
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (err: unknown) {
    console.error("Error creating checkout session:", err);
    return NextResponse.json({ error: "An error occurred while creating the checkout session" }, { status: 500 });
  }
}
