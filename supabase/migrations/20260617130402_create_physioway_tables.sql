-- Leads table for capturing potential patients
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  service_interest TEXT,
  source TEXT DEFAULT 'website',
  message TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'consulted', 'converted', 'lost')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Appointments table
CREATE TABLE appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  service TEXT NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled', 'no_show')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Newsletter subscribers
CREATE TABLE subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Public INSERT policies (anyone can submit forms)
CREATE POLICY "insert_leads" ON leads FOR INSERT
  TO anon WITH CHECK (true);
CREATE POLICY "insert_appointments" ON appointments FOR INSERT
  TO anon WITH CHECK (true);
CREATE POLICY "insert_subscribers" ON subscribers FOR INSERT
  TO anon WITH CHECK (true);

-- Authenticated read policies (clinic staff)
CREATE POLICY "select_leads" ON leads FOR SELECT
  TO authenticated USING (true);
CREATE POLICY "select_appointments" ON appointments FOR SELECT
  TO authenticated USING (true);
CREATE POLICY "select_subscribers" ON subscribers FOR SELECT
  TO authenticated USING (true);

-- Authenticated update policies
CREATE POLICY "update_leads" ON leads FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "update_appointments" ON appointments FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
