# 🔧 Fix: UUID Mismatch Between Auth and Database

## 🔴 The Problem

You're getting a **406 Not Acceptable** error because:

```
Auth User UUID:     e04b434c-67d8-47c3-a5de-da939d4c5af4
Database User UUID: 11111111-1111-1111-1111-111111111111
                    ↑ THESE DON'T MATCH! ↑
```

### What Happened:

1. **Seed script** created user records with specific UUIDs:
   - `beginner1@test.com` → `11111111-1111-1111-1111-111111111111`
   - `regular1@test.com` → `22222222-2222-2222-2222-222222222221`
   - etc.

2. **You created auth users** in Supabase Dashboard:
   - Supabase generated NEW random UUIDs
   - `beginner1@test.com` → `e04b434c-67d8-47c3-a5de-da939d4c5af4` (random)

3. **Login fails** because:
   - Auth returns UUID: `e04b434c-67d8-47c3-a5de-da939d4c5af4`
   - App queries database: `WHERE user_id = 'e04b434c-67d8-47c3-a5de-da939d4c5af4'`
   - No record found! (database has `11111111-1111-1111-1111-111111111111`)

## ✅ The Solution

**Update database records to use the SAME UUIDs as your auth users.**

### Why This Way?

- ❌ Can't change auth user UUIDs (Supabase won't allow it)
- ✅ CAN update database records to match auth UUIDs
- ✅ After sync: Auth UUID = Database UUID = Login works!

## 🎯 Step-by-Step Fix

### Step 1: Verify Auth Users Exist

Go to Supabase Dashboard:
```
https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users
```

Check that you see:
- ✅ beginner1@test.com (Status: Confirmed)
- ✅ regular1@test.com (Status: Confirmed) - optional
- ✅ dedicated1@test.com (Status: Confirmed) - optional
- ✅ advanced1@test.com (Status: Confirmed) - optional

**If not**, go back to the Password Setup Guide and create them first!

### Step 2: Open SQL Editor

Go to:
```
https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/sql/new
```

### Step 3: Copy the SQL Script

Open file: `/supabase/create-auth-users.sql`

