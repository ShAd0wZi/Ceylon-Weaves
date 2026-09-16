'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-[3/4] rounded-2xl bg-brand-sand/20 flex items-center justify-center">
        <span className="text-foreground/40 text-sm">No image</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main large image */}
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-brand-sand/20">
        <Image
          src={images[selectedIndex]}
          alt={`${productName} view ${selectedIndex + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-opacity duration-300"
          priority
        />
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div
          className="flex flex-row gap-2 flex-wrap"
          role="group"
          aria-label="Product image thumbnails"
        >
          {images.map((src, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              aria-pressed={index === selectedIndex}
              className={`relative w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 ${
                index === selectedIndex
                  ? 'border-brand-orange'
                  : 'border-transparent'
              }`}
              aria-label={`View image ${index + 1}`}
            >
              <Image
                src={src}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
