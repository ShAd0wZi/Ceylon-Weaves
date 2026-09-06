'use client';

import { useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import { useCartStore, Product } from '@/store/cartStore';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export function AddToCartButtonWithVariant({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, 1, selectedSize || undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Size selector */}
      <div>
        <p className="text-sm font-medium mb-3">Size</p>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 rounded border text-sm font-medium transition-colors ${
                selectedSize === size
                  ? 'bg-brand-orange text-white border-brand-orange'
                  : 'bg-white text-foreground border-brand-sand hover:border-brand-orange'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Add to Cart button */}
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
    </div>
  );
}
