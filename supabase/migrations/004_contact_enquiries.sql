CREATE TABLE IF NOT EXISTS contact_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  is_read BOOLEAN DEFAULT FALSE
);

ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;

-- Only allow inserts from anyone (no auth needed to send a message)
CREATE POLICY "Allow insert for everyone" ON contact_enquiries
  FOR INSERT WITH CHECK (TRUE);

-- Only the service role (admin) can read enquiries
-- (Reading is done via the Supabase dashboard or a future admin panel)
