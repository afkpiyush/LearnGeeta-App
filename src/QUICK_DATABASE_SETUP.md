# Quick Database Setup Guide

## ⚡ Quick Start

### Step 1: Create New Tables (5 minutes)

1. Go to your **Supabase Dashboard**
2. Navigate to **SQL Editor**
3. Click **New Query**
4. Copy and paste the contents of `/supabase/schema-additions.sql`
5. Click **Run**

This creates:
- ✅ `store_items` - Store products
- ✅ `articles` - News/blog posts
- ✅ `rewards_catalog` & `user_rewards` - Gamification rewards
- ✅ `banners` - Hero banners/promotions
- ✅ `community_posts`, `post_likes`, `post_comments` - Social features
- ✅ `friendships` - Friend connections
- ✅ `notifications` - User notifications
- ✅ `practice_sessions` - Practice tracking
- ✅ `suggested_questions` - Ask Krish questions

Plus sample data for testing!

### Step 2: Verify Tables Created

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN (
  'store_items',
  'articles', 
  'rewards_catalog',
  'user_rewards',
  'banners',
  'community_posts',
  'friendships',
  'notifications',
  'practice_sessions',
  'suggested_questions'
);
```

You should see all 10 tables listed.

### Step 3: Test the App

The app will now:
- ✅ Load data from database when available
- ✅ Fall back to hardcoded data if database fails
- ✅ Log everything to console for debugging

## 📋 What's Already Done

### ✅ Completed Screens
1. **MyAccountScreen** - Uses database for classes, friends, accounts
2. **HomeScreen** - Uses database for banners, schedule, posts
3. **ClassesScreen** - Uses database for enrollments
4. **NotificationsScreen** - Uses database for notifications

### ✅ Available Database Functions

All in `/utils/database.ts`:

```typescript
// Classes & Learning
getUserClasses(profileId)
getUpcomingEvents(limit)
getLiveRooms()
getRoomMessages(roomId, limit)

// Social & Community
getCommunityPosts(limit)
getUserFriends(userId)
getUserAccounts(userId)

// Content
getHeroBanners()
getTodaySchedule(profileId?)
getNewsArticles(category?, limit)
getStoreItems(category?, limit)

// Gamification
getLeaderboard(scope, limit)
getUserBadges(profileId)
getAllBadges()
getXpTransactions(profileId, limit)
getAvailableRewards(limit)
getUserRedeemedRewards(profileId)

// Practice & Learning
getPracticeSessions(profileId, limit)
getAskKrishHistory(profileId, limit)
getSuggestedQuestions(category?, limit)

// Notifications
getUserNotifications(userId)
```

## 🔧 How to Use in Components

### Pattern 1: Simple Data Fetch

```typescript
import { useState, useEffect } from 'react';
import { getStoreItems } from '../../utils/database';

export function MyScreen({ userProfile }: Props) {
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      console.log('[MyScreen] 📡 Fetching data...');
      setIsLoading(true);

      try {
        const data = await getStoreItems();
        setItems(data);
        console.log('[MyScreen] ✅ Loaded', data.length, 'items');
      } catch (error) {
        console.error('[MyScreen] ❌ Error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [userProfile]);

  return (
    <div>
      {isLoading ? <p>Loading...</p> : items.map(item => ...)}
    </div>
  );
}
```

### Pattern 2: With User-Specific Data

```typescript
useEffect(() => {
  const fetchData = async () => {
    if (!userProfile?.profile_id) {
      console.log('[MyScreen] ⚠️ No profile, using fallback');
      return;
    }

    const data = await getUserClasses(userProfile.profile_id);
    setClasses(data);
  };

  fetchData();
}, [userProfile]);
```

## 🐛 Debugging

### Check Console Logs

All database calls log with emojis:
- `[DB:context] ℹ️` - Info message
- `[DB:context] ✅` - Success
- `[DB:context] ❌` - Error
- `[DB:context] 🔄` - Using fallback

### Check Network Tab

1. Open DevTools → Network tab
2. Filter by "supabase"
3. Look for POST requests to `/rest/v1/...`
4. Check response status and data

### Common Issues

**"Cannot coerce to single JSON"**
- Using `.single()` instead of `.maybeSingle()`
- Fixed in all our database functions

**"No rows returned"**
- Normal! Database might be empty
- App falls back to hardcoded data automatically

**"Authentication required"**
- Some tables need RLS policies
- Check `/supabase/schema-additions.sql` for policies

## 📊 Sample Data Included

The schema-additions.sql file includes sample data:
- 4 store items
- 3 hero banners
- 3 articles
- 4 rewards
- 5 suggested questions

Perfect for testing without needing to add your own data!

## 🎯 Next Steps

### Screens Still Needing Integration

1. **PracticeHubScreen** - Use `getPracticeSessions()`
2. **LibraryScreen** - Use existing `media` and `playlists` tables
3. **StoreScreen** - Use `getStoreItems()`
4. **NewsScreen** - Use `getNewsArticles()`
5. **RewardsScreen** - Use `getAvailableRewards()` and `getUserRedeemedRewards()`
6. **LeaderboardScreen** - Use `getLeaderboard()`
7. **BadgesScreen** - Use `getUserBadges()` and `getAllBadges()`
8. **CalendarScreen** - Use `getUpcomingEvents()`
9. **AskKrishScreen** - Use `getSuggestedQuestions()` and `getAskKrishHistory()`
10. **ClassChatScreen** - Use `getRoomMessages()`

### To Update a Screen

1. Import database function(s)
2. Add `useState` for data
3. Add `useEffect` to fetch on mount
4. Remove hardcoded arrays
5. Add logging
6. Test with ProfileSwitcher

## 💡 Tips

1. **Always log** - Makes debugging 10x easier
2. **Use fallbacks** - App should work even if database is down
3. **Check profile_id** - Many functions need it
4. **Test with different users** - Use ProfileSwitcher component
5. **Watch console** - Logs tell you exactly what's happening

## 📚 Reference Files

- `/utils/database.ts` - All database functions
- `/utils/auth.ts` - Authentication functions
- `/supabase/schema.sql.tsx` - Original schema
- `/supabase/schema-additions.sql` - New tables
- `/DATABASE_INTEGRATION_PROGRESS.md` - Detailed progress tracking

## 🚀 Ready to Go!

Your database is now set up with:
- ✅ 38 total tables (28 original + 10 new)
- ✅ Sample data for testing
- ✅ Row-level security policies
- ✅ 25+ database functions with fallbacks
- ✅ Comprehensive logging

Start updating screens and watch the logs! 🎉
