import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useCartStore, Product } from './cartStore';

// Mock localStorage for Zustand persist middleware
const localStorageMock = (function () {
  let store: Record<string, string> = {};
  return {
    getItem(key: string) {
      return store[key] || null;
    },
    setItem(key: string, value: string) {
      store[key] = value.toString();
    },
    removeItem(key: string) {
      delete store[key];
    },
    clear() {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

const mockProduct1: Product = {
  id: 'p1',
  slug: 'product-1',
  name: 'Product 1',
  price: 100,
  image: 'img1.jpg',
  category: 'cat1',
};

const mockProduct2: Product = {
  id: 'p2',
  slug: 'product-2',
  name: 'Product 2',
  price: 200,
  image: 'img2.jpg',
  category: 'cat2',
};

describe('cartStore', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useCartStore.getState().clearCart();
  });

  describe('addItem', () => {
    it('should add a new product to an empty cart', () => {
      useCartStore.getState().addItem(mockProduct1);

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0]).toEqual({
        product: mockProduct1,
        quantity: 1,
        variant: undefined,
      });
    });

    it('should add a new product with specific quantity and variant', () => {
      useCartStore.getState().addItem(mockProduct1, 3, 'Red');

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0]).toEqual({
        product: mockProduct1,
        quantity: 3,
        variant: 'Red',
      });
    });

    it('should increment quantity if the same product and variant is added again', () => {
      useCartStore.getState().addItem(mockProduct1, 2, 'Red');
      useCartStore.getState().addItem(mockProduct1, 1, 'Red');

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].quantity).toBe(3);
    });

    it('should add as a separate item if variant is different', () => {
      useCartStore.getState().addItem(mockProduct1, 2, 'Red');
      useCartStore.getState().addItem(mockProduct1, 1, 'Blue');

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(2);
      expect(items[0]).toMatchObject({ quantity: 2, variant: 'Red' });
      expect(items[1]).toMatchObject({ quantity: 1, variant: 'Blue' });
    });
  });

  describe('removeItem', () => {
    it('should remove an item from the cart', () => {
      useCartStore.getState().addItem(mockProduct1);
      useCartStore.getState().addItem(mockProduct2);

      useCartStore.getState().removeItem('p1');

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].product.id).toBe('p2');
    });

    it('should remove a specific variant of an item', () => {
      useCartStore.getState().addItem(mockProduct1, 1, 'Red');
      useCartStore.getState().addItem(mockProduct1, 1, 'Blue');

      useCartStore.getState().removeItem('p1', 'Red');

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].variant).toBe('Blue');
    });

    it('should do nothing if item does not exist', () => {
      useCartStore.getState().addItem(mockProduct1);
      useCartStore.getState().removeItem('non-existent');

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
    });
  });

  describe('updateQuantity', () => {
    it('should update the quantity of a specific item', () => {
      useCartStore.getState().addItem(mockProduct1, 1);
      useCartStore.getState().updateQuantity('p1', 5);

      const items = useCartStore.getState().items;
      expect(items[0].quantity).toBe(5);
    });

    it('should enforce a minimum quantity of 1', () => {
      useCartStore.getState().addItem(mockProduct1, 3);
      useCartStore.getState().updateQuantity('p1', 0);

      const items = useCartStore.getState().items;
      expect(items[0].quantity).toBe(1);

      useCartStore.getState().updateQuantity('p1', -5);
      expect(useCartStore.getState().items[0].quantity).toBe(1);
    });

    it('should update quantity of a specific variant', () => {
      useCartStore.getState().addItem(mockProduct1, 1, 'Red');
      useCartStore.getState().addItem(mockProduct1, 1, 'Blue');

      useCartStore.getState().updateQuantity('p1', 5, 'Blue');

      const items = useCartStore.getState().items;
      expect(items.find(i => i.variant === 'Red')?.quantity).toBe(1);
      expect(items.find(i => i.variant === 'Blue')?.quantity).toBe(5);
    });
  });

  describe('clearCart', () => {
    it('should empty the cart', () => {
      useCartStore.getState().addItem(mockProduct1);
      useCartStore.getState().addItem(mockProduct2);

      expect(useCartStore.getState().items).toHaveLength(2);

      useCartStore.getState().clearCart();

      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });

  describe('computed values (totalItems, totalPrice)', () => {
    it('should correctly calculate totalItems', () => {
      expect(useCartStore.getState().totalItems()).toBe(0);

      useCartStore.getState().addItem(mockProduct1, 2);
      useCartStore.getState().addItem(mockProduct2, 3);

      expect(useCartStore.getState().totalItems()).toBe(5);
    });

    it('should correctly calculate totalPrice', () => {
      expect(useCartStore.getState().totalPrice()).toBe(0);

      useCartStore.getState().addItem(mockProduct1, 2); // 2 * 100 = 200
      useCartStore.getState().addItem(mockProduct2, 3); // 3 * 200 = 600

      expect(useCartStore.getState().totalPrice()).toBe(800);
    });
  });
});