Copy the ENTIRE script (it's a DO block that handles everything)

### Step 4: Paste and Run

1. Paste the script into the SQL Editor
2. Click "RUN" button (or press Cmd/Ctrl + Enter)
3. Wait for it to complete

### Step 5: Check Success

Look for this message in the output:
```
✅ Database records updated to match auth user IDs!
Found auth users! Will update database records...
Beginner1: e04b434c-67d8-47c3-a5de-da939d4c5af4
```

If you see error messages, it means auth users don't exist yet.

### Step 6: Test Login

1. Refresh your app
2. Go to login screen
3. Enter: `beginner1@test.com`
4. Password: `Test123!`
5. Click Login
6. **Should work now!** 🎉

## 📋 What the SQL Script Does

```sql
For each auth user (beginner1, regular1, dedicated1, advanced1):

1. Query auth.users to get the actual UUID
   SELECT id FROM auth.users WHERE email = 'beginner1@test.com'
   → Returns: e04b434c-67d8-47c3-a5de-da939d4c5af4

2. Delete old database records (wrong UUID)
   DELETE FROM user_badges WHERE user_id = '11111111-...'
   DELETE FROM xp_system WHERE user_id = '11111111-...'
   DELETE FROM profiles WHERE user_id = '11111111-...'
   DELETE FROM users WHERE user_id = '11111111-...'

3. Insert new records with correct auth UUID
   INSERT INTO users (user_id, email, ...) 
   VALUES ('e04b434c-67d8-47c3-a5de-da939d4c5af4', 'beginner1@test.com', ...)

4. Add profile data
   INSERT INTO profiles (user_id, prn, age, ...)
   VALUES ('e04b434c-67d8-47c3-a5de-da939d4c5af4', 'LG2024001', 25, ...)

5. Add XP data
   INSERT INTO xp_system (user_id, total_xp, level, ...)
   VALUES ('e04b434c-67d8-47c3-a5de-da939d4c5af4', 50, 1, ...)

6. Add badges
   INSERT INTO user_badges (user_id, badge_id, ...)
   VALUES ('e04b434c-67d8-47c3-a5de-da939d4c5af4', 1, ...)

Result: Database UUID now matches Auth UUID!
```

## 🔍 Verification Query

After running the script, verify it worked:

```sql
-- Check if auth and database UUIDs match
SELECT 
  a.id as auth_uuid,
  a.email as auth_email,
  u.user_id as db_uuid,
  u.email as db_email,
  CASE 
    WHEN a.id = u.user_id THEN '✅ Match'
    ELSE '❌ Mismatch'
  END as status
FROM auth.users a
LEFT JOIN users u ON u.email = a.email
WHERE a.email IN (
  'beginner1@test.com',
  'regular1@test.com',
  'dedicated1@test.com',
  'advanced1@test.com'
);
```

Expected result:
```
auth_uuid                              | auth_email              | db_uuid                                | db_email                | status
e04b434c-67d8-47c3-a5de-da939d4c5af4  | beginner1@test.com      | e04b434c-67d8-47c3-a5de-da939d4c5af4  | beginner1@test.com      | ✅ Match
```

## 🐛 Troubleshooting

### Error: "No auth users found"

**Problem:** Auth users don't exist yet

**Solution:**
1. Go to Supabase Dashboard → Authentication → Users
2. Click "+ Add User"
3. Email: `beginner1@test.com`
4. Password: `Test123!`
5. ✓ Check "Auto Confirm User"
6. Click "Create User"
7. Run the SQL script again

### Error: "permission denied for table auth.users"

**Problem:** Wrong project or insufficient permissions

**Solution:**
- Make sure you're in the correct Supabase project
- You need to be the project owner to query auth.users
- Use the SQL Editor (not direct psql)

### Login still fails after running script

**Problem:** RLS (Row Level Security) policy issue

**Solution:**
Check if RLS is blocking you:
```sql
-- Temporarily disable RLS for testing
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE xp_system DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges DISABLE ROW LEVEL SECURITY;

-- Try login again
-- If it works, the issue is RLS policies

-- Re-enable RLS (important!)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE xp_system ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
```

### 406 Error persists

**Problem:** API request format issue

**Check:**
1. Open browser DevTools (F12)
2. Go to Network tab
3. Try to login
4. Find the failing request
5. Check the Request Headers

**Look for:**
- `Accept: application/json` header
- `Authorization: Bearer ...` header
- Response shows detailed error

## 🎨 Visual Flow

### Before Fix:
```
┌─────────────────┐
│  Auth System    │
│  UUID: e04b4... │
└────────┬────────┘
         │ Login returns
         │ UUID: e04b4...
         ↓
┌─────────────────┐
│  App queries DB │
│  WHERE user_id  │
│  = 'e04b4...'   │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  Database       │
│  UUID: 11111... │ ← Doesn't match!
└─────────────────┘
         ↓
    ❌ 406 Error
```

### After Fix:
```
┌─────────────────┐
│  Auth System    │
│  UUID: e04b4... │
└────────┬────────┘
         │ Login returns
         │ UUID: e04b4...
         ↓
┌─────────────────┐
│  App queries DB │
│  WHERE user_id  │
│  = 'e04b4...'   │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  Database       │
│  UUID: e04b4... │ ← Matches! ✅
└─────────────────┘
         ↓
    ✅ Success!
```

## 📊 Which Users Need This?

The script handles these 4 test users:

| Email | Old UUID (seed) | New UUID (auth) | Fix Needed |
|-------|----------------|-----------------|------------|
| beginner1@test.com | 11111111-1111... | e04b434c-67d8... | ✅ Yes |
| regular1@test.com | 22222222-2222... | (varies) | ✅ Yes |
| dedicated1@test.com | 33333333-3333... | (varies) | ✅ Yes |
| advanced1@test.com | 44444444-4444... | (varies) | ✅ Yes |

**Note:** If you only created `beginner1@test.com` in auth, the script will only fix that one. The others will be skipped (no error).

## ⚡ Quick Fix (30 Seconds)

**Fastest way to fix:**

1. [Open SQL Editor](https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/sql/new)
2. Copy `/supabase/create-auth-users.sql`
3. Paste and click "RUN"
4. See "✅ Database records updated"
5. Login → Works! 🎉

## ✅ Summary

**Problem:**
- Auth users have UUID: `e04b434c-...`
- Database has UUID: `11111111-...`
- They don't match → 406 Error

**Solution:**
- Run SQL script
- Updates database to use auth UUIDs
- Now they match → Login works!

**Script:**
- `/supabase/create-auth-users.sql`
- Finds auth UUIDs
- Updates database records
- Preserves all data (profile, XP, badges)

**Result:**
- Auth UUID = Database UUID ✅
- Login successful ✅
- App loads user data ✅
- Everything works! 🎉

---

**Next step:** Run the SQL script, then try logging in again!
