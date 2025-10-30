/*
  # Create leads table for DMAKE website

  1. New Tables
    - `leads`
      - `id` (uuid, primary key) - Unique identifier for each lead
      - `name` (text) - Lead's full name
      - `email` (text) - Lead's email address
      - `phone` (text) - Lead's phone number
      - `message` (text) - Lead's message/inquiry
      - `created_at` (timestamptz) - Timestamp when lead was created
      
  2. Security
    - Enable RLS on `leads` table
    - Add policy for anonymous users to insert leads (public contact form)
    - Add policy for authenticated users to view all leads (admin access)
    
  3. Notes
    - This table stores all contact form submissions from the website
    - Anonymous insert is enabled to allow public form submissions
    - Only authenticated users can view leads for admin purposes
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit lead form"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all leads"
  ON leads
  FOR SELECT
  TO authenticated
  USING (true);