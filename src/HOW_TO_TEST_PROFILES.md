# 🧪 How to Test with 40 Different Profiles

## ✅ What I've Created For You

I've created **40 test profiles** across 4 learning stages + a **Profile Switcher Tool** to make testing super easy!

## 🎯 Quick Start

### Step 1: Run the Seed Data Script

1. **Open Supabase Dashboard**
   ```
   https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/sql/new
   ```

2. **Copy the seed script**
   - Open `/supabase/seed-profiles.sql` in your project
   - Copy ALL contents (Ctrl+A, Ctrl+C)

3. **Paste and Run**
   - Paste into SQL Editor
   - Click "Run" (or Ctrl+Enter)
   - Wait 15-20 seconds
   - You should see success message!

### Step 2: Set Passwords (One-Time Setup)

**Option A: Use Recovery Email (Recommended)**
1. Go to: https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users
2. Find any test user (e.g., beginner1@test.com)
3. Click the user
4. Click "Send Password Recovery"
5. Check the email (if configured)

**Option B: Manually Set Password**
1. Go to same URL above
2. Click on a user
3. Look for password field or reset option
4. Set password to: `Test123!`
5. Repeat for profiles you want to test

**Option C: Use Auth SQL** (Fastest - Do this!)
Run this in SQL Editor to set all passwords at once:
```sql
-- This will be in your seed file, but if needed run separately
UPDATE auth.users 
SET encrypted_password = crypt('Test123!', gen_salt('bf'))
WHERE email LIKE '%@test.com';
```

### Step 3: Start Testing!

1. **Open your app**
2. **Look bottom-right corner** - You'll see "Test Profiles" button
3. **Click it** - Profile switcher panel opens
4. **Click any profile** - Email gets copied to clipboard
5. **Go to login screen**
6. **Paste email**, enter password `Test123!`
7. **Login and test!**

## 🎨 Profile Switcher Tool

### What It Looks Like

```
┌─────────────────────────────────┐
│ 🧪 Test Profile Switcher        │
├─────────────────────────────────┤
│ [All] [Beginner] [Regular]      │
│ [Dedicated] [Advanced]           │
├─────────────────────────────────┤
│ ┌─────────────────────────────┐ │
│ │ Arjun (New) - LG2024001     │ │
│ │ beginner1@test.com          │ │
│ │ ⚡50-150 XP 🔥0-3d           │ │
│ └─────────────────────────────┘ │
│                                  │
│ ┌─────────────────────────────┐ │
│ │ Krishna Das (Master)        │ │
│ │ advanced1@test.com          │ │
│ │ ⚡2000-4000 XP 🔥30-90d      │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

### Features

✅ **Filter by stage** - Quick access to specific user types
✅ **One-click copy** - Email copied to clipboard
✅ **Visual indicators** - See XP, streak, and stage at a glance
✅ **40 profiles** - All test accounts listed
✅ **Collapsible** - Minimize when not needed

## 📊 40 Test Profiles Overview

### 🌱 Beginners (LG2024001-010)
**Emails**: beginner1@test.com → beginner10@test.com

| Profile | Name | XP | Streak | Shlokas | Meditation |
|---------|------|----|----|---------|------------|
| beginner1 | Arjun Patel | 50-150 | 0-3d | 1-5 | 0-30min |
| beginner2 | Priya Sharma | 50-150 | 0-3d | 1-5 | 0-30min |
| beginner3 | Rahul Gupta | 50-150 | 0-3d | 1-5 | 0-30min |
| ... | ... | ... | ... | ... | ... |

**Test With These**:
- First-time user experience
- Empty state displays
- Getting started flows
- Initial badge earning

---

### 📚 Regular Learners (LG2024011-020)
**Emails**: regular1@test.com → regular10@test.com

| Profile | Name | XP | Streak | Shlokas | Meditation |
|---------|------|----|----|---------|------------|
| regular1 | Meera Gupta | 300-600 | 3-15d | 10-30 | 30-120min |
| regular2 | Karthik Nair | 300-600 | 3-15d | 10-30 | 30-120min |
| regular3 | Anjali Desai | 300-600 | 3-15d | 10-30 | 30-120min |
| ... | ... | ... | ... | ... | ... |

**Test With These**:
- Active user dashboards
- Streak tracking
- Progress charts
- Badge notifications

---

### 💪 Dedicated Students (LG2024021-030)
**Emails**: dedicated1@test.com → dedicated10@test.com

| Profile | Name | XP | Streak | Shlokas | Meditation |
|---------|------|----|----|---------|------------|
| dedicated1 | Lakshmi Krishnan | 800-1800 | 15-30d | 30-100 | 120-300min |
| dedicated2 | Varun Shetty | 800-1800 | 15-30d | 30-100 | 120-300min |
| dedicated3 | Ishaan Kapoor | 800-1800 | 15-30d | 30-100 | 120-300min |
| ... | ... | ... | ... | ... | ... |

**Test With These**:
- Leaderboard rankings
- Multiple badges
- Advanced analytics
- Community features

---

### 🏆 Advanced Practitioners (LG2024031-040)
**Emails**: advanced1@test.com → advanced10@test.com

| Profile | Name | XP | Streak | Shlokas | Meditation |
|---------|------|----|----|---------|------------|
| advanced1 | Swami Krishna Das | 2000-4000 | 30-90d | 100-250 | 300-600min |
| advanced2 | Radhika Venkatesh | 2000-4000 | 30-90d | 100-250 | 300-600min |
| advanced3 | Yash Tripathi | 2000-4000 | 30-90d | 100-250 | 300-600min |
| ... | ... | ... | ... | ... | ... |

**Test With These**:
- Top leaderboard positions
- Full badge collections
- Master-level UI
- Teaching capabilities

---

## 🧪 Testing Scenarios

### Scenario 1: New User Journey
```
1. Login as: beginner1@test.com
2. Check: Empty state messages
3. Check: Getting started prompts
4. Check: First badge opportunity
5. Check: Simple progress displays
```

### Scenario 2: Active Learner
```
1. Login as: regular5@test.com
2. Check: Streak counter working
3. Check: Progress charts populated
4. Check: Badge progress indicators
5. Check: XP calculations correct
```

### Scenario 3: Power User
```
1. Login as: dedicated3@test.com
2. Check: Leaderboard ranking
3. Check: Multiple active badges
4. Check: Advanced statistics
5. Check: Community participation
```

### Scenario 4: Master User
```
1. Login as: advanced1@test.com
2. Check: Top 10 leaderboard
3. Check: All badges displayed
4. Check: Teaching features
5. Check: Expert-level UI elements
```

### Scenario 5: Cross-Stage Comparison
```
1. Login as beginner1@test.com - Screenshot UI
2. Login as regular1@test.com - Screenshot UI
3. Login as dedicated1@test.com - Screenshot UI
4. Login as advanced1@test.com - Screenshot UI
5. Compare: How UI adapts to user level
```

### Scenario 6: Language Testing
```
1. Login as regular2@test.com (Hindi)
2. Login as dedicated6@test.com (Hindi)
3. Login as advanced1@test.com (Sanskrit)
4. Check: Language-specific content
5. Check: Devanagari text rendering
```

---

## 📋 Test Checklist

### Core Features to Test per Profile

- [ ] **Login/Logout** works smoothly
- [ ] **Profile data** loads correctly
- [ ] **XP total** displays accurately
- [ ] **Streak counter** shows right value
- [ ] **Badge display** matches achievements
- [ ] **Progress charts** render with data
- [ ] **Leaderboard** shows correct ranking
- [ ] **Meditation stats** calculated properly
- [ ] **Shloka count** accurate
- [ ] **Navigation** smooth across screens

### UI States to Verify

- [ ] **Empty states** (beginner profiles)
- [ ] **Partial progress** (regular profiles)
- [ ] **Rich data displays** (dedicated profiles)
- [ ] **Maxed out stats** (advanced profiles)
- [ ] **Loading states** work properly
- [ ] **Error handling** graceful
- [ ] **Responsive design** on mobile
- [ ] **Color coding** by achievement level

---

## 💡 Pro Testing Tips

### 1. Quick Profile Switching
Open 2 browser windows:
- Window 1: Login screen (to switch profiles)
- Window 2: App screens (to see UI changes)

### 2. Comparative Screenshots
Take screenshots of same screen across all 4 stages:
- Beginner dashboard
- Regular dashboard  
- Dedicated dashboard
- Advanced dashboard

### 3. Data Validation
Check if displayed data matches database:
```sql
-- Run in Supabase SQL Editor
SELECT 
  u.full_name,
  p.prn,
  COALESCE(SUM(x.amount), 0) as total_xp,
  s.current_streak_days
