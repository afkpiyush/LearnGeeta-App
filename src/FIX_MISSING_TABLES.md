# Fix Missing Tables - Quick Guide

## Problem
The app is showing these errors:
```
Could not find the table 'public.banners' in the schema cache
Could not find the table 'public.community_posts' in the schema cache
```

## Solution
You need to run the additional schema file that creates these tables.

## Steps to Fix

### 1. Open Supabase SQL Editor
1. Go to your Supabase Dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**

### 2. Run the Schema Additions
Copy and paste the contents of `/supabase/schema-additions.sql` into the SQL editor and click **Run**.

**OR** use this quick command:

```sql
-- Quick fix: Create missing tables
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

-- Public read access
CREATE POLICY "Public can view active banners" ON banners FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public can view community posts" ON community_posts FOR SELECT USING (is_deleted = FALSE);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_banners_active ON banners(priority DESC) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_community_posts_created ON community_posts(created_at DESC) WHERE is_deleted = FALSE;

-- Insert sample data
INSERT INTO banners (title, subtitle, image_url, action_text, badge_text, priority, is_active) VALUES
('Chapter 4: The Yoga of Wisdom', 'Discover the path of knowledge and divine wisdom', 'https://images.unsplash.com/photo-1738854928521-b69da80f2452', 'Start Learning', 'New Chapter', 100, TRUE),
('Daily Meditation Practice', 'Join 15-minute guided meditation sessions', 'https://images.unsplash.com/photo-1737639441322-8d083c13eb6a', 'Meditate Now', 'Live Now', 90, TRUE),
('Weekend Workshop', 'Understanding Dharma in Modern Life', 'https://images.unsplash.com/photo-1758797316165-986ec92e7ad2', 'Register', 'This Weekend', 80, TRUE)
ON CONFLICT DO NOTHING;
```

### 3. Verify Tables Created
Run this query to verify:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('banners', 'community_posts');
```

You should see both tables listed.

### 4. Refresh the App
1. Refresh your browser
2. The errors should be gone
3. The home screen should now load properly with hero banners

## What These Tables Do

### `banners` Table
- Stores hero carousel banners shown on the home screen
- Contains promotional content and featured items
- Has priority ordering and active/inactive status

### `community_posts` Table
- Stores user-generated social feed posts
- Includes content, images, location
- Tracks likes, comments, and shares

## Expected Result

After running the SQL:
- ✅ Home screen hero carousel will display properly
- ✅ Community feed will work (currently shows fallback data if no posts exist)
- ✅ No more "table not found" errors in console

## Note

The app has fallback data built-in, so it will continue to work even if these tables are empty. However, creating them allows you to:
- Add custom banners through the database
- Enable social features in the future
- Have a complete database structure

## Next Steps

If you want to add more sample community posts, first ensure you have users/profiles, then:

```sql
-- After users exist, add sample posts
INSERT INTO community_posts (profile_id, content, location, likes_count, comments_count)
SELECT 
    profile_id,
    'Just completed my 30-day meditation streak! 🙏 The journey has been transformative.',
    'Mumbai, India',
    24,
    12
FROM profiles 
LIMIT 1
ON CONFLICT DO NOTHING;
```

## Troubleshooting

### Still seeing errors?
1. Make sure you're connected to the correct Supabase project
2. Check that the SQL ran without errors
3. Try refreshing the Schema Cache: **Database** → **Schema** → **Refresh**

### "relation already exists" error?
This means the tables are already created. You're good to go!
