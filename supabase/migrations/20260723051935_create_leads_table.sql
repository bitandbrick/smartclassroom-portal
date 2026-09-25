/*
# Create leads table for demo requests

1. New Tables
- `leads`
  - `id` (uuid, primary key)
  - `name` (text, not null) — person requesting the demo
  - `email` (text, not null) — work email for reply
  - `school` (text, not null) — school name
  - `role` (text, nullable) — role/title of the requester
  - `size` (text, nullable) — approximate student count range
  - `current_stack` (text, nullable) — what tools they currently use
  - `message` (text, nullable) — free-text message
  - `ip_hash` (text, nullable) — SHA-256 hash of the submitter IP for rate limiting
  - `created_at` (timestamptz, default now()) — server-side timestamp

2. Security
- Enable RLS on `leads`.
- Allow anon INSERT so the public demo form can submit leads.
- Allow anon SELECT on the health check (no — leads are never exposed without the token; the edge function uses the service role key to read).
- The edge function handles rate limiting and bearer-token protection for GET /api/leads.
- INSERT policy is open to anon because the form has no auth; the edge function validates and rate-limits.
- No SELECT/UPDATE/DELETE policies for anon — the service role key (used by the edge function) bypasses RLS.

3. Notes
- The `ip_hash` column stores a SHA-256 hash of the client IP for rate-limit accounting.
- The edge function uses the service role key to read leads for the protected GET endpoint.
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  school text NOT NULL,
  role text,
  size text,
  current_stack text,
  message text,
  ip_hash text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow anon to insert leads (the demo form has no auth)
DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- No SELECT/UPDATE/DELETE for anon — the edge function uses the service role key
-- which bypasses RLS, and only serves data when the bearer token matches.

-- Index for ordering by created_at (newest first)
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
