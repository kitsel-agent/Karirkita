-- KarirKita Database Schema
-- PostgreSQL

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Cities (Pulau Jawa)
CREATE TABLE cities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  province VARCHAR(100) NOT NULL,
  island VARCHAR(50) DEFAULT 'Jawa',
  slug VARCHAR(100) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Job sources
CREATE TABLE sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) UNIQUE NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  base_url TEXT,
  logo_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Jobs
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  company VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT[],
  benefits TEXT[],
  city_id UUID REFERENCES cities(id) ON DELETE SET NULL,
  salary_min INTEGER,
  salary_max INTEGER,
  salary_text VARCHAR(100),
  job_type VARCHAR(50) CHECK (job_type IN ('Full-time', 'Part-time', 'Internship', 'Contract', 'Remote')),
  experience_level VARCHAR(50) CHECK (experience_level IN ('Entry-level', 'Mid-level', 'Senior', 'Executive')),
  source_id UUID REFERENCES sources(id) ON DELETE SET NULL,
  source_job_id VARCHAR(500),
  source_url TEXT NOT NULL,
  posted_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true,
  is_duplicate BOOLEAN DEFAULT false,
  duplicate_of UUID REFERENCES jobs(id) ON DELETE SET NULL,
  CONSTRAINT unique_source_job UNIQUE (source_id, source_job_id)
);

-- Articles
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  slug VARCHAR(500) UNIQUE NOT NULL,
  category VARCHAR(100) NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  tags TEXT[] DEFAULT '{}',
  read_time INTEGER,
  featured_image TEXT,
  meta_description TEXT(160),
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_published BOOLEAN DEFAULT true
);

-- Indexes
CREATE INDEX idx_jobs_city_id ON jobs(city_id);
CREATE INDEX idx_jobs_source_id ON jobs(source_id);
CREATE INDEX idx_jobs_posted_at ON jobs(posted_at DESC);
CREATE INDEX idx_jobs_active ON jobs(is_active) WHERE is_active = true;

CREATE INDEX idx_articles_category ON articles(category);
CREATE INDEX idx_articles_published ON articles(published_at DESC) WHERE is_published = true;
CREATE INDEX idx_articles_slug ON articles(slug);

-- Seed cities ( Jawa )
INSERT INTO cities (name, province, slug) VALUES
  ('Jakarta', 'DKI Jakarta', 'jakarta'),
  ('Surabaya', 'Jawa Timur', 'surabaya'),
  ('Bandung', 'Jawa Barat', 'bandung'),
  ('Yogyakarta', 'DI Yogyakarta', 'yogyakarta'),
  ('Semarang', 'Jawa Tengah', 'semarang'),
  ('Malang', 'Jawa Timur', 'malang'),
  ('Tangerang', 'Banten', 'tangerang'),
  ('Bekasi', 'Jawa Barat', 'bekasi'),
  ('Depok', 'Jawa Barat', 'depok'),
  ('Cirebon', 'Jawa Barat', 'cirebon'),
  ('Surakarta', 'Jawa Tengah', 'surakarta'),
  ('Purwokerto', 'Jawa Tengah', 'purwokerto'),
  ('Cilegon', 'Banten', 'cilegon'),
  ('Serang', 'Banten', 'serang'),
  ('Kediri', 'Jawa Timur', 'kediri'),
  ('Blitar', 'Jawa Timur', 'blitar'),
  ('Probolinggo', 'Jawa Timur', 'probolinggo'),
  ('Garut', 'Jawa Barat', 'garut'),
  ('Sumedang', 'Jawa Barat', 'sumedang'),
  ('Bogor', 'Jawa Barat', 'bogor');

-- Seed sources
INSERT INTO sources (name, display_name, base_url) VALUES
  ('linkedin', 'LinkedIn', 'https://www.linkedin.com'),
  ('jobstreet', 'Jobstreet', 'https://www.jobstreet.co.id'),
  ('kalibrr', 'Kalibrr', 'https://www.kalibrr.com'),
  ('karircom', 'Karir.com', 'https://www.karir.com'),
  ('glints', 'Glints', 'https://www.glints.com'),
  ('jobful', 'Jobful', 'https://www.jobful.id'),
  ('indeed', 'Indeed', 'https://www.indeed.com');

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_cities_updated_at BEFORE UPDATE ON cities FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON jobs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_articles_updated_at BEFORE UPDATE ON articles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
