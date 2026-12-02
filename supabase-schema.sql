-- Supabase Schema for Amigo Secreto
-- Execute this in Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql

-- Create table
CREATE TABLE IF NOT EXISTS amigo_secreto (
  cod TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  aut BOOLEAN DEFAULT false,
  papel BOOLEAN DEFAULT false,
  sorteou BOOLEAN DEFAULT false,
  msg BOOLEAN DEFAULT false,
  presente BOOLEAN DEFAULT false,
  tirou TEXT DEFAULT '',
  grupo BOOLEAN DEFAULT false,
  entregou BOOLEAN DEFAULT false,
  pegou BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (optional - for public access disable RLS)
ALTER TABLE amigo_secreto ENABLE ROW LEVEL SECURITY;

-- Policy for public read access
CREATE POLICY "Enable read access for all users" ON amigo_secreto
  FOR SELECT USING (true);

-- Policy for public insert access
CREATE POLICY "Enable insert access for all users" ON amigo_secreto
  FOR INSERT WITH CHECK (true);

-- Policy for public update access
CREATE POLICY "Enable update access for all users" ON amigo_secreto
  FOR UPDATE USING (true);

-- Policy for public delete access
CREATE POLICY "Enable delete access for all users" ON amigo_secreto
  FOR DELETE USING (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
DROP TRIGGER IF EXISTS update_amigo_secreto_updated_at ON amigo_secreto;
CREATE TRIGGER update_amigo_secreto_updated_at
  BEFORE UPDATE ON amigo_secreto
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Index for better query performance
CREATE INDEX IF NOT EXISTS idx_amigo_secreto_nome ON amigo_secreto(nome);
CREATE INDEX IF NOT EXISTS idx_amigo_secreto_tirou ON amigo_secreto(tirou);