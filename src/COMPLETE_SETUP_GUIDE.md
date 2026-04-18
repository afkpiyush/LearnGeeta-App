# 🎯 Complete Setup Guide - LearnGeeta App

## Overview

Your app has 3 separate systems that need to be connected:

```
┌─────────────────┐
│  Supabase Auth  │ ← Handles login (passwords)
└────────┬────────┘
         │
         │ Must have
         │ same UUID
         ↓
┌─────────────────┐
│  Database       │ ← Stores user data
│  (users table)  │   (profiles, XP, badges)
└─────────────────┘
```

## 🚦 Current Status

✅ Database schema created (28 tables)
✅ Seed data created (40 test profiles)
⚠️ Auth users need to be created
⚠️ UUIDs need to be synced

## 📋 Complete Setup (3 Steps)

### Step 1: Create Auth Users (2 minutes)

**Purpose:** Create login credentials

**Location:** Supabase Dashboard → Authentication → Users

**Instructions:**
1. Go to: https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users
2. Click "+ Add User" (green button, top right)
3. Fill form:
   - Email: `beginner1@test.com`
   - Password: `Test123!` (case-sensitive!)
   - ✓ Check "Auto Confirm User" (CRITICAL!)
4. Click "Create User"
5. Repeat for:
   - `regular1@test.com` (optional, for testing different stages)
   - `dedicated1@test.com` (optional)
   - `advanced1@test.com` (optional)

**Why:** Supabase Auth is separate from database. Can't use SQL to set passwords.

**Details:** See `/HOW_TO_SET_PASSWORDS.md`

---

### Step 2: Sync UUIDs (30 seconds)

**Purpose:** Link auth users to database records

**Location:** Supabase Dashboard → SQL Editor

**Instructions:**
1. Go to: https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/sql/new
2. Copy the script from: `/supabase/create-auth-users.sql`
3. Paste into SQL Editor
4. Click "RUN" (or Cmd/Ctrl + Enter)
5. Wait for: `✅ Database records updated to match auth user IDs!`

**Why:** Auth users get random UUIDs. Database has different UUIDs. Need to sync them.

**Details:** See `/UUID_MISMATCH_FIX.md`

---

### Step 3: Test Login (15 seconds)

**Purpose:** Verify everything works

**Instructions:**
1. Refresh your app
2. Click through to login screen
3. Enter:
   - Email: `beginner1@test.com`
   - Password: `Test123!`
4. Click "Login"
5. Should see: "Welcome back, Arjun Patel!" ✅

**If it fails:** See Troubleshooting section below

---

## 🎨 Visual Guide in App

Your app has built-in visual guides:

```
Startup Flow:
1. Password Setup Guide → How to create auth users
2. Sync Auth Users Screen → How to sync UUIDs
3. Login Screen → Test it works
```

Just follow the on-screen instructions!

---

## 🔍 Understanding the System

### The 3-Part Architecture

