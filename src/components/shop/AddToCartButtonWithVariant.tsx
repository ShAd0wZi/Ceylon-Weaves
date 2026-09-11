'use client';

import { useState, useMemo, useEffect } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import { useCartStore, Product } from '@/store/cartStore';

interface Variant {
  size?: string;
  collar?: string;
  price: number;
}

interface Props {
  product: Product;
  variants?: Variant[];
  description?: string;
}

export function AddToCartButtonWithVariant({ product, variants = [], description }: Props) {
  const addItem = useCartStore((state) => state.addItem);
  
  // Extract unique sizes and collars
  const availableSizes = useMemo(() => {
    const sizes = new Set<string>();
    variants.forEach(v => {
      if (v.size) sizes.add(v.size);
    });
    return Array.from(sizes);
  }, [variants]);

  const [selectedSize, setSelectedSize] = useState<string>(availableSizes.length > 0 ? availableSizes[0] : '');
  
  const availableCollars = useMemo(() => {
    const collars = new Set<string>();
    variants.forEach(v => {
      if (!selectedSize || v.size === selectedSize) {
        if (v.collar) collars.add(v.collar);
      }
    });
    return Array.from(collars).sort((a, b) => Number(a) - Number(b));
  }, [variants, selectedSize]);

  const [selectedCollar, setSelectedCollar] = useState<string>(availableCollars.length > 0 ? availableCollars[0] : '');

  // Reset collar when size changes, if the new size has collars
  useEffect(() => {
    if (availableCollars.length > 0 && !availableCollars.includes(selectedCollar)) {
      setSelectedCollar(availableCollars[0]);
    }
  }, [selectedSize, availableCollars, selectedCollar]);

  const [added, setAdded] = useState(false);

  const selectedVariant = useMemo(() => {
    if (variants.length === 0) return null;
    return variants.find(v => {
      const matchSize = selectedSize ? v.size === selectedSize : true;
      const matchCollar = selectedCollar ? v.collar === selectedCollar : true;
      return matchSize && matchCollar;
    }) || null;
  }, [variants, selectedSize, selectedCollar]);

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;

  const handleAdd = () => {
    if (variants.length > 0) {
      if (availableSizes.length > 0 && !selectedSize) {
        alert("Please select a size.");
        return;
      }
      if (availableCollars.length > 0 && !selectedCollar) {
        alert("Please select a collar size.");
        return;
      }
    }

    const productToAdd = {
      ...product,
      price: currentPrice
    };

    const variantParts = [];
    if (selectedSize) variantParts.push(`Size: ${selectedSize}`);
    if (selectedCollar) variantParts.push(`Collar: ${selectedCollar}`);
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
            <div className="flex flex-wrap gap-2">
              {availableSizes.map((size) => (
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
        )}

        {availableCollars.length > 0 && (
          <div>
            <p className="text-sm font-medium mb-3">Collar Size</p>
            <div className="flex flex-wrap gap-2">
              {availableCollars.map((collar) => (
                <button
                  key={collar}
                  onClick={() => setSelectedCollar(collar)}
                  className={`px-4 py-2 rounded border text-sm font-medium transition-colors ${
                    selectedCollar === collar
                      ? 'bg-brand-orange text-white border-brand-orange'
                      : 'bg-white text-foreground border-brand-sand hover:border-brand-orange'
                  }`}
                >
                  {collar}
                </button>
              ))}
            </div>
          </div>
        )}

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
    </div>
  );
}
