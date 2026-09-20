'use client';

import Link from 'next/link';
import { X, Search } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  images: string[];
  price: number;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const searchCacheRef = useRef<Map<string, Product[]>>(new Map());

  // Focus input when overlay opens
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      timeoutId = setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery('');

      setResults([]);
    }
    return () => {
      document.body.style.overflow = '';
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isOpen]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    // ⚡ Bolt: Performance Optimization
    // Cancel any pending request when user continues typing to prevent race conditions
    // and save network/database resources.
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const trimmedValue = value.trim();

    if (trimmedValue.length < 2) {
      setResults([]);
      return;
    }

    // ⚡ Bolt: Performance Optimization
    // Cache search results locally to eliminate redundant network and database
    // queries when the user backspaces or re-types a previous query.
    // Impact: Reduces API calls and provides instant feedback for cached queries.
    if (searchCacheRef.current.has(trimmedValue)) {
      setResults(searchCacheRef.current.get(trimmedValue)!);
      setLoading(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setLoading(true);

      abortControllerRef.current = new AbortController();

      try {
        const currentSignal = abortControllerRef.current.signal;

        const { data, error } = await supabase
          .from('products')
          .select('id,name,slug,images,price')
          .ilike('name', `%£{trimmedValue}%`)
          .limit(6)
          .abortSignal(currentSignal);

        if (currentSignal.aborted) {
          return;
        }

        if (error) {
          // Supabase uses 'AbortError' name in fetch implementation when aborted.
          // However, checking `currentSignal.aborted` is safer and covers more cases.
          console.error('Search error:', error);
        }

        const fetchedResults = (data as Product[]) ?? [];
        searchCacheRef.current.set(trimmedValue, fetchedResults);
        setResults(fetchedResults);
      } catch (err) {
        if (abortControllerRef.current?.signal.aborted) {
          return;
        }
        console.error('Search error:', err);
      } finally {
        if (!abortControllerRef.current?.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div id="search-overlay" className="fixed inset-0 z-50 flex flex-col items-center pt-24 px-4" role="dialog" aria-modal="true" aria-label="Search overlay">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80" onClick={onClose} aria-hidden="true" />

      {/* Content */}
      <div className="relative w-full max-w-2xl z-10">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
          aria-label="Close search"
        >
          <X className="w-7 h-7" aria-hidden="true" />
        </button>

        <div className="flex items-center border-b-2 border-white/40 focus-within:border-brand-orange transition-colors pb-2" role="combobox" aria-expanded={isOpen} aria-controls="search-results" aria-haspopup="listbox">
          <Search className="w-6 h-6 text-white/70 mr-3 flex-shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Search products..."
            aria-label="Search products"
            className="flex-1 bg-transparent text-white text-2xl placeholder:text-white/30 outline-none"
            autoComplete="off"
            aria-autocomplete="list"
          />
        </div>

        {/* Results */}
        {loading && (
          <p className="text-white/70 mt-6 text-center">Searching...</p>
        )}

        {!loading && results.length > 0 && (
          <ul id="search-results" role="listbox" aria-label="Search Results" className="mt-4 divide-y divide-white/10">
            {results.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/shop/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between py-3 px-2 text-white hover:bg-white/10 rounded transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none"
                >
                  <span className="text-base font-medium">{product.name}</span>
                  <span className="text-brand-orange text-sm ml-4 flex-shrink-0">
                    £{product.price.toFixed(2)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {!loading && results.length === 0 && query.length > 1 && (
          <p className="text-white/50 mt-6 text-center text-base">No products found.</p>
        )}
      </div>
    </div>
  );
}