**1. Supabase Auth (`auth.users` table)**
- Handles authentication (login/logout)
- Stores emails and encrypted passwords
- Generates UUIDs automatically
- Read-only from SQL (can't set passwords via SQL)

**2. Database (`users`, `profiles`, etc.)**
- Stores user data (name, age, preferences)
- Stores app data (XP, badges, progress)
- Uses user_id as foreign key
- Fully controlled by SQL

**3. Your App (React)**
- Calls auth system for login
- Queries database for user data
- Links them via UUID

### The UUID Problem

```
Scenario:
1. Seed script creates database user:
   user_id: 11111111-1111-1111-1111-111111111111
   email: beginner1@test.com

2. Dashboard creates auth user:
   id: e04b434c-67d8-47c3-a5de-da939d4c5af4
   email: beginner1@test.com

3. Login flow:
   - Auth returns: e04b434c-67d8-47c3-a5de-da939d4c5af4
   - App queries: WHERE user_id = 'e04b434c-67d8-47c3-a5de...'
   - Database has: 11111111-1111-1111-1111-111111111111
   - No match! → 406 Error

4. After sync script:
   - Deletes: user_id = 11111111-1111-1111-1111-111111111111
   - Re-inserts: user_id = e04b434c-67d8-47c3-a5de-da939d4c5af4
   - Now they match! → Login works ✅
```

---

## 🐛 Troubleshooting

### Error: "Invalid login credentials"

**Cause:** Auth user doesn't exist or wrong password

**Fix:**
1. Go to: Authentication → Users
2. Check user exists
3. Status shows "Confirmed" (green)
4. If not confirmed: delete and recreate with "Auto Confirm" checked
5. Verify password is exactly: `Test123!` (capital T, lowercase est, numbers, exclamation)

---

### Error: "406 Not Acceptable"

**Cause:** UUID mismatch (auth UUID ≠ database UUID)

**Fix:**
1. Run the sync script: `/supabase/create-auth-users.sql`
2. See `/UUID_MISMATCH_FIX.md` for details

**Quick check:**
```sql
-- Do auth and database UUIDs match?
SELECT 
  a.id as auth_uuid,
  u.user_id as db_uuid,
  CASE WHEN a.id = u.user_id THEN '✅ Match' ELSE '❌ Mismatch' END
FROM auth.users a
LEFT JOIN users u ON u.email = a.email
WHERE a.email = 'beginner1@test.com';
```

---

### Error: "User not found" or null profile

**Cause:** Auth user exists but database records don't

**Fix:**
1. Check if database record exists:
```sql
SELECT * FROM users WHERE email = 'beginner1@test.com';
```
2. If empty, run sync script (creates database records)
3. If exists, check UUID matches auth

---

### Login works but no data shows

**Cause:** Related records missing (profile, xp_system, etc.)

**Fix:**
```sql
-- Check what records exist
SELECT 
  u.user_id,
  u.email,
  p.profile_id,
  x.xp_id
FROM users u
LEFT JOIN profiles p ON p.user_id = u.user_id
LEFT JOIN xp_system x ON x.user_id = u.user_id
WHERE u.email = 'beginner1@test.com';
```

If profile_id or xp_id is NULL, run the sync script.

---

### Can't access Supabase Dashboard

**Cause:** Not logged in or wrong project

**Fix:**
1. Go to: https://supabase.com/dashboard
2. Login with your Supabase account
3. Select project: chogdybuukuvnduawvwj
4. Now access Auth or SQL Editor

---

## 📊 Test Users Reference

After setup, you'll have these test users:

| Email | Password | Stage | XP | Streak | Badges |
|-------|----------|-------|----|----|--------|
| beginner1@test.com | Test123! | Beginner | 50 | 2 days | 1 |
| regular1@test.com | Test123! | Regular | 500 | 10 days | 3 |
| dedicated1@test.com | Test123! | Dedicated | 1500 | 25 days | 5 |
| advanced1@test.com | Test123! | Advanced | 3500 | 75 days | 8 |

**Use different users to test different UI states!**

---

## ✅ Success Checklist

Before calling it done, verify:

- [ ] Auth users created in Supabase Dashboard
- [ ] Status shows "Confirmed" for each user
- [ ] Sync script ran successfully
- [ ] Message showed: "✅ Database records updated"
- [ ] Login with beginner1@test.com works
- [ ] Welcome message shows: "Welcome back, Arjun Patel!"
- [ ] Home screen loads with XP, streak, badges
- [ ] No errors in browser console

---

## 🎓 Learning Resources

**Key Files:**
- `/HOW_TO_SET_PASSWORDS.md` - Password setup explained
- `/UUID_MISMATCH_FIX.md` - UUID sync explained
- `/FIX_406_ERROR.md` - Quick 406 fix
- `/supabase/create-auth-users.sql` - The sync script
- `/supabase/seed-profiles.sql` - Original seed data

**Supabase Docs:**
- Auth: https://supabase.com/docs/guides/auth
- Database: https://supabase.com/docs/guides/database
- RLS: https://supabase.com/docs/guides/auth/row-level-security

---

## 🚀 Quick Start (3 Minutes Total)

**Don't want to read everything? Follow this:**

1. **Create beginner1 auth user** (1 min)
   - Dashboard → Auth → Users → Add User
   - Email: `beginner1@test.com`
   - Password: `Test123!`
   - ✓ Auto Confirm User
   - Create User

2. **Run sync script** (30 sec)
   - Dashboard → SQL Editor
   - Paste: `/supabase/create-auth-users.sql`
   - Click RUN
   - Wait for ✅

3. **Test login** (30 sec)
   - Refresh app
   - Login with beginner1@test.com / Test123!
   - See welcome message
   - Done! 🎉

---

## 💡 Pro Tips

1. **Use copy buttons** in the app - Avoids typos!
2. **Create just 1 user first** - Test before creating all 4
3. **Check "Auto Confirm"** - Most common mistake!
4. **Run sync after EACH auth user** - Or run once after creating all
5. **Save credentials** - You'll need them for testing

---

## 📞 Still Having Issues?

**Check these in order:**

1. ✅ Auth user exists? (Dashboard → Auth → Users)
2. ✅ Status is "Confirmed"? (green checkmark)
3. ✅ Password is exactly `Test123!`? (case-sensitive)
4. ✅ Sync script ran? (SQL Editor)
5. ✅ Got success message? (✅ Database records updated)
6. ✅ UUIDs match? (Run verification query above)
7. ✅ Browser console clear? (No errors)

If all ✅ but still fails, check RLS policies:
```sql
-- See what policies exist
SELECT * FROM pg_policies WHERE tablename = 'users';
```

---

## 🎉 Success!

Once login works, you're fully set up! The app will:
- ✅ Show personalized home screen
- ✅ Display your XP and streak
- ✅ Show earned badges
- ✅ Load class data
- ✅ Track your progress
- ✅ Everything works!

**Enjoy building your LearnGeeta app!** 🙏

---

**Summary:** Create auth users → Sync UUIDs → Login works → Done! 🚀
