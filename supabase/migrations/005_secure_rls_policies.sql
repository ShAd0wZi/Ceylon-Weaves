-- 🛡️ Sentinel: Fix RLS / CAPTCHA Bypass Vulnerability
-- Drop the permissive policies that allowed any client with the anon key to bypass
-- the backend API (and thus CAPTCHA validation) and insert data directly.
DROP POLICY IF EXISTS "Allow insert for everyone" ON newsletter_subscribers;
DROP POLICY IF EXISTS "Allow insert for everyone" ON contact_enquiries;

-- We rely on the server-side API (using the service role key) to bypass RLS
-- and perform the inserts after CAPTCHA validation is successful.
