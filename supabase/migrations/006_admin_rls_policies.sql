-- Admin RLS Policies for Ceylon Weaves

-- 1. Products
-- Allow admins to insert, update, and delete products
CREATE POLICY "Admins can insert products" ON products
  FOR INSERT WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true');

CREATE POLICY "Admins can update products" ON products
  FOR UPDATE USING ((auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true');

CREATE POLICY "Admins can delete products" ON products
  FOR DELETE USING ((auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true');

-- 2. Orders
-- Allow admins to view and update all orders
CREATE POLICY "Admins can view all orders" ON orders
  FOR SELECT USING ((auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true');

CREATE POLICY "Admins can update orders" ON orders
  FOR UPDATE USING ((auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true');

-- 3. Newsletter Subscribers
-- Allow admins to view and update subscribers
CREATE POLICY "Admins can view newsletter subscribers" ON newsletter_subscribers
  FOR SELECT USING ((auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true');

CREATE POLICY "Admins can update newsletter subscribers" ON newsletter_subscribers
  FOR UPDATE USING ((auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true');

-- 4. Contact Enquiries
-- Allow admins to view and update enquiries
CREATE POLICY "Admins can view contact enquiries" ON contact_enquiries
  FOR SELECT USING ((auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true');

CREATE POLICY "Admins can update contact enquiries" ON contact_enquiries
  FOR UPDATE USING ((auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true');
