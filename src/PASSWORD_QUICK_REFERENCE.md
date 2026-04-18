# 🔑 Password Setup - Quick Reference

## ❌ What Doesn't Work

```sql
-- ❌ SQL doesn't work for passwords
UPDATE auth.users SET password = 'Test123!';
-- Error: auth.users is read-only
```

## ✅ What Does Work

**Supabase Dashboard UI** (Manual creation)

## 📋 Quick Steps

### 1. Open Supabase
```
https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users
```

### 2. Click "+ Add User"
Top right, green button

### 3. Fill Form
```
Email:    beginner1@test.com
Password: Test123!
[✓] Auto Confirm User  ← MUST CHECK!
```

### 4. Click "Create User"

### 5. Done!
User can now login

## 🎯 All 4 Users

Copy these exactly:

```
1. beginner1@test.com  / Test123!
2. regular1@test.com   / Test123!
3. dedicated1@test.com / Test123!
4. advanced1@test.com  / Test123!
```

⚠️ **Check "Auto Confirm User" for each!**

## ⚡ Super Quick (30 sec)

1. [Click here](https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users) → Opens Supabase
2. "+ Add User" → Opens form
3. Email: `beginner1@test.com`
4. Password: `Test123!`
5. ✓ Auto Confirm User
6. "Create User" → Done!

## ⚠️ Critical Checkboxes

**Auto Confirm User** - MUST BE CHECKED!

Without it:
- ❌ Login fails
- ❌ "Invalid credentials" error

With it:
- ✅ Login works immediately
- ✅ No email verification needed

## 🧪 Test It Works

```bash
1. Create user in Supabase
2. Go to your app
3. Click "Continue to Login"
4. Enter: beginner1@test.com
5. Password: Test123!
6. Click Login
7. Should see: "Welcome back, Arjun Patel!" ✅
```

## 🐛 Troubleshooting

### Login still fails?
- [ ] User exists in Supabase Auth Users list?
- [ ] Status shows "Confirmed" (green)?
- [ ] Password exactly: `Test123!` (case-sensitive)?
- [ ] "Auto Confirm User" was checked?

### User created but can't login?
→ Forgot "Auto Confirm User"
→ Delete user, recreate with checkbox checked

### Wrong password error?
→ Must be exactly: `Test123!`
→ Has capital T and exclamation mark

## 📱 In Your App

**Refresh now** to see:
- Visual step-by-step guide
- Copy buttons for all credentials
- Direct link to Supabase
- Success checklist

## 💡 Pro Tips

1. **Use copy buttons** - Avoid typos
2. **Create 1 first** - Test it works
3. **Create other 3 later** - Different test scenarios
4. **Check the checkbox!** - Auto Confirm User

---

**Password: `Test123!` (copy this exactly!)**

**Checkbox: "Auto Confirm User" (don't forget!)**

**Link: [Open Supabase](https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users)**
