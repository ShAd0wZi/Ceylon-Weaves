"use client";

import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useEffect } from "react";
import { useCartStore } from "@/store/cartStore";

export default function CheckoutSuccessPage() {
  const clearCart = useCartStore(state => state.clearCart);

  useEffect(() => {
    // Clear the cart when returning from successful Stripe checkout
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
      <CheckCircle className="w-20 h-20 text-brand-green mx-auto mb-8" />
      <h1 className="font-serif text-4xl font-bold">Thank you for your order!</h1>
      <p className="text-lg text-foreground/70">
        Your payment was successful and your order is being processed. 
        You will receive an email confirmation shortly.
      </p>
      
      <div className="pt-8">
        <Link 
          href="/shop"
          className="inline-block bg-brand-orange hover:bg-brand-orange/90 text-white px-8 py-4 rounded-full font-medium transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
