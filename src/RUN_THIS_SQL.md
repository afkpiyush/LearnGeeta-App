# 🚀 One-Step Fix: Run This SQL

## The Problem

You're seeing these messages:

```
🔄 Banners table not yet implemented - Using fallback data
🔄 Community posts table not yet implemented - Using fallback data
🔄 Friends table not yet implemented - Using fallback data
```

## The Solution (5 minutes)

### Step 1: Copy the SQL File

The SQL file you need is: **`/supabase/schema-additions.sql`**

### Step 2: Run It in Supabase

1. Go to https://supabase.com/dashboard
2. Open your LearnGeeta project
3. Click **"SQL Editor"** (left sidebar)
4. Click **"New Query"**
5. Open `/supabase/schema-additions.sql` in this project
6. Copy ALL the content (Cmd+A, Cmd+C)
7. Paste into Supabase SQL Editor
8. Click **"Run"** (or Ctrl/Cmd + Enter)

### Step 3: Done!

You should see: **"Success. No rows returned"**

Now refresh your app and the messages will change from:

- ❌ `🔄 Using fallback data`
- ✅ `✅ Found 3 banners`

## What This Does

Creates 10 new database tables:

- ✅ `banners` - Homepage hero banners (3 samples)
- ✅ `store_items` - Store products (4 samples)
- ✅ `articles` - News articles (3 samples)
- ✅ `community_posts` - Social feed
- ✅ `friendships` - Friend connections
- ✅ `notifications` - User notifications
- ✅ `rewards_catalog` - Available rewards (4 samples)
- ✅ `user_rewards` - Redeemed rewards
- ✅ `practice_sessions` - Practice tracking
- ✅ `suggested_questions` - Ask Krish AI (5 samples)

Plus sample data, security policies, and indexes!

## That's It!

After running the SQL:

1. Refresh your app
2. Check the console - fallback messages should be gone
3. All screens now load from real database

---

**Pro Tip:** If you see "table already exists" error, that's fine - it means the tables are already there. Just hard refresh your browser (Cmd+Shift+R).