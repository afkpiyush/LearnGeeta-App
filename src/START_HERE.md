# 🚀 START HERE - Quick Setup Guide

## ✅ Current Status

You've already:
- ✅ Connected Supabase
- ✅ Run the seed-profiles.sql script
- ✅ Fixed the timeout error

## 🎯 What To Do Right Now (5 Minutes)

### Step 1: Refresh Your App (1 min)

The timeout error is fixed! When you refresh, you'll see:

**"Ready to Verify Database"** screen

### Step 2: Verify Database (1 min)

1. Click **"Check Database Setup"** button
2. Wait 5-10 seconds
3. See results:

**If GREEN ✅ "Database Ready!"**
- Your seed script worked!
- Click "Start Using LearnGeeta"
- Continue to Step 3

**If ORANGE 🟠 "Setup Required"**
- Tables aren't created yet
- Click "Open SQL Editor"
- Copy `/supabase/schema.sql.tsx`
- Paste and Run in SQL Editor
- Come back, click "Check Again"
- Should be GREEN now!

### Step 3: Create Auth Users (3 min)

After database is verified:

1. You'll see **"Test Auth Setup"** screen
2. Click **"Open Supabase Auth Dashboard"**
3. In Supabase, click **"Add User"**
4. Create these 4 users:

```
Email: beginner1@test.com
Password: Test123!
✓ Auto Confirm User

Email: regular1@test.com
Password: Test123!
✓ Auto Confirm User

Email: dedicated1@test.com
Password: Test123!
✓ Auto Confirm User

Email: advanced1@test.com
Password: Test123!
✓ Auto Confirm User
```

5. Back in app, click **"I've Created Auth Users - Continue to Login"**

### Step 4: Start Testing! (∞)

1. **Login screen appears**
2. **Profile Switcher** appears (bottom-right)
3. **Click Test Profiles** button
4. **Select a profile** → email copied
5. **Paste in login** + password: `Test123!`
6. **Login and explore!**

## 🎯 Quick Checklist

- [ ] Refresh app (timeout fixed!)
- [ ] Click "Check Database Setup"
- [ ] See green checkmark (or run schema if orange)
- [ ] Click "Start Using LearnGeeta"
- [ ] Create 4 auth users in Supabase
- [ ] Click "Continue to Login"
- [ ] Use Profile Switcher to test!

## 💡 What Each Profile Tests

| Login | Stage | What To Test |
|-------|-------|-------------|
| beginner1@test.com | New User | Empty states, onboarding |
| regular1@test.com | Active | Progress tracking, streaks |
| dedicated1@test.com | Power User | Leaderboard, badges |
| advanced1@test.com | Expert | Full features, top rank |

**All passwords:** `Test123!`

## 🐛 If Something Goes Wrong

### App won't load
- Hard refresh (Ctrl+Shift+R / Cmd+Shift+R)
- Clear browser cache
- Try different browser

### Database check fails
- Verify you ran seed-profiles.sql
- Check Supabase project is active
- Run schema.sql.tsx if tables missing

### Can't login
- Verify auth user created in Supabase
- Check password is exactly: Test123!
- Ensure "Auto Confirm User" was checked

## 📚 Documentation Files

For detailed info:
- **TIMEOUT_FIX.md** - What was fixed
- **NEXT_STEPS_AFTER_SEED.md** - Seed script next steps
- **HOW_TO_TEST_PROFILES.md** - Testing guide
- **TESTING_READY.md** - Complete overview

## 🎉 You're Almost There!

The hard part is done. Just:
1. Refresh (1 min)
2. Verify database (1 min)
3. Create 4 auth users (3 min)
4. Start testing! (fun!)

**Total time: ~5 minutes to fully working test environment!**

---

**Refresh your app now and follow the on-screen instructions! 🚀**
