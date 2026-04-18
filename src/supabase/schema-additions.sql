-- ============================================
-- LearnGeeta 2.0 - Additional Database Tables
-- ============================================
-- IMPORTANT: Run this in Supabase SQL Editor to add missing tables
-- These tables support hardcoded data replacement
-- ============================================

-- Store Items
CREATE TABLE IF NOT EXISTS store_items (
  item_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL NOT NULL,
  currency TEXT DEFAULT 'INR',
  category TEXT,
  image_url TEXT,
  stock_quantity INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- News/Articles
CREATE TABLE IF NOT EXISTS articles (
  article_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  excerpt TEXT,
  content TEXT,
  author_user_id UUID REFERENCES users(user_id),
  category TEXT,
  image_url TEXT,
  published_at TIMESTAMPTZ DEFAULT now(),
  is_published BOOLEAN DEFAULT TRUE,
  view_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Rewards Catalog
CREATE TABLE IF NOT EXISTS rewards_catalog (
  reward_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  xp_cost INT NOT NULL,
  reward_type TEXT CHECK (reward_type IN ('virtual', 'physical', 'feature', 'discount')),
  icon_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  stock_quantity INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- User Rewards (Redeemed)
CREATE TABLE IF NOT EXISTS user_rewards (
  user_reward_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  reward_id UUID REFERENCES rewards_catalog(reward_id),
  redeemed_at TIMESTAMPTZ DEFAULT now(),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'fulfilled', 'expired', 'cancelled')),
  delivery_details JSONB
);

-- Featured Banners/Promotions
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

-- Community Posts (Social Feed)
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

-- Post Likes
CREATE TABLE IF NOT EXISTS post_likes (
  like_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES community_posts(post_id) ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(post_id, profile_id)
);

-- Post Comments
CREATE TABLE IF NOT EXISTS post_comments (
  comment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES community_posts(post_id) ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- ============================================
-- TRIGGERS FOR AUTO PROFILE CREATION
-- ============================================

-- Function to create profile automatically when user is created
CREATE OR REPLACE FUNCTION auto_create_profile()
RETURNS TRIGGER AS $
BEGIN
  -- Create a profile for the new user
  INSERT INTO profiles (
    user_id,
    prn,
    age,
    language,
    bio
  ) VALUES (
    NEW.user_id,
    'LG' || LPAD(FLOOR(RANDOM() * 999999)::TEXT, 6, '0'),  -- Generate PRN
    NULL,  -- Age not set yet
    NEW.default_language,  -- Use user's default language
    NULL  -- Bio not set yet
  );
  
  RETURN NEW;
END;
$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger on users table
DROP TRIGGER IF EXISTS trigger_auto_create_profile ON users;
CREATE TRIGGER trigger_auto_create_profile
  AFTER INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION auto_create_profile();

-- ============================================
-- SEED SOME INITIAL DATA
-- ============================================

-- Insert sample banners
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
  )
ON CONFLICT DO NOTHING;

-- Insert sample community posts (only if there are profiles to reference)
-- This will be populated after users sign up
CREATE TABLE IF NOT EXISTS post_comments (
  comment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES community_posts(post_id) ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Friends/Connections
CREATE TABLE IF NOT EXISTS friendships (
  friendship_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  friend_user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'blocked', 'declined')),
  created_at TIMESTAMPTZ DEFAULT now(),
  accepted_at TIMESTAMPTZ,
  UNIQUE(user_id, friend_user_id)
);

