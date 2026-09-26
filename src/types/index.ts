export type Product = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  category: string;
  images?: string[];
  variants?: Record<string, unknown>;
  is_bestseller?: boolean;
  material?: string;
  care_instructions?: string;
  origin?: string;
  stock_quantity?: number;
  created_at?: string;
};

export type Order = {
  id: string;
  user_id?: string;
  status: 'pending' | 'paid' | 'shipped' | 'cancelled';
  total_amount: number;
  currency: string;
  items: Record<string, unknown>[];
  shipping_address?: Record<string, unknown>;
  stripe_session_id?: string;
  created_at: string;
};

export type Customer = {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  created_at: string;
  order_count?: number;
};
