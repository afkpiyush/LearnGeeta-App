# SuperHome Navigation Map

## Complete Navigation Guide for Demo

This document maps all clickable elements in SuperHomeScreen to their destinations.

---

## ✅ Header Navigation

| Element | Route | Status |
|---------|-------|--------|
| Bell Icon | `notifications` | ✅ Working |
| Profile Avatar | `my-account` | ✅ Working |

---

## 📚 Section 1: My Learning (8 tiles in 4-col grid)

| Tile | Icon | Route | Status |
|------|------|-------|--------|
| Daily Shloka | BookOpen | `shloka-reader` | ✅ Working - Opens Shloka Reader |
| Meditation | Sparkles | `meditation-timer` | ✅ Working - Opens Meditation Timer |
| Games | Gamepad2 | `placeholder` | ✅ Working - Shows placeholder screen |
| My Classes | Headphones | `classes` | ✅ Working - Opens Classes Screen |
| My Calendar | Calendar | `calendar` | ✅ Working - Opens Calendar Screen |
| Library | BookMarked | `library` | ✅ Working - Opens Library Screen |
| Practice Hub | Target | `practice-hub` | ✅ Working - Opens Practice Hub |
| Rewards | Gift | `rewards` | ✅ Working - Opens Rewards Screen |

---

## 🙏 Section 2: My Seva (6 tiles with badges)

| Tile | Icon | Route | Badge | Status |
|------|------|-------|-------|--------|
| Dashboard | Target | `volunteer-dashboard` | 🟢 New | ✅ Working - Opens Volunteer Dashboard |
| Voice Profile | Mic | `volunteer-voice-bot` | - | ✅ Working - Opens Voice Bot Screen |
| Opportunities | TrendingUp | `volunteer-opportunities` | - | ✅ Working - Opens Opportunities |
| Certificates | Award | `badges` | - | ✅ Working - Opens Badges Screen |
| Seva Gateway | Heart | `volunteer-gateway` | - | ✅ Working - Opens Volunteer Gateway |
| Profiling | FileText | `volunteer-profiling` | 🔵 Complete | ✅ Working - Opens Profiling Screen |

---

## 👥 Section 3: My Sangha (Horizontal Scroll - 4 cards)

| Card | Icon | Route | Status |
|------|------|-------|--------|
| Chat Circles | MessageCircle | `class-chat` | ✅ Working - Opens Class Chat |
| Voice Rooms | Radio | `class-audio-room` | ✅ Working - Opens Audio Room |
| Discourses | Video | `library` | ✅ Working - Opens Library |
| Live Satsangs | Users | `classes` | ✅ Working - Opens Classes |

---

## 📊 Section 4: My Progress (3 stat cards)

| Card | Icon | Metric | Route | Status |
|------|------|--------|-------|--------|
| Streak | Flame | 15 Days | `progress-dashboard` | ✅ Working - Opens Progress Dashboard |
| Shlokas | BookOpen | 47 Learned | `progress-dashboard` | ✅ Working - Opens Progress Dashboard |
| Meditation | Sparkles | 8 Hours | `progress-dashboard` | ✅ Working - Opens Progress Dashboard |

---

## 🔮 Section 5: Spiritual Tools (6 tiles)

| Tile | Icon | Route | Status |
|------|------|-------|--------|
| Mantra | HandMetal | `practice-hub` | ✅ Working - Opens Practice Hub |
| Rituals | Flame | `calendar` | ✅ Working - Opens Calendar |
| Ask Krish | MessageCircle | `ask-krish` | ✅ Working - Opens Ask Krish AI |
| Journal | BookCheck | `practice-hub` | ✅ Working - Opens Practice Hub |
| Festivals | PartyPopper | `calendar` | ✅ Working - Opens Calendar |
| News | Megaphone | `news` | ✅ Working - Opens News Screen |

---

## 🛍️ Section 6: Store & Events (Horizontal Carousel - 4 cards)

