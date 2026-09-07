import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { CartItem } from "@/store/cartStore";

export async function POST(req: Request) {
  try {
    const { items, successUrl, cancelUrl } = await req.json() as { 
      items: CartItem[], 
      successUrl: string, 
      cancelUrl: string 
    };

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Convert cart items to Stripe line items
    const lineItems = items.map(item => ({
      price_data: {
        currency: 'gbp',
        product_data: {
          name: item.product.name,
          images: [item.product.image], // Stripe needs an array of images
        },
        // Stripe expects amounts in cents/pence
        unit_amount: Math.round(item.product.price * 100),
      },
      quantity: item.quantity,
    }));

    // Check if free shipping applies
    const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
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
    const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
