'use client';

import { useState, useMemo } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import { useCartStore, Product } from '@/store/cartStore';

interface Variant {
  size?: string;
  price: number;
}

interface Props {
  product: Product;
  variants?: Variant[];
  description?: string;
}

export function AddToCartButtonWithVariant({ product, variants = [], description }: Props) {
  const addItem = useCartStore((state) => state.addItem);
  
  // Extract unique sizes
  const availableSizes = useMemo(() => {
    const sizes = new Set<string>();
    variants.forEach(v => {
      if (v.size) sizes.add(v.size);
    });
    return Array.from(sizes);
  }, [variants]);

  const [selectedSize, setSelectedSize] = useState<string>(availableSizes.length > 0 ? availableSizes[0] : '');
  
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string>('');

  const selectedVariant = useMemo(() => {
    if (variants.length === 0) return null;
    return variants.find(v => {
      return selectedSize ? v.size === selectedSize : true;
    }) || null;
  }, [variants, selectedSize]);

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;

  const handleAdd = () => {
    if (variants.length > 0) {
      if (availableSizes.length > 0 && !selectedSize) {
        setError("Please select a size.");
        return;
      }
    }

    const productToAdd = {
      ...product,
      price: currentPrice
    };

    const variantParts = [];
    if (selectedSize) variantParts.push(`Size: ${selectedSize}`);
    const variantString = variantParts.join(', ');

    addItem(productToAdd, 1, variantString || undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-2xl font-medium">£{Number(currentPrice).toFixed(2)}</p>
      </div>

      <div className="prose prose-sm text-foreground/80">
        <p>
          {description ||
            "Authentic Sri Lankan handloom woven with care. This piece embodies the rich textile heritage of our artisans, bringing timeless elegance and ethical craftsmanship to your wardrobe."}
        </p>
        <p>
          Due to the handcrafted nature of this item, slight variations in
          weave and color may occur, adding to its unique charm.
        </p>
      </div>

      <div className="pt-8 border-t border-brand-sand space-y-6">
        {availableSizes.length > 0 && (
          <div>
            <p className="text-sm font-medium mb-3">Size</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Select size">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    setSelectedSize(size);
                    setError('');
                  }}
                  aria-pressed={selectedSize === size}
                  className={`px-4 py-2 rounded border text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none ${
                    selectedSize === size
                      ? 'bg-brand-orange text-white border-brand-orange'
                      : 'bg-background text-foreground border-brand-sand hover:border-brand-orange'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {error && (
              <p className="text-brand-terracotta text-sm mt-2" role="alert" aria-live="polite">
                {error}
              </p>
            )}
          </div>
        )}


        <button
          onClick={handleAdd}
          disabled={added}
          aria-live="polite"
          className={`w-full py-4 rounded-full font-medium flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-orange focus-visible:outline-none ${
            added
              ? 'bg-brand-green text-white'
              : 'bg-brand-orange hover:bg-brand-orange/90 text-white'
          }`}
        >
          {added ? (
            <>
              <Check className="w-5 h-5 mr-2" aria-hidden="true" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5 mr-2" aria-hidden="true" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
