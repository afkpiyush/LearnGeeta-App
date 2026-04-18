# Fix Current Errors - Quick Guide

## 🔴 Errors Being Fixed

You're seeing these errors in the console:

1. `[Auth] ⚠️ No profile found for user (will use defaults)` 
2. `[DB:getHeroBanners] 🔄 Banners table not yet implemented - Using fallback data`
3. `[DB:getCommunityPosts] 🔄 Community posts table not yet implemented - Using fallback data`

## ✅ Solution

Run ONE SQL file that fixes all three issues:

### Step 1: Open Supabase SQL Editor

1. Go to https://supabase.com/dashboard
2. Select your LearnGeeta project
3. Click **"SQL Editor"** in the left sidebar
4. Click **"New Query"**

### Step 2: Run the Fix Script

Copy and paste the contents of `/supabase/fix-errors.sql` and click **"Run"**

Or manually copy this:

```sql
-- This script is in /supabase/fix-errors.sql
-- It will:
-- ✅ Create auto profile generation for new users
-- ✅ Create profiles for all existing users  
-- ✅ Insert sample hero banners
-- ✅ Insert sample community posts
-- ✅ Add performance indexes
```

### Step 3: Verify

After running the script, you should see output like:

```
VERIFICATION RESULTS:
===========================================
Users: 40
Profiles: 40
Active Banners: 3
Community Posts: 3
===========================================
✅ All users have profiles
✅ Banners table populated
✅ Community posts table populated
```

## 🎯 What This Fixes

### 1. Auto Profile Creation
- **Before:** Users created via auth had NO profile in the database
- **After:** Every new user automatically gets a profile with:
  - Auto-generated PRN (e.g., `LG123456`)
  - Language preference from user settings
  - Ready for XP, badges, and progress tracking

### 2. Hero Banners
- **Before:** `getHeroBanners()` always used fallback data
- **After:** Real banners from database:
  - Chapter 4: The Yoga of Wisdom
  - Daily Meditation Practice
  - New Shloka Series

### 3. Community Posts
- **Before:** `getCommunityPosts()` always used fallback data
- **After:** Real posts from actual user profiles:
  - "Just completed my 30-day meditation streak..."
  - "Today's shloka really resonated with me..."
  - "Attended my first live class today..."

## 🔄 Expected Console Output After Fix

Before:
```
[Auth] ⚠️ No profile found for user (will use defaults)
[DB:getHeroBanners] 🔄 Banners table not yet implemented - Using fallback data
[DB:getCommunityPosts] 🔄 Community posts table not yet implemented - Using fallback data
```

After:
```
[Auth] ✅ Profile found: LG123456
[DB:getHeroBanners] ✅ Found 3 banners
[DB:getCommunityPosts] ✅ Found 3 posts
```

## 📊 Database Changes Made

### New Trigger
```sql
CREATE TRIGGER trigger_auto_create_profile
  AFTER INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION auto_create_profile();
```

This ensures:
- Every user signup → automatic profile creation
- No more "profile not found" errors
- PRN automatically generated

### Sample Data Inserted

**Banners Table:**
- 3 active banners with images and CTAs

**Community Posts Table:**
- 3 sample posts from real user profiles
- With realistic engagement (likes, comments)

### Performance Indexes
```sql
-- For fast banner queries
CREATE INDEX idx_banners_active_priority ON banners(is_active, priority DESC);

-- For fast post queries
CREATE INDEX idx_community_posts_active ON community_posts(is_deleted, created_at DESC);

-- For fast profile lookups
CREATE INDEX idx_profiles_user_id ON profiles(user_id);
```

## 🧪 Testing After Fix

1. **Test Auto Profile Creation:**
   - Create a new user via registration
   - Check that profile is created automatically
   - Verify PRN is generated

2. **Test Home Screen:**
   - Navigate to Home
   - Hero carousel should show 3 banners
   - Community feed should show 3 posts
   - No fallback warnings in console

3. **Test User Login:**
   - Login with test user (e.g., `beginner1@test.com`)
   - Should see: `[Auth] ✅ Profile found`
   - Should NOT see: `[Auth] ⚠️ No profile found`

## 🚨 Troubleshooting

### If you still see "No profile found":

1. **Check if trigger was created:**
   ```sql
   SELECT * FROM pg_trigger WHERE tgname = 'trigger_auto_create_profile';
   ```

2. **Manually create missing profiles:**
   ```sql
   INSERT INTO profiles (user_id, prn, language)
   SELECT 
     u.user_id,
     'LG' || LPAD(FLOOR(RANDOM() * 999999)::TEXT, 6, '0'),
     u.default_language
   FROM users u
   LEFT JOIN profiles p ON u.user_id = p.user_id
   WHERE p.profile_id IS NULL;
   ```

### If banners still use fallbacks:

```sql
SELECT * FROM banners WHERE is_active = true;
```

Should return 3 rows. If not, re-run the INSERT statements.

### If community posts still use fallbacks:

```sql
SELECT cp.*, u.full_name 
FROM community_posts cp
JOIN profiles p ON cp.profile_id = p.profile_id
JOIN users u ON p.user_id = u.user_id
WHERE cp.is_deleted = false;
```

Should return at least 1 row. If not, check that you have profiles in the database.

## ✨ Benefits

After this fix:

✅ **No more fallback data warnings**  
✅ **All users have profiles automatically**  
✅ **Home screen shows real data**  
✅ **Community feed is populated**  
✅ **Better performance with indexes**  
✅ **Professional user experience**  

## 🎉 Next Steps

Once this is working, you can:

1. Add more banners through Supabase dashboard
2. Let users create real community posts
3. Customize PRN generation format
4. Add profile completion prompts
5. Implement profile picture upload

---

**File to Run:** `/supabase/fix-errors.sql`  
**Expected Time:** ~10 seconds  
**Database Changes:** 3 new indexes, 1 trigger, sample data inserted  
**Reversible:** Yes (you can delete sample data if needed)