-- Notifications
CREATE TABLE IF NOT EXISTS notifications (
  notification_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT,
  icon TEXT,
  action_link TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Practice Sessions (detailed tracking)
CREATE TABLE IF NOT EXISTS practice_sessions (
  session_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  practice_type TEXT CHECK (practice_type IN ('meditation', 'shloka', 'chanting', 'routine', 'study')),
  duration_minutes INT,
  notes TEXT,
  mood_before TEXT,
  mood_after TEXT,
  xp_earned INT DEFAULT 0,
  completed_at TIMESTAMPTZ DEFAULT now()
);

-- Suggested Questions (for Ask Krish)
CREATE TABLE IF NOT EXISTS suggested_questions (
  question_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_text TEXT NOT NULL,
  category TEXT,
  priority INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_store_items_category ON store_items(category) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(published_at DESC) WHERE is_published = TRUE;
CREATE INDEX IF NOT EXISTS idx_banners_active ON banners(priority DESC) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_community_posts_created ON community_posts(created_at DESC) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_friendships_user ON friendships(user_id) WHERE status = 'accepted';
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, created_at DESC) WHERE is_read = FALSE;
CREATE INDEX IF NOT EXISTS idx_practice_sessions_profile ON practice_sessions(profile_id, completed_at DESC);

-- ============================================
-- Sample Data for Testing
-- ============================================

-- Sample Store Items
INSERT INTO store_items (name, description, price, category, image_url, stock_quantity, featured) VALUES
('Premium Meditation Cushion', 'Handcrafted meditation cushion for comfortable practice', 1999, 'accessories', 'https://images.unsplash.com/photo-1545205597-3d9d02c29597', 50, TRUE),
('Bhagavad Gita - Deluxe Edition', 'Beautiful hardcover edition with commentary', 799, 'books', 'https://images.unsplash.com/photo-1589998059171-988d887df646', 100, TRUE),
('Meditation Timer', 'Digital meditation timer with gentle chimes', 499, 'accessories', 'https://images.unsplash.com/photo-1508138221679-760a23a2285b', 30, FALSE),
('Sanskrit Learning Cards', 'Flashcards for learning Sanskrit basics', 299, 'educational', 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8', 75, FALSE)
ON CONFLICT DO NOTHING;

-- Sample Banners
INSERT INTO banners (title, subtitle, image_url, action_text, badge_text, priority, is_active) VALUES
('Chapter 4: The Yoga of Wisdom', 'Discover the path of knowledge and divine wisdom', 'https://images.unsplash.com/photo-1738854928521-b69da80f2452', 'Start Learning', 'New Chapter', 100, TRUE),
('Daily Meditation Practice', 'Join 15-minute guided meditation sessions', 'https://images.unsplash.com/photo-1737639441322-8d083c13eb6a', 'Meditate Now', 'Live Now', 90, TRUE),
('Weekend Workshop', 'Understanding Dharma in Modern Life', 'https://images.unsplash.com/photo-1758797316165-986ec92e7ad2', 'Register', 'This Weekend', 80, TRUE)
ON CONFLICT DO NOTHING;

-- Sample Articles
INSERT INTO articles (title, excerpt, content, category, image_url, is_published) VALUES
('New Meditation Course Launching Soon', 'Join our comprehensive 21-day meditation journey starting next month', 'Detailed article content here...', 'announcement', 'https://images.unsplash.com/photo-1506126613408-eca07ce68773', TRUE),
('Understanding the Concept of Dharma', 'A deep dive into one of Hinduism''s most fundamental principles', 'Detailed article content here...', 'article', 'https://images.unsplash.com/photo-1532012197267-da84d127e765', TRUE),
('5 Ways to Incorporate Bhagavad Gita Wisdom', 'Practical tips for daily life transformation', 'Detailed article content here...', 'tips', 'https://images.unsplash.com/photo-1519834785169-98be25ec3f84', TRUE)
ON CONFLICT DO NOTHING;

-- Sample Rewards
INSERT INTO rewards_catalog (name, description, xp_cost, reward_type, is_active) VALUES
('Custom Profile Theme', 'Unlock special profile themes', 500, 'virtual', TRUE),
('Free Course Access', 'Access to any premium course for 1 month', 2000, 'feature', TRUE),
('Meditation Cushion', 'Physical meditation cushion delivered', 5000, 'physical', TRUE),
('10% Store Discount', 'Discount code for store purchases', 1000, 'discount', TRUE)
ON CONFLICT DO NOTHING;

-- Sample Suggested Questions
INSERT INTO suggested_questions (question_text, category, priority, is_active) VALUES
('What is the meaning of dharma?', 'concepts', 100, TRUE),
('How can I start meditating?', 'practice', 90, TRUE),
('Explain the concept of karma', 'concepts', 85, TRUE),
('What are the different types of yoga?', 'philosophy', 80, TRUE),
('How to develop a daily spiritual practice?', 'practice', 75, TRUE)
ON CONFLICT DO NOTHING;

-- ============================================
-- Enable Row Level Security
-- ============================================

ALTER TABLE store_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards_catalog ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE practice_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE suggested_questions ENABLE ROW LEVEL SECURITY;

-- Public read access for store items, articles, banners
CREATE POLICY "Public can view active store items" ON store_items FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public can view published articles" ON articles FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public can view active banners" ON banners FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public can view active rewards" ON rewards_catalog FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public can view suggested questions" ON suggested_questions FOR SELECT USING (is_active = TRUE);

-- User-specific access for personal data
CREATE POLICY "Users can view their own rewards" ON user_rewards FOR SELECT USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));
CREATE POLICY "Users can view their own notifications" ON notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can view their own practice sessions" ON practice_sessions FOR SELECT USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));
CREATE POLICY "Users can insert their own practice sessions" ON practice_sessions FOR INSERT WITH CHECK (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- Social policies
CREATE POLICY "Public can view community posts" ON community_posts FOR SELECT USING (is_deleted = FALSE);
CREATE POLICY "Users can create posts" ON community_posts FOR INSERT WITH CHECK (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));
CREATE POLICY "Users can view friendships" ON friendships FOR SELECT USING (user_id = auth.uid() OR friend_user_id = auth.uid());
