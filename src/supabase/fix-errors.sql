-- ============================================
-- LearnGeeta - Fix Current Errors
-- ============================================
-- This script fixes:
-- 1. Missing profiles for users
-- 2. Missing banners table data
-- 3. Missing community_posts table data
-- ============================================

-- ============================================
-- 1. CREATE AUTO PROFILE CREATION TRIGGER
-- ============================================

-- Function to create profile automatically when user is created
CREATE OR REPLACE FUNCTION auto_create_profile()
RETURNS TRIGGER AS $$
BEGIN
  -- Only create profile if one doesn't already exist
  IF NOT EXISTS (SELECT 1 FROM profiles WHERE user_id = NEW.user_id) THEN
    INSERT INTO profiles (
      user_id,
      prn,
      age,
      language,
      bio
    ) VALUES (
      NEW.user_id,
      'LG' || LPAD(FLOOR(RANDOM() * 999999)::TEXT, 6, '0'),  -- Generate PRN like LG123456
      NULL,  -- Age not set yet
      NEW.default_language,  -- Use user's default language
      NULL  -- Bio not set yet
    );
    
    RAISE NOTICE 'Auto-created profile for user %', NEW.user_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger on users table (drop if exists first)
DROP TRIGGER IF EXISTS trigger_auto_create_profile ON users;
CREATE TRIGGER trigger_auto_create_profile
  AFTER INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION auto_create_profile();

-- ============================================
-- 2. CREATE MISSING PROFILES FOR EXISTING USERS
-- ============================================

-- Create profiles for any users that don't have one yet
INSERT INTO profiles (user_id, prn, language)
SELECT 
  u.user_id,
  'LG' || LPAD(FLOOR(RANDOM() * 999999)::TEXT, 6, '0'),
  u.default_language
FROM users u
LEFT JOIN profiles p ON u.user_id = p.user_id
WHERE p.profile_id IS NULL
ON CONFLICT (user_id) DO NOTHING;

-- ============================================
-- 3. INSERT SAMPLE BANNERS
-- ============================================

-- Clear existing sample data if needed (optional)
-- DELETE FROM banners WHERE banner_id IN (SELECT banner_id FROM banners LIMIT 2);

-- Insert hero banners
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
    'New Shloka Series Starting',
    'Join our comprehensive Bhagavad Gita study program',
    'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=1080',
    'Enroll Now',
    'Limited Seats',
    80,
    true
  )
ON CONFLICT DO NOTHING;

-- ============================================
-- 4. INSERT SAMPLE COMMUNITY POSTS
-- ============================================

-- Insert sample posts from existing profiles (if any)
-- First, let's get some profile IDs
DO $$
DECLARE
  sample_profile_id UUID;
  another_profile_id UUID;
BEGIN
  -- Get first profile
  SELECT profile_id INTO sample_profile_id
  FROM profiles
  ORDER BY created_at
  LIMIT 1;
  
  -- Get second profile
  SELECT profile_id INTO another_profile_id
  FROM profiles
  ORDER BY created_at
  OFFSET 1
  LIMIT 1;
  
  -- Only insert if we have profiles
  IF sample_profile_id IS NOT NULL THEN
    INSERT INTO community_posts (profile_id, content, location, likes_count, comments_count, created_at)
    VALUES 
      (
        sample_profile_id,
        'Just completed my 30-day meditation streak! 🙏 The journey has been transformative. Grateful for this community.',
        'Mumbai, India',
        24,
        12,
        NOW() - INTERVAL '2 hours'
      ),
      (
        sample_profile_id,
        'Today''s shloka really resonated with me: "You have the right to perform your actions, but you are not entitled to the fruits of action." Chapter 2, Verse 47',
        'Delhi, India',
        18,
        8,
        NOW() - INTERVAL '4 hours'
      )
    ON CONFLICT DO NOTHING;
  END IF;
  
  IF another_profile_id IS NOT NULL THEN
    INSERT INTO community_posts (profile_id, content, location, likes_count, comments_count, created_at)
    VALUES 
      (
        another_profile_id,
        'Attended my first live class today. The guidance from our teacher was incredible! Can''t wait for the next session.',
        'Bangalore, India',
        31,
        15,
        NOW() - INTERVAL '1 hour'
      )
    ON CONFLICT DO NOTHING;
  END IF;
END $$;

-- ============================================
-- 5. CREATE INDEXES FOR PERFORMANCE
-- ============================================

-- Banners
CREATE INDEX IF NOT EXISTS idx_banners_active_priority ON banners(is_active, priority DESC);

-- Community Posts
CREATE INDEX IF NOT EXISTS idx_community_posts_profile ON community_posts(profile_id);
CREATE INDEX IF NOT EXISTS idx_community_posts_created ON community_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_community_posts_active ON community_posts(is_deleted, created_at DESC);

-- Profiles
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(user_id);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Check results
DO $$
DECLARE
  user_count INT;
  profile_count INT;
  banner_count INT;
  post_count INT;
BEGIN
  SELECT COUNT(*) INTO user_count FROM users;
  SELECT COUNT(*) INTO profile_count FROM profiles;
  SELECT COUNT(*) INTO banner_count FROM banners WHERE is_active = true;
  SELECT COUNT(*) INTO post_count FROM community_posts WHERE is_deleted = false;
  
  RAISE NOTICE '===========================================';
  RAISE NOTICE 'VERIFICATION RESULTS:';
  RAISE NOTICE '===========================================';
  RAISE NOTICE 'Users: %', user_count;
  RAISE NOTICE 'Profiles: %', profile_count;
  RAISE NOTICE 'Active Banners: %', banner_count;
  RAISE NOTICE 'Community Posts: %', post_count;
  RAISE NOTICE '===========================================';
  
  IF user_count > profile_count THEN
    RAISE WARNING 'Found % users without profiles!', (user_count - profile_count);
  ELSE
    RAISE NOTICE '✅ All users have profiles';
  END IF;
  
  IF banner_count < 2 THEN
    RAISE WARNING 'Only % banners found, expected at least 2', banner_count;
  ELSE
    RAISE NOTICE '✅ Banners table populated';
  END IF;
  
  IF post_count < 1 THEN
    RAISE WARNING 'No community posts found';
  ELSE
    RAISE NOTICE '✅ Community posts table populated';
  END IF;
END $$;

-- ============================================
-- COMPLETION MESSAGE
-- ============================================

-- Show some sample data
SELECT 
  'BANNERS' as table_name,
  title,
  badge_text,
  is_active
FROM banners
WHERE is_active = true
ORDER BY priority DESC;

SELECT 
  'COMMUNITY POSTS' as table_name,
  cp.content,
  u.full_name as author,
  cp.created_at
FROM community_posts cp
JOIN profiles p ON cp.profile_id = p.profile_id
JOIN users u ON p.user_id = u.user_id
WHERE cp.is_deleted = false
ORDER BY cp.created_at DESC
LIMIT 5;
