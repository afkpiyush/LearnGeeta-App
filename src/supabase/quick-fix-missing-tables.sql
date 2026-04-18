-- ============================================
-- Quick Fix: Create Missing Tables
-- ============================================
-- Run this in Supabase SQL Editor to fix the errors
-- ============================================

-- Create banners table
CREATE TABLE IF NOT EXISTS banners (
  banner_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  subtitle TEXT,
  image_url TEXT,
  action_text TEXT,
  action_link TEXT,
  badge_text TEXT,
  priority INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create community_posts table
CREATE TABLE IF NOT EXISTS community_posts (
  post_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  image_url TEXT,
  location TEXT,
  likes_count INT DEFAULT 0,
  comments_count INT DEFAULT 0,
  shares_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Enable Row Level Security
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
DROP POLICY IF EXISTS "Public can view active banners" ON banners;
CREATE POLICY "Public can view active banners" ON banners 
  FOR SELECT USING (is_active = TRUE);

DROP POLICY IF EXISTS "Public can view community posts" ON community_posts;
CREATE POLICY "Public can view community posts" ON community_posts 
  FOR SELECT USING (is_deleted = FALSE);

DROP POLICY IF EXISTS "Users can create posts" ON community_posts;
CREATE POLICY "Users can create posts" ON community_posts 
  FOR INSERT WITH CHECK (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_banners_active 
  ON banners(priority DESC) WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_community_posts_created 
  ON community_posts(created_at DESC) WHERE is_deleted = FALSE;

-- Insert sample banner data
INSERT INTO banners (title, subtitle, image_url, action_text, badge_text, priority, is_active) 
VALUES
  (
    'Chapter 4: The Yoga of Wisdom',
    'Discover the path of knowledge and divine wisdom',
    'https://images.unsplash.com/photo-1738854928521-b69da80f2452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLcmlzaG5hJTIwQXJqdW5hJTIwY2hhcmlvdCUyMHNwaXJpdHVhbCUyMHRlYWNoaW5nfGVufDF8fHx8MTc1OTUyNjMzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    'Start Learning',
    'New Chapter',
    100,
    true
  ),
  (
    'Daily Meditation Practice',
    'Join 15-minute guided meditation sessions',
    'https://images.unsplash.com/photo-1737639441322-8d083c13eb6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwbmF0dXJlJTIwcGVhY2VmdWwlMjBnYXJkZW58ZW58MXx8fHwxNzU5NTI2MzM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'Meditate Now',
    'Live Now',
    90,
    true
  ),
  (
    'Weekend Workshop',
    'Understanding Dharma in Modern Life',
    'https://images.unsplash.com/photo-1758797316165-986ec92e7ad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjB3b3Jrc2hvcCUyMHRlYWNoaW5nfGVufDF8fHx8MTc2MDEyMDI0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    'Register',
    'This Weekend',
    80,
    true
  )
ON CONFLICT (banner_id) DO NOTHING;

-- Verify tables were created
SELECT 
  'Tables created successfully!' as status,
  (SELECT COUNT(*) FROM banners) as banners_count,
  (SELECT COUNT(*) FROM community_posts) as posts_count;
