# 🧪 Test Profiles Guide

## 📊 40 Test Profiles Created

I've created 40 test profiles across 4 learning stages so you can test the UI at different progression levels.

## 🎯 Profile Categories

### 🌱 Stage 1: Complete Beginners (10 profiles)
**PRN Range**: LG2024001 - LG2024010
**Emails**: beginner1@test.com - beginner10@test.com

**Characteristics**:
- 📈 XP: 50-150
- 🔥 Streak: 0-3 days
- 📖 Shlokas Read: 1-5
- 🧘 Meditation: 0-30 minutes total
- 🏆 Badges: 0-1
- 📊 Level: 1

**Test These Features**:
- First-time user experience
- Onboarding tips
- Simple progress tracking
- Beginner-friendly UI elements

---

### 📚 Stage 2: Regular Learners (10 profiles)
**PRN Range**: LG2024011 - LG2024020
**Emails**: regular1@test.com - regular10@test.com

**Characteristics**:
- 📈 XP: 300-600
- 🔥 Streak: 3-15 days
- 📖 Shlokas Read: 10-30
- 🧘 Meditation: 30-120 minutes total
- 🏆 Badges: 1-3
- 📊 Level: 1-2

**Test These Features**:
- Daily habit tracking
- Moderate progress displays
- Badge unlocking
- Community features

---

### 💪 Stage 3: Dedicated Students (10 profiles)
**PRN Range**: LG2024021 - LG2024030
**Emails**: dedicated1@test.com - dedicated10@test.com

**Characteristics**:
- 📈 XP: 800-1800
- 🔥 Streak: 15-30 days
- 📖 Shlokas Read: 30-100
- 🧘 Meditation: 120-300 minutes total
- 🏆 Badges: 3-6
- 📊 Level: 2-4

**Test These Features**:
- Leaderboard positioning
- Multiple badge displays
- Advanced progress analytics
- Streak bonuses

---

### 🏆 Stage 4: Advanced Practitioners (10 profiles)
**PRN Range**: LG2024031 - LG2024040
**Emails**: advanced1@test.com - advanced10@test.com

**Characteristics**:
- 📈 XP: 2000-4000
- 🔥 Streak: 30-90 days
- 📖 Shlokas Read: 100-250
- 🧘 Meditation: 300-600 minutes total
- 🏆 Badges: 6-10
- 📊 Level: 4-8

**Test These Features**:
- Top leaderboard ranks
- Full badge collection
- Master-level UI elements
- Teaching/helping features

---

## 🔐 How to Login

### Step 1: Set Passwords (One-Time Setup)

1. Go to Supabase Dashboard > Authentication > Users
2. Find a test user (e.g., beginner1@test.com)
3. Click on the user
4. Click "Send Password Recovery" OR manually set password
5. Use password: `Test123!` for all test accounts

### Step 2: Login to App

1. Open LearnGeeta app
2. Enter email: `beginner1@test.com` (or any profile)
3. Enter password: `Test123!`
4. Login!

---

## 🧪 Testing Scenarios

### Scenario 1: New User Experience
**Login as**: beginner1@test.com
**What to test**:
- Empty state displays
- First-time tooltips
- Getting started prompts
- Initial badge earning

### Scenario 2: Building Habits
**Login as**: regular5@test.com
**What to test**:
- Streak tracking accuracy
- Progress charts
- Badge notifications
- XP calculations

### Scenario 3: Active Learner
**Login as**: dedicated3@test.com
**What to test**:
- Leaderboard rankings
- Multiple enrollments
- Community interactions
- Advanced features

### Scenario 4: Master User
**Login as**: advanced1@test.com
**What to test**:
- Top performer UI
- All badges unlocked
- Teaching capabilities
- Full feature access

---

## 📋 Quick Profile Reference

| Email | PRN | Stage | XP Range | Streak | Language |
|-------|-----|-------|----------|--------|----------|
| beginner1@test.com | LG2024001 | Beginner | 50-150 | 0-3 | English |
| beginner5@test.com | LG2024005 | Beginner | 50-150 | 0-3 | English |
| regular1@test.com | LG2024011 | Regular | 300-600 | 3-15 | English |
| regular5@test.com | LG2024015 | Regular | 300-600 | 3-15 | Hindi |
| dedicated1@test.com | LG2024021 | Dedicated | 800-1800 | 15-30 | English |
| dedicated5@test.com | LG2024025 | Dedicated | 800-1800 | 15-30 | English |
| advanced1@test.com | LG2024031 | Advanced | 2000-4000 | 30-90 | Sanskrit |
| advanced5@test.com | LG2024035 | Advanced | 2000-4000 | 30-90 | Sanskrit |

---

## 🎨 UI Elements to Test per Stage

### All Users Should See:
- ✅ Home dashboard
- ✅ Practice hub
- ✅ Library access
- ✅ Ask Krish AI
- ✅ Settings

### Beginners Should See:
- ✅ Getting started banner
- ✅ Tutorial hints
- ✅ Simple progress bars
- ✅ First badge opportunities

### Regular Learners Should See:
- ✅ Streak tracking prominently
- ✅ Badge progress indicators
- ✅ Leaderboard position
- ✅ Class enrollment options

### Dedicated Students Should See:
- ✅ Advanced statistics
- ✅ Multiple active badges
- ✅ Higher leaderboard ranks
- ✅ Teaching opportunities

### Advanced Practitioners Should See:
- ✅ Top 10 leaderboard position
- ✅ Full badge collection
- ✅ Master-level achievements
- ✅ Community leader status

---

## 🔄 How to Run the Seed Script

1. **Open Supabase Dashboard**
   ```
   https://supabase.com/dashboard/project/chogdybuukuvnduawvwj
   ```

2. **Go to SQL Editor**
   - Click "SQL Editor" in left sidebar
   - Click "New Query"

3. **Copy and Paste**
   - Open `/supabase/seed-profiles.sql`
   - Copy ALL contents
   - Paste into SQL Editor

4. **Run**
   - Click "Run" (or Ctrl+Enter)
   - Wait 10-15 seconds
   - Check for success message

5. **Set Passwords**
   - Go to Authentication > Users
   - For each test user, set password to `Test123!`

---

## 🎯 Quick Test Checklist

After running seed data, test:

- [ ] Login with beginner profile - see minimal progress
- [ ] Login with regular profile - see moderate progress
- [ ] Login with dedicated profile - see substantial progress
- [ ] Login with advanced profile - see master-level stats
- [ ] Check leaderboard shows different rankings
- [ ] Verify badges display correctly
- [ ] Test streak counters
- [ ] View progress dashboard variations
- [ ] Check XP calculations
- [ ] Test profile switching

---

## 💡 Pro Tips

1. **Quick Switching**: Logout and login with different emails to test various states
2. **Comparative Testing**: Open multiple browser tabs with different profiles
3. **Language Testing**: Use Hindi profiles (regular2, dedicated6) to test localization
4. **Edge Cases**: Use beginner1 (minimal data) and advanced1 (maximum data)
5. **Real Data**: All profiles have real progress, streaks, and XP transactions

---

## 🐛 Troubleshooting

### Can't Login?
- Check you set the password in Supabase Auth
- Verify email is exactly as listed (e.g., beginner1@test.com)
- Password should be: Test123!

### No Progress Showing?
- Verify seed script ran completely
- Check browser console for errors
- Refresh the page

### Missing Badges?
- Badges are earned based on criteria
- Not all profiles will have all badges
- Higher stage = more badges

---

**Ready to test? Login with beginner1@test.com and Test123! to start!** 🚀
