/*
  # Portfolio Management and Tracking Infrastructure

  ## New Tables Created
  
  ### 1. portfolio_projects
  - `id` (uuid, primary key) - Unique identifier for each project
  - `title` (text) - Project title
  - `client` (text) - Client name/type
  - `description` (text) - Project description
  - `image_url` (text) - URL to project image
  - `project_url` (text) - Link to live project
  - `tags` (text[]) - Array of technology tags
  - `display_order` (integer) - Order for displaying projects
  - `is_active` (boolean) - Whether project is visible
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. tracking_pixels
  - `id` (uuid, primary key) - Unique identifier
  - `pixel_type` (text) - Type of pixel (facebook, google, tiktok, gtm)
  - `pixel_id` (text) - The pixel/tracking ID
  - `is_active` (boolean) - Whether pixel is enabled
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 3. leads (enhancement)
  - Add `source` (text) - Lead source tracking
  - Add `utm_campaign` (text) - UTM campaign parameter
  - Add `utm_source` (text) - UTM source parameter
  - Add `utm_medium` (text) - UTM medium parameter
  - Add `utm_content` (text) - UTM content parameter
  - Add `utm_term` (text) - UTM term parameter
  - Add `referrer` (text) - HTTP referrer

  ## Security
  - Enable RLS on all new tables
  - Add policies for authenticated access only
*/

-- Create portfolio_projects table
CREATE TABLE IF NOT EXISTS portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  client text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  project_url text NOT NULL,
  tags text[] DEFAULT '{}',
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on portfolio_projects
ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view active projects
CREATE POLICY "Anyone can view active portfolio projects"
  ON portfolio_projects
  FOR SELECT
  USING (is_active = true);

-- Policy: Authenticated users can manage projects (for admin panel)
CREATE POLICY "Authenticated users can insert portfolio projects"
  ON portfolio_projects
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update portfolio projects"
  ON portfolio_projects
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete portfolio projects"
  ON portfolio_projects
  FOR DELETE
  TO authenticated
  USING (true);

-- Create tracking_pixels table
CREATE TABLE IF NOT EXISTS tracking_pixels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pixel_type text NOT NULL CHECK (pixel_type IN ('facebook', 'google', 'tiktok', 'gtm')),
  pixel_id text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(pixel_type)
);

-- Enable RLS on tracking_pixels
ALTER TABLE tracking_pixels ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view active pixels
CREATE POLICY "Anyone can view active tracking pixels"
  ON tracking_pixels
  FOR SELECT
  USING (is_active = true);

-- Policy: Authenticated users can manage pixels
CREATE POLICY "Authenticated users can insert tracking pixels"
  ON tracking_pixels
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update tracking pixels"
  ON tracking_pixels
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete tracking pixels"
  ON tracking_pixels
  FOR DELETE
  TO authenticated
  USING (true);

-- Enhance leads table with tracking fields
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'leads' AND column_name = 'source'
  ) THEN
    ALTER TABLE leads ADD COLUMN source text;
    ALTER TABLE leads ADD COLUMN utm_campaign text;
    ALTER TABLE leads ADD COLUMN utm_source text;
    ALTER TABLE leads ADD COLUMN utm_medium text;
    ALTER TABLE leads ADD COLUMN utm_content text;
    ALTER TABLE leads ADD COLUMN utm_term text;
    ALTER TABLE leads ADD COLUMN referrer text;
  END IF;
END $$;

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
DROP TRIGGER IF EXISTS update_portfolio_projects_updated_at ON portfolio_projects;
CREATE TRIGGER update_portfolio_projects_updated_at
    BEFORE UPDATE ON portfolio_projects
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_tracking_pixels_updated_at ON tracking_pixels;
CREATE TRIGGER update_tracking_pixels_updated_at
    BEFORE UPDATE ON tracking_pixels
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insert initial portfolio projects
INSERT INTO portfolio_projects (title, client, description, image_url, project_url, tags, display_order) VALUES
  ('ENEM Prime 2025', 'Plataforma Educacional', 'Plataforma completa de preparação para o ENEM com material didático, simulados e acompanhamento de desempenho.', 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://enemprime.netlify.app', ARRAY['React', 'Vite', 'Supabase'], 1),
  ('Magnata Winery', 'Site de Vinícola Premium', 'Website de luxo para vinícola boutique com catálogo de produtos, história da marca e sistema de e-commerce integrado.', 'https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://magnata-winery-lfzz.bolt.host', ARRAY['Next.js', 'TypeScript', 'Tailwind'], 2),
  ('Sistema de Gestão de Empréstimos', 'Aplicativo Financeiro', 'Sistema completo de gerenciamento de empréstimos com controle de parcelas, relatórios e dashboard analítico.', 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://loan-management-syst-yivt.bolt.host', ARRAY['React', 'Supabase', 'Analytics'], 3)
ON CONFLICT DO NOTHING;
