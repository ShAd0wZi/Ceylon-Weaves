-- Drop the insecure "Allow insert for everyone" policies
-- This forces all inserts to go through our secure Next.js API routes where CAPTCHA is validated.
DROP POLICY IF EXISTS "Allow insert for everyone" ON newsletter_subscribers;
DROP POLICY IF EXISTS "Allow insert for everyone" ON contact_enquiries;

-- Also explicitly restrict public inserts to make it clear.
-- (By default, when RLS is enabled and no insert policy exists for the anon role, inserts are denied).
-- We do not need to create a restrictive policy, the absence of an allowing policy is sufficient.