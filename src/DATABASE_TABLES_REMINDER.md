# Database Tables Need to Be Created! 🗄️

## Current Errors (Harmless but Annoying)

You're seeing these console warnings:

```
[DB:getHeroBanners] ❌ Database query failed - Could not find the table 'public.banners'
[DB:getCommunityPosts] ❌ Database query failed - Could not find the table 'public.community_posts'
```

## Why This Happens

✅ **Your app works perfectly!** It uses fallback data when tables are missing.

❌ **But the tables don't exist yet** in your Supabase database.

## Quick Fix (2 Minutes)

### Step 1: Open Supabase SQL Editor
1. Go to https://supabase.com/dashboard
2. Select your LearnGeeta project
3. Click **SQL Editor** in the left sidebar
4. Click **New Query**

### Step 2: Run This SQL

Copy and paste the contents of `/supabase/quick-fix-missing-tables.sql` and click **Run**.

**OR** run this quick version:

```sql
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

-- Enable RLS
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

-- Public read policies
DROP POLICY IF EXISTS "Public can view active banners" ON banners;
CREATE POLICY "Public can view active banners" ON banners 
  FOR SELECT USING (is_active = TRUE);

DROP POLICY IF EXISTS "Public can view community posts" ON community_posts;
CREATE POLICY "Public can view community posts" ON community_posts 
  FOR SELECT USING (is_deleted = FALSE);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_banners_active 
  ON banners(priority DESC) WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_community_posts_created 
  ON community_posts(created_at DESC) WHERE is_deleted = FALSE;

-- Insert sample banners
INSERT INTO banners (title, subtitle, image_url, action_text, badge_text, priority, is_active) 
VALUES
  (
    'Chapter 4: The Yoga of Wisdom',
    'Discover the path of knowledge and divine wisdom',
    'https://images.unsplash.com/photo-1738854928521-b69da80f2452',
    'Start Learning',
    'New Chapter',
    100,
    true
  ),
  (
    'Daily Meditation Practice',
    'Join 15-minute guided meditation sessions',
    'https://images.unsplash.com/photo-1737639441322-8d083c13eb6a',
    'Meditate Now',
    'Live Now',
    90,
    true
  ),
  (
    'Weekend Workshop',
    'Understanding Dharma in Modern Life',
    'https://images.unsplash.com/photo-1758797316165-986ec92e7ad2',
    'Register',
    'This Weekend',
    80,
    true
  )
ON CONFLICT (banner_id) DO NOTHING;

-- Success message
SELECT 'Tables created successfully!' as status;
```

### Step 3: Refresh Your App

Refresh the browser and the errors will be gone! ✨

## What About "No profile found for user"?

This is **normal** and happens when:
- User is browsing as a guest
- User is newly logged in (profile is being created)

The app handles this gracefully with default values. No action needed!

## Files Reference

- `/supabase/quick-fix-missing-tables.sql` - Quick fix SQL
- `/supabase/schema-additions.sql` - Complete additional tables
- `/FIX_MISSING_TABLES.md` - Detailed guide

## Already Done?

If you've already run this SQL and still see errors:
1. Refresh the Supabase schema cache: **Database** → **Schema** → **Refresh**
2. Hard refresh your app: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

**Remember:** Your app works perfectly with fallback data. This fix just eliminates console warnings and lets you customize content through the database! 🎉
