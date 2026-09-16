cat << 'INNER_EOF' > src/store/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant?: string;
}

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (product: Product, quantity?: number, variant?: string) => void;
  removeItem: (productId: string, variant?: string) => void;
  updateQuantity: (productId: string, quantity: number, variant?: string) => void;
  clearCart: () => void;
}

const calculateTotals = (items: CartItem[]) => {
  return items.reduce(
    (acc, item) => ({
      totalItems: acc.totalItems + item.quantity,
      totalPrice: acc.totalPrice + item.product.price * item.quantity,
    }),
    { totalItems: 0, totalPrice: 0 }
  );
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,
      addItem: (product, quantity = 1, variant) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id && item.variant === variant
          );

          let newItems;
          if (existingItem) {
            newItems = state.items.map((item) =>
              item.product.id === product.id && item.variant === variant
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
          } else {
            newItems = [...state.items, { product, quantity, variant }];
          }

          return { items: newItems, ...calculateTotals(newItems) };
        });
      },
      removeItem: (productId, variant) => {
        set((state) => {
          const newItems = state.items.filter(
            (item) => !(item.product.id === productId && item.variant === variant)
          );
          return { items: newItems, ...calculateTotals(newItems) };
        });
      },
      updateQuantity: (productId, quantity, variant) => {
        set((state) => {
          const newItems = state.items.map((item) =>
            item.product.id === productId && item.variant === variant
              ? { ...item, quantity: Math.max(1, quantity) }
              : item
          );
          return { items: newItems, ...calculateTotals(newItems) };
        });
      },
      clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 }),
    }),
    {
      name: 'ceylon-weaves-cart',
      version: 1, // bump version to trigger migration
      migrate: (persistedState: unknown, version: number) => {
        if (version === 0) {
          // Calculate initial totals for returning users whose cart lacked them
          const state = persistedState as { items?: CartItem[] };
          const items = state.items || [];
          return {
            ...state,
            ...calculateTotals(items)
          };
        }
        return persistedState as CartState;
      },
    }
  )
);
INNER_EOF
