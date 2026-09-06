"use client";

import { useCartStore, Product } from "@/store/cartStore";
import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";

export function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore(state => state.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button 
      onClick={handleAdd}
      disabled={added}
      className={`w-full py-4 rounded-full font-medium flex items-center justify-center transition-colors ${
        added 
          ? 'bg-brand-green text-white' 
          : 'bg-brand-orange hover:bg-brand-orange/90 text-white'
      }`}
    >
      {added ? (
        <>
          <Check className="w-5 h-5 mr-2" />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingCart className="w-5 h-5 mr-2" />
          Add to Cart
        </>
      )}
    </button>
  );
}
