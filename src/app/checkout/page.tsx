"use client";

import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase-browser";
import { Loader2 } from "lucide-react";

const supabase = createClient();

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && items.length === 0) {
      router.push('/cart');
    }
  }, [mounted, items.length, router]);

  if (!mounted) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-pulse">
        <div className="h-10 bg-brand-sand/20 rounded w-1/4 mb-8"></div>
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3">
             <div className="h-96 bg-brand-sand/10 rounded-2xl"></div>
          </div>
          <div className="lg:w-1/3">
             <div className="h-64 bg-brand-sand/10 rounded-2xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) return null;

  const subtotal = totalPrice;
  const shipping = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          items,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Checkout failed');
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: unknown) {
      console.error('Checkout error:', err);
      const errorMessage = err instanceof Error ? err.message : 'An error occurred during checkout. Please try again.';
      setError(errorMessage);
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-serif text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="bg-brand-sand/10 p-8 rounded-2xl border border-brand-sand shadow-sm">
        <h2 className="font-serif text-2xl font-semibold mb-6">Order Summary</h2>
        
        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
          {items.map((item, index) => (
            <div key={`${item.product.id}-${item.variant}`} className="flex gap-4 items-center">
              <div className="relative w-16 h-16 rounded overflow-hidden bg-brand-sand/20">
                {/* ⚡ Bolt: Performance Optimization
                    Eagerly load the first few images in the checkout list to improve Largest Contentful Paint (LCP)
                    as these items are immediately visible in the order summary upon navigating to checkout. */}
                <Image src={item.product.image} alt={item.product.name} fill sizes="64px" className="object-cover" priority={index < 3} />
                <span className="absolute -top-2 -right-2 bg-brand-orange text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
                  {item.quantity}
                </span>
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium line-clamp-2">{item.product.name}</h4>
                <p className="text-xs text-foreground/70">Qty: {item.quantity}</p>
              </div>
              <div className="font-medium">£{(item.product.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="space-y-3 text-sm mb-6 border-t border-brand-sand pt-4">
          <div className="flex justify-between">
            <span className="text-foreground/70">Subtotal</span>
            <span className="font-medium">£{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/70">Shipping</span>
            <span className="font-medium">{shipping === 0 ? 'Free' : `£${shipping.toFixed(2)}`}</span>
          </div>
        </div>
        
        <div className="border-t border-brand-sand pt-4 mb-8 text-lg font-bold flex justify-between items-center">
          <span>Total</span>
          <span>£{total.toFixed(2)}</span>
        </div>

        <form onSubmit={handleCheckout}>
          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="p-4 mb-4 bg-brand-terracotta/10 text-brand-terracotta rounded-lg text-sm border border-brand-terracotta/30"
            >
              {error}
            </div>
          )}
          <button 
            type="submit"
            disabled={isProcessing}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-full font-medium transition-colors bg-brand-green hover:bg-brand-green/90 text-white disabled:opacity-70 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:outline-none"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                Redirecting to Stripe...
              </>
            ) : (
              `Proceed to Payment (£${total.toFixed(2)})`
            )}
          </button>

          <div className="flex flex-wrap justify-center gap-6 mt-6 text-xs text-foreground/60">
            <span className="flex items-center gap-1.5"><span aria-hidden="true">🔒</span> Secure payment via Stripe</span>
            <span className="flex items-center gap-1.5"><span aria-hidden="true">🔄</span> 14-day easy returns</span>
            <span className="flex items-center gap-1.5"><span aria-hidden="true">🌱</span> Ethically sourced</span>
            <span className="flex items-center gap-1.5"><span aria-hidden="true">📦</span> Free UK shipping over £50</span>
            <span className="flex items-center gap-1.5"><span aria-hidden="true">🚚</span> Made to order: ~2 weeks delivery</span>
          </div>
        </form>

        <p className="text-center text-sm text-foreground/60 mt-4">
          You will be redirected to a secure Stripe page to complete your payment and shipping details.
        </p>
      </div>
    </div>
  );
}
