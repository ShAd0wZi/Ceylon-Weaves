-- Ceylon Weaves Supabase Schema

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Products Table
create table products (
  id uuid default uuid_generate_v4() primary key,
  slug text unique not null,
  name text not null,
  description text,
  price numeric(10, 2) not null,
  category text not null,
  images text[] default array[]::text[],
  variants jsonb default '[]'::jsonb,
  is_bestseller boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Customers Table (extends auth.users)
create table customers (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  phone text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Orders Table
create table orders (
  id uuid default uuid_generate_v4() primary key,
  customer_id uuid references customers(id) on delete set null,
  status text not null default 'pending', -- pending, paid, shipped, cancelled
  total numeric(10, 2) not null,
  stripe_session_id text,
  shipping_address jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Order Items Table
create table order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references orders(id) on delete cascade not null,
  product_id uuid references products(id) on delete set null,
  quantity integer not null,
  price numeric(10, 2) not null,
  variant jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Newsletter Subscribers
create table newsletter_subscribers (
  id uuid default uuid_generate_v4() primary key,
  email text unique not null,
  subscribed_at timestamp with time zone default timezone('utc'::text, now()) not null,
  is_active boolean default true
);

-- Row Level Security (RLS) Policies

-- Products: Anyone can read, only authenticated admins (or service role) can write
alter table products enable row level security;
create policy "Allow public read access to products" on products for select using (true);

-- Customers: Users can only read/update their own data
alter table customers enable row level security;
create policy "Users can view own customer record" on customers for select using (auth.uid() = id);
create policy "Users can update own customer record" on customers for update using (auth.uid() = id);

-- Orders: Users can only view their own orders
alter table orders enable row level security;
create policy "Users can view own orders" on orders for select using (auth.uid() = customer_id);
create policy "Users can insert own orders" on orders for insert with check (auth.uid() = customer_id);

-- Order Items: Users can only view items for their own orders
alter table order_items enable row level security;
create policy "Users can view own order items" on order_items for select using (
  exists (select 1 from orders where orders.id = order_items.order_id and orders.customer_id = auth.uid())
);
create policy "Users can insert own order items" on order_items for insert with check (
  exists (select 1 from orders where orders.id = order_items.order_id and orders.customer_id = auth.uid())
);

-- Newsletter Subscribers: Anyone can insert, only admins can view
alter table newsletter_subscribers enable row level security;
create policy "Allow public insert to newsletter_subscribers" on newsletter_subscribers for insert with check (true);