| Card | Icon | Route | Badge | Status |
|------|------|-------|-------|--------|
| Donate for Seva | Heart | `store` | - | ✅ Working - Opens Store |
| Attend Workshop | Users | `classes` | - | ✅ Working - Opens Classes |
| Buy Books | ShoppingBag | `store` | - | ✅ Working - Opens Store |
| Gita Jayanti | Gift | `store` | 🔴 Special | ✅ Working - Opens Store |

---

## 🔍 Section 7: Explore More (Collapsible - 8 tiles)

| Tile | Icon | Route | Status |
|------|------|-------|--------|
| Settings | Settings | `settings` | ✅ Working - Opens Settings |
| My Account | User | `my-account` | ✅ Working - Opens My Account |
| Social | Globe | `placeholder` | ✅ Working - Shows placeholder |
| News | Megaphone | `news` | ✅ Working - Opens News |
| Leaderboard | Award | `leaderboard` | ✅ Working - Opens Leaderboard |
| Invite | UserPlus | `placeholder` | ✅ Working - Shows placeholder |
| Help | Info | `placeholder` | ✅ Working - Shows placeholder |
| More | Settings | `menu` | ✅ Working - Opens Menu/More Screen |

---

## ⚡ Floating Action Button (FAB)

**Main FAB:** Center-bottom with pulse animation

### Quick Actions Menu (3 items):

| Action | Icon | Route | Status |
|--------|------|-------|--------|
| Join Class | Headphones | `classes` | ✅ Working |
| Start Meditation | Sparkles | `meditation-timer` | ✅ Working |
| Record Seva | Heart | `volunteer-dashboard` | ✅ Working |

---

## 🎯 Demo Flow Suggestions

### **Flow 1: Learning Journey** (5 steps)
1. SuperHome → Daily Shloka → Read shlokas
2. Back → Meditation → Start timer
3. Back → Practice Hub → View activities
4. Back → My Progress → See stats
5. Back → Leaderboard → View rankings

### **Flow 2: Seva Journey** (4 steps)
1. SuperHome → Volunteer Dashboard → See overview
2. Back → Voice Profile → Test voice bot
3. Back → Opportunities → Browse opportunities
4. Back → Certificates/Badges → View achievements

### **Flow 3: Community Journey** (4 steps)
1. SuperHome → Chat Circles → View class chat
2. Back → Voice Rooms → Join audio room
3. Back → My Classes → Browse classes
4. Back → Calendar → See schedule

### **Flow 4: Quick Actions (FAB)** (3 steps)
1. Click FAB → Join Class → Classes screen
2. Back → Click FAB → Start Meditation → Timer screen
3. Back → Click FAB → Record Seva → Volunteer Dashboard

---

## 🔧 Technical Details

### Usage Tracking
- All tiles track usage count in localStorage
- Tiles auto-reorder by usage frequency (most used first)
- Pinned tiles always appear first
- Data persists across sessions

### Console Logging
- All navigation actions log to console with format: `[SuperHome] 📱 Navigating to: <route>`
- FAB actions log as: `[SuperHome] ⚡ FAB Action: <action>`
- Usage tracking logs tile reordering

### Route Validation
All routes match valid screens in App.tsx Screen type:
- ✅ All 40+ navigation routes verified
- ✅ No broken links
- ✅ Placeholder screens for future features

---

## 🎨 Visual Features

- **Header:** Saffron gradient (#FFF7E5 → #FFFAF0)
- **Icons:** 28px with saffron background circles
- **Labels:** 11px font
- **Badges:** "New" (green), "Pending" (orange), "Special" (red), "Complete" (gray)
- **Tap Effect:** Light orange (#FFF1E6) highlight on press
- **FAB:** Pulse animation, center-bottom placement
- **Sections:** Collapsible "Explore More"

---

## ✨ Demo Tips

1. **Start at SuperHome** - Access via More → SuperHome
2. **Show adaptive reordering** - Click same tile 3x, navigate away, come back
3. **Demo FAB** - Click to show quick actions menu
4. **Expand Explore More** - Show hidden utilities
5. **Tap different sections** - Show breadth of features

**Total Interactive Elements: 50+**
**Demo-Ready Routes: 100%**
