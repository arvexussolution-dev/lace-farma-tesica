CREATE TABLE public.contact_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 150),
 phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 30),
 email text CHECK (char_length(email) <= 254),
 location text NOT NULL CHECK (char_length(location) BETWEEN 2 AND 150),
 quantity text NOT NULL CHECK (char_length(quantity) BETWEEN 1 AND 150),
 frequency text NOT NULL CHECK (frequency IN ('Jednokratno','Nedeljno','Dva puta nedeljno','Mesečno','Dogovorno')),
 message text CHECK (char_length(message) <= 2000),
 consent boolean NOT NULL CHECK (consent = true),
 privacy_policy_url text NOT NULL
);
GRANT ALL ON public.contact_submissions TO service_role;
REVOKE ALL ON public.contact_submissions FROM anon, authenticated;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.contact_submissions IS 'Private wholesale enquiries; server-only writes; owner reads in Lovable Cloud.';