import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore, Product } from './cartStore';

const mockProduct1: Product = {
  id: 'p1',
  slug: 'product-1',
  name: 'Product 1',
  price: 10,
  image: 'image1.jpg',
  category: 'cat1',
};

const mockProduct2: Product = {
  id: 'p2',
  slug: 'product-2',
  name: 'Product 2',
  price: 20,
  image: 'image2.jpg',
  category: 'cat2',
};

describe('cartStore', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  describe('initial state', () => {
    it('should start with an empty cart', () => {
      expect(useCartStore.getState().items).toEqual([]);
      expect(useCartStore.getState().totalItems()).toBe(0);
      expect(useCartStore.getState().totalPrice()).toBe(0);
    });
  });

  describe('addItem', () => {
    it('should add a new item to the cart', () => {
      useCartStore.getState().addItem(mockProduct1);

      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0]).toEqual({
        product: mockProduct1,
        quantity: 1,
        variant: undefined,
      });
    });

    it('should add multiple different items', () => {
      useCartStore.getState().addItem(mockProduct1);
      useCartStore.getState().addItem(mockProduct2, 2);

      const { items } = useCartStore.getState();
      expect(items).toHaveLength(2);
      expect(items[0].product.id).toBe('p1');
      expect(items[1].product.id).toBe('p2');
      expect(items[1].quantity).toBe(2);
    });

    it('should increase quantity if item already exists in cart', () => {
      useCartStore.getState().addItem(mockProduct1);
      useCartStore.getState().addItem(mockProduct1, 2);

      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0].quantity).toBe(3);
    });

    it('should treat items with different variants as distinct items', () => {
      useCartStore.getState().addItem(mockProduct1, 1, 'Red');
      useCartStore.getState().addItem(mockProduct1, 1, 'Blue');
      useCartStore.getState().addItem(mockProduct1, 2, 'Red');

      const { items } = useCartStore.getState();
      expect(items).toHaveLength(2);

      const redItem = items.find(i => i.variant === 'Red');
      const blueItem = items.find(i => i.variant === 'Blue');

      expect(redItem?.quantity).toBe(3);
      expect(blueItem?.quantity).toBe(1);
    });
  });

  describe('removeItem', () => {
    it('should remove an item from the cart', () => {
      useCartStore.getState().addItem(mockProduct1);
      useCartStore.getState().addItem(mockProduct2);

      useCartStore.getState().removeItem('p1');

      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0].product.id).toBe('p2');
    });

    it('should only remove the specific variant of an item', () => {
      useCartStore.getState().addItem(mockProduct1, 1, 'Red');
      useCartStore.getState().addItem(mockProduct1, 1, 'Blue');

      useCartStore.getState().removeItem('p1', 'Red');

      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0].variant).toBe('Blue');
    });

    it('should do nothing if item does not exist', () => {
      useCartStore.getState().addItem(mockProduct1);

      useCartStore.getState().removeItem('p2');

      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
    });
  });

  describe('updateQuantity', () => {
    it('should update the quantity of an item', () => {
      useCartStore.getState().addItem(mockProduct1, 1);

      useCartStore.getState().updateQuantity('p1', 5);

      const { items } = useCartStore.getState();
      expect(items[0].quantity).toBe(5);
    });

    it('should not update quantity below 1', () => {
      useCartStore.getState().addItem(mockProduct1, 5);

      useCartStore.getState().updateQuantity('p1', 0);

      const { items } = useCartStore.getState();
      expect(items[0].quantity).toBe(1);

      useCartStore.getState().updateQuantity('p1', -5);
      expect(useCartStore.getState().items[0].quantity).toBe(1);
    });

    it('should update quantity for a specific variant', () => {
      useCartStore.getState().addItem(mockProduct1, 1, 'Red');
      useCartStore.getState().addItem(mockProduct1, 1, 'Blue');

      useCartStore.getState().updateQuantity('p1', 3, 'Red');

      const { items } = useCartStore.getState();
      const redItem = items.find(i => i.variant === 'Red');
      const blueItem = items.find(i => i.variant === 'Blue');

      expect(redItem?.quantity).toBe(3);
      expect(blueItem?.quantity).toBe(1);
    });
  });

  describe('clearCart', () => {
    it('should remove all items from the cart', () => {
      useCartStore.getState().addItem(mockProduct1);
      useCartStore.getState().addItem(mockProduct2);

      useCartStore.getState().clearCart();

      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });

  describe('computed values (totalItems, totalPrice)', () => {
    it('should calculate total items correctly', () => {
      useCartStore.getState().addItem(mockProduct1, 2);
      useCartStore.getState().addItem(mockProduct2, 3);
      useCartStore.getState().addItem(mockProduct1, 1, 'Variant'); // Different variant

      expect(useCartStore.getState().totalItems()).toBe(6);
    });

    it('should calculate total price correctly', () => {
      // mockProduct1 is 10, mockProduct2 is 20
      useCartStore.getState().addItem(mockProduct1, 2); // 20
      useCartStore.getState().addItem(mockProduct2, 3); // 60
      useCartStore.getState().addItem(mockProduct1, 1, 'Variant'); // 10

      expect(useCartStore.getState().totalPrice()).toBe(90);
    });
  });
});