FROM users u
JOIN profiles p ON u.user_id = p.user_id
LEFT JOIN xp_transactions x ON p.profile_id = x.profile_id
LEFT JOIN streaks s ON p.profile_id = s.profile_id
WHERE u.email = 'beginner1@test.com'
GROUP BY u.full_name, p.prn, s.current_streak_days;
```

### 4. Performance Testing
- Login with beginner (minimal data)
- Login with advanced (maximum data)
- Compare load times
- Check for lag or slowness

### 5. Edge Cases
- User with 0 XP (some beginners)
- User with 0 streak (check streak reset)
- User with max badges (advanced users)
- User with no enrollments vs many

---

## 🐛 Troubleshooting

### Profile Switcher Not Showing?
- Check you're not on 'setup-verification' screen
- Look bottom-right corner
- Try refreshing page

### Can't Login?
- Verify password is `Test123!` (case-sensitive)
- Check email is exact match (e.g., beginner1@test.com)
- Confirm seed script ran successfully
- Check Supabase Auth dashboard

### No Progress Data?
- Verify seed script completed fully
- Check database has xp_transactions, progress, streaks tables
- Look at browser console for errors
- Query database directly to verify data exists

### Profile Switcher Email Copy Fails?
- Check clipboard permissions in browser
- Try manually typing the email
- Use the list in TEST_PROFILES_GUIDE.md

---

## 📚 Reference Files

- **`/supabase/seed-profiles.sql`** - Creates all 40 profiles
- **`/TEST_PROFILES_GUIDE.md`** - Detailed profile information
- **`/components/dev/ProfileSwitcher.tsx`** - Switcher component
- **`/HOW_TO_TEST_PROFILES.md`** - This file!

---

## ✅ Quick Start Summary

```bash
# 1. Run seed script in Supabase SQL Editor
# 2. Set passwords (Test123! for all)
# 3. Open app
# 4. Click "Test Profiles" button (bottom-right)
# 5. Click a profile to copy email
# 6. Login with copied email + Test123!
# 7. Test the UI!
```

---

**You now have 40 different user states to test with! Have fun exploring how the UI responds to each profile! 🎉**
