# 🔴 406 Error - Quick Fix

## Problem

```
Error: 406 Not Acceptable
URL: /rest/v1/users?select=*&user_id=eq.e04b434c-67d8-47c3...
```

**Cause:** Auth UUID ≠ Database UUID

## Solution (30 seconds)

### 1. Open SQL Editor
```
https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/sql/new
```

### 2. Copy Script
File: `/supabase/create-auth-users.sql`

### 3. Run Script
- Paste into SQL Editor
- Click "RUN"
- Wait for: `✅ Database records updated to match auth user IDs!`

### 4. Login Again
- Email: `beginner1@test.com`
- Password: `Test123!`
- Should work now! ✅

## What It Does

```
Before:
Auth:     e04b434c-67d8-47c3-a5de-da939d4c5af4
Database: 11111111-1111-1111-1111-111111111111
Status:   ❌ Mismatch → 406 Error

After:
Auth:     e04b434c-67d8-47c3-a5de-da939d4c5af4
Database: e04b434c-67d8-47c3-a5de-da939d4c5af4
Status:   ✅ Match → Login Works!
```

## Why This Happened

1. Seed script created users with specific UUIDs (11111111...)
2. Supabase Dashboard created auth users with random UUIDs (e04b434c...)
3. They don't match
4. Login fails

## The Fix

- Deletes old database records (wrong UUID)
- Re-inserts with correct auth UUID
- Preserves all data (profile, XP, badges)

## Verify It Worked

```sql
SELECT 
  a.id as auth_uuid,
  u.user_id as db_uuid,
  CASE WHEN a.id = u.user_id THEN '✅' ELSE '❌' END
FROM auth.users a
JOIN users u ON u.email = a.email
WHERE a.email = 'beginner1@test.com';
```

Should show: ✅

---

**One-time fix. Then login will work forever!**
