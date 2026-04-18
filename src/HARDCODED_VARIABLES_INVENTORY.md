# LearnGeeta App - Hardcoded Variables Inventory

> **Last Updated:** January 2025  
> **Purpose:** Complete catalog of all hardcoded variables across the application

---

## 📋 Table of Contents

1. [Design System & Styling](#design-system--styling)
2. [Authentication & User Management](#authentication--user-management)
3. [Screen Content Data](#screen-content-data)
4. [Navigation & Routing](#navigation--routing)
5. [Database Fallback Data](#database-fallback-data)
6. [Test & Development Data](#test--development-data)

---

## 🎨 Design System & Styling

### **File:** `/styles/globals.css`

#### **Color Variables** (LearnGeeta Brand Colors)
```css
--learngeeta-primary: #F57C00          // Primary Saffron
--learngeeta-secondary: #B71C1C        // Secondary Red
--learngeeta-neutral-1: #FFFFFF        // White
--learngeeta-neutral-2: #F7F7F8        // Light Gray Background
--learngeeta-neutral-3: #E6E6E6        // Border Gray
--learngeeta-text-primary: #222222     // Primary Text
--learngeeta-text-secondary: #6B6B6B   // Secondary Text
--learngeeta-pastel-peach: #FFEEE6     // Pastel Peach
--learngeeta-pastel-pink: #FFF0F6      // Pastel Pink
--learngeeta-pastel-mint: #E8F8ED      // Pastel Mint
--learngeeta-success: #34A853          // Success Green
--learngeeta-warning: #F9A825          // Warning Yellow
```

#### **Mapped Tailwind System Colors**
```css
--background: #ffffff
--foreground: #222222
--card: #F7F7F8
--primary: #F57C00
--secondary: #B71C1C
--muted: #F7F7F8
--accent: #FFEEE6
--destructive: #B71C1C
--border: #E6E6E6
--ring: #F57C00
```

#### **Typography Scale**
```css
--text-h1: 28px
--text-h2: 22px
--text-h3: 18px
--text-body: 16px
--text-small: 13px
--text-micro: 11px
--font-size: 16px (root)
```

#### **Spacing & Layout**
```css
--radius: 0.75rem                      // Border radius
--radius-sm: calc(var(--radius) - 4px)
--radius-md: calc(var(--radius) - 2px)
--radius-lg: var(--radius)
--radius-xl: calc(var(--radius) + 4px)
```

#### **Mobile Container**
```css
max-width: 390px                       // Mobile viewport width
min-height: 100vh                      // Full viewport height
target: 390x844px                      // Design frame size
```

---

## 🔐 Authentication & User Management

### **File:** `/App.tsx`

#### **Screen Types** (Union Type)
```typescript
type Screen = 
  | 'auth-user-check'
  | 'sync-auth-users'
  | 'pre-login'
  | 'login' 
  | 'registration'
  | 'onboarding'
  | 'home'
  | 'practice-hub'
  | 'classes'
  | 'library'
  | 'ask-krish'
  | 'menu'
  | 'notifications'
  | 'shloka-reader'
  | 'meditation-timer'
  | 'progress-dashboard'
  | 'gamified-progress'
  | 'leaderboard'
  | 'calendar'
  | 'event-detail'
  | 'profile'
  | 'my-account'
  | 'switch-profile'
  | 'class-chat'
  | 'class-audio-room'
  | 'class-media'
  | 'chat-options'
  | 'library-playlist'
  | 'library-media-detail'
  | 'routine'
  | 'workshops'
  | 'games'
  | 'news'
  | 'social'
  | 'store'
  | 'help'
  | 'volunteer'
  | 'badges'
  | 'rooms-directory'
  | 'goal-setting'
  | 'rewards'
  | 'ask-krish-answer'
  | 'ask-krish-history'
  | 'settings'
  | 'notification-preferences'
  | 'privacy-settings'
  | 'share-progress'
  | 'invite-friends'
  | 'manage-accounts'
  | 'setup-verification'
  | 'test-auth-setup'
  | 'placeholder'
```

#### **Login Variants**
```typescript
type LoginVariant = 'minimal' | 'modern' | 'premium' | 'youthful'
```

#### **Initial State Values**
```typescript
currentScreen: 'auth-user-check'       // Initial screen
activeTab: 'home'                      // Default tab
loginVariant: 'minimal'                // Default login style
loginMethod: 'phone'                   // Default: phone (vs email)
selectedCountry: 'India'               // Default country
databaseReady: false                   // Database connection state
```

### **File:** `/components/screens/PreLoginScreen.tsx`

#### **Countries List** (20 countries)
```typescript
const COUNTRIES = [
  { name: "India", code: "IN", flag: "🇮🇳" },
  { name: "United States", code: "US", flag: "🇺🇸" },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧" },
  { name: "Canada", code: "CA", flag: "🇨🇦" },
  { name: "Australia", code: "AU", flag: "🇦🇺" },
  { name: "Singapore", code: "SG", flag: "🇸🇬" },
  { name: "United Arab Emirates", code: "AE", flag: "🇦🇪" },
  { name: "Germany", code: "DE", flag: "🇩🇪" },
  { name: "France", code: "FR", flag: "🇫🇷" },
  { name: "Nepal", code: "NP", flag: "🇳🇵" },
  { name: "Sri Lanka", code: "LK", flag: "🇱🇰" },
  { name: "Malaysia", code: "MY", flag: "🇲🇾" },
  { name: "South Africa", code: "ZA", flag: "🇿🇦" },
  { name: "New Zealand", code: "NZ", flag: "🇳🇿" },
  { name: "Ireland", code: "IE", flag: "🇮🇪" },
  { name: "Netherlands", code: "NL", flag: "🇳🇱" },
  { name: "Switzerland", code: "CH", flag: "🇨🇭" },
  { name: "Japan", code: "JP", flag: "🇯🇵" },
  { name: "South Korea", code: "KR", flag: "🇰🇷" },
  { name: "Brazil", code: "BR", flag: "🇧🇷" }
]
```

#### **Login Method Logic**
```typescript
loginMethod = (country.code === "IN") ? "phone" : "email"
```

### **File:** `/components/screens/OnboardingScreens.tsx`

#### **Onboarding Steps** (3 steps)
```typescript
const onboardingSteps = [
  {
    id: 1,
    title: "Learn Sacred Texts",
    description: "Dive deep into Bhagavad Gita with verse-by-verse analysis",
    image: "meditation-nature.jpg",
    isLast: false
  },
  {
    id: 2,
    title: "Practice & Grow",
    description: "Daily meditation, shloka reading, and spiritual practices",
    image: "yoga-practice.jpg",
    isLast: false
  },
  {
    id: 3,
    title: "Connect & Share",
    description: "Join classes, engage with community, and track progress",
    image: "community.jpg",
    isLast: true
  }
]
```

---

## 📱 Screen Content Data

### **File:** `/components/screens/HomeScreen.tsx`

Currently using **database functions** (✅ migrated):
- `getHeroBanners()` - Hero carousel banners
- `getTodaySchedule()` - Calendar highlights
- `getCommunityPosts()` - Community feed

#### **Default User Values** (when no profile)
```typescript
userName: "Spiritual Seeker"          // Default username
currentStreak: 0                       // Default streak
totalXP: 0                             // Default XP
```

### **File:** `/components/screens/PracticeHubScreen.tsx`

#### **Today's Practices** (Hardcoded array)
```typescript
const todaysPractices = [
  {
    id: 'daily-shloka',
    title: 'Daily Shloka',
    subtitle: 'Chapter 2, Verse 47',
    icon: BookOpen,
    color: 'bg-orange-100 text-orange-600',
    progress: 70,
    time: '5 min'
  },
  {
    id: 'meditation',
    title: 'Meditation Timer',
    subtitle: '15 min guided session',
    icon: Clock,
    color: 'bg-blue-100 text-blue-600',
    progress: 0,
    time: '15 min'
  },
  // ... more items
]
```

#### **Active Rooms** (Hardcoded array)
```typescript
const activeRooms = [
  {
    id: 1,
    title: 'Morning Meditation',
    host: 'Swami Vedantananda',
    participants: 24,
    isLive: true,
    type: 'meditation'
  },
  // ... more rooms
]
```

#### **Progress Data** (Hardcoded object)
```typescript
const progressData = {
  dayStreak: 12,
  shlokas: { completed: 45, total: 700 },
  meditation: { minutes: 180, sessions: 24 },
  badges: { earned: 7, total: 25 }
}
```

### **File:** `/components/screens/LibraryScreen.tsx`

#### **Media Items** (23 hardcoded items)
```typescript
const mediaItems = [
  {
    id: 1,
    title: "Chapter 1: Arjuna's Dilemma",
    teacher: "Swami Vedantananda",
    duration: "45:32",
    type: "video",
    thumbnail: "unsplash-image-url",
    views: 1234,
    rating: 4.8
  },
  // ... 22 more items
]
```

#### **Playlists** (7 hardcoded playlists)
```typescript
const playlists = [
  {
    id: 1,
    title: "Complete Bhagavad Gita",
    itemCount: 18,
    duration: "24h 15m",
    thumbnail: "unsplash-image-url"
  },
  // ... 6 more playlists
]
```

### **File:** `/components/screens/ClassesScreen.tsx`

Uses **database function** for enrolled classes (✅ partially migrated):
- `getUserClasses(profileId)` - User's enrolled classes

#### **Upcoming Classes** (Hardcoded array - not enrolled)
```typescript
const upcomingClasses = [
  {
    id: 3,
    title: 'Advanced Sanskrit',
    teacher: 'Dr. Ramesh Kumar',
    nextClass: 'Tomorrow, 7:00 PM',
    students: 24,
    level: 'Advanced',
    duration: '8 weeks',
    price: '₹4,999'
  },
  // ... more classes
]
```

### **File:** `/components/screens/AskKrishScreen.tsx`

#### **Suggestion Chips** (8 suggestions)
```typescript
const suggestionChips = [
  "What is dharma?",
  "How to find inner peace?",
  "Explain karma yoga",
  "What is moksha?",
  "Bhakti yoga meaning",
  "Self-realization path",
  "Detachment in life",
  "Purpose of meditation"
]
```

#### **Recent Questions** (6 hardcoded Q&A)
```typescript
const recentQuestions = [
  {
    id: 1,
    question: "What does the Gita say about karma?",
    answer: "The Bhagavad Gita teaches that karma yoga...",
    timestamp: "2 hours ago"
  },
  // ... 5 more Q&As
]
```

#### **Popular Topics** (6 topics)
```typescript
const popularTopics = [
  {
    icon: Heart,
    title: "Bhakti Yoga",
    description: "Path of devotion",
    count: 234
  },
  // ... 5 more topics
]
```

### **File:** `/components/screens/CalendarScreen.tsx`

#### **Calendar Events** (18 hardcoded events)
```typescript
const events = [
  {
    id: 1,
    title: "Bhagavad Gita Class",
    type: "class",
    date: new Date(2025, 9, 10, 18, 0),
    duration: "1.5 hours",
    teacher: "Swami Vedantananda",
    location: "Online"
  },
  // ... 17 more events
]
```

#### **Event Types & Colors**
```typescript
const getEventTypeColor = (type: string) => ({
  "class": "bg-blue-500",
  "meditation": "bg-green-500",
  "workshop": "bg-purple-500",
  "festival": "bg-orange-500",
  "satsang": "bg-pink-500"
})
```

#### **Calendar Configuration**
```typescript
const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
```

### **File:** `/components/screens/LeaderboardScreen.tsx`

#### **Global Leaderboard** (20 entries)
```typescript
const globalLeaderboard = [
  {
    rank: 1,
    name: "Swami Krishna Das",
    avatar: "avatar-url",
    xp: 3500,
    level: 12,
    badges: 15,
    streak: 45
  },
  // ... 19 more entries
]
```

#### **Batch Leaderboard** (10 entries)
```typescript
const batchLeaderboard = [ /* similar structure */ ]
```

#### **Friends Leaderboard** (10 entries)
```typescript
const friendsLeaderboard = [ /* similar structure */ ]
```

#### **Rank Badge Colors**
```typescript
const rankColors = [
  "bg-yellow-100 text-yellow-800",  // Rank 1
  "bg-gray-100 text-gray-800",      // Rank 2
  "bg-amber-100 text-amber-800"     // Rank 3
]
```

### **File:** `/components/screens/BadgesScreen.tsx`

#### **Earned Badges** (8 badges)
```typescript
const earnedBadges = [
  {
    id: 1,
    title: "First Steps",
    description: "Complete your first shloka reading",
    icon: BookOpen,
    color: "bg-blue-500",
    earnedDate: "March 15, 2024",
    rarity: "common",
    category: "learning"
  },
  // ... 7 more badges
]
```

#### **Locked Badges** (17 badges)
```typescript
const lockedBadges = [ /* similar structure */ ]
```

#### **Badge Categories**
```typescript
categories = ["all", "learning", "meditation", "classes", "community"]
```

#### **Badge Rarity Levels**
```typescript
rarity = ["common", "uncommon", "rare", "epic", "legendary"]
```

### **File:** `/components/screens/StoreScreen.tsx`

#### **Store Categories**
```typescript
const categories = [
  { id: "books", name: "Books", count: 234 },
  { id: "courses", name: "Courses", count: 45 },
  { id: "audio", name: "Audio", count: 128 },
  { id: "accessories", name: "Accessories", count: 67 },
  { id: "gifts", name: "Gifts", count: 89 }
]
```

#### **Featured Products** (12+ items)
```typescript
const featuredProducts = [
  {
    id: 1,
    title: "Bhagavad Gita As It Is",
    subtitle: "Complete commentary by A.C. Bhaktivedanta Swami",
    price: "₹299",
    originalPrice: "₹499",
    rating: 4.9,
    reviews: 1247,
    image: "unsplash-url",
    type: "book",
    category: "books",
    discount: "40% OFF",
    bestseller: true
  },
  // ... more products
]
```

### **File:** `/components/screens/NewsScreen.tsx`

#### **News Categories**
```typescript
const categories = [
  { id: "all", name: "All", count: 156 },
  { id: "festivals", name: "Festivals", count: 23 },
  { id: "teachings", name: "Teachings", count: 45 },
  { id: "events", name: "Events", count: 34 },
  { id: "community", name: "Community", count: 54 }
]
```

#### **News Articles** (24+ articles)
```typescript
const newsArticles = [
  {
    id: 1,
    title: "Janmashtami Celebrations 2024",
    excerpt: "Join us for grand celebrations...",
    category: "festivals",
    image: "unsplash-url",
    author: "Admin Team",
    date: "2 days ago",
    readTime: "3 min",
    likes: 156,
    comments: 24
  },
  // ... more articles
]
```

### **File:** `/components/screens/RewardsScreen.tsx`

#### **User Stats** (Hardcoded)
```typescript
const userStats = {
  totalXP: 1250,
  availablePoints: 450,
  level: 3,
  nextLevelXP: 1500
}
```

#### **Rewards Catalog** (6+ rewards)
```typescript
const rewards = [
  {
    id: 1,
    title: "Premium Course Access",
    description: "Unlock any premium course for 30 days",
    cost: 500,
    icon: BookOpen,
    category: "courses",
    available: true
  },
  // ... more rewards
]
```

#### **Recent Activities** (10+ activities)
```typescript
const recentActivities = [
  {
    id: 1,
    action: "Completed Chapter 2",
    xpEarned: 150,
    timeAgo: "2 hours ago"
  },
  // ... more activities
]
```

### **File:** `/components/screens/ProgressDashboardScreen.tsx`

#### **Progress Data** (Hardcoded stats)
```typescript
const progressData = {
  level: 3,
  xp: 1250,
  nextLevelXP: 1500,
  dayStreak: 12,
  totalDays: 45,
  shlokas: { completed: 45, total: 700 },
  meditation: { minutes: 180, sessions: 24 },
  classes: { attended: 8, total: 12 },
  badges: { earned: 7, total: 25 }
}
```

#### **Weekly Stats** (7 days)
```typescript
const weeklyStats = [
  { day: 'Mon', shloka: 2, meditation: 15, xp: 75 },
  { day: 'Tue', shloka: 1, meditation: 20, xp: 90 },
  // ... 5 more days
]
```

#### **Achievements** (4+ achievements)
```typescript
const achievements = [
  {
    id: 1,
    title: "First Steps",
    description: "Complete your first shloka reading",
    icon: BookOpen,
    earned: true,
    earnedDate: "2 weeks ago"
  },
  // ... more achievements
]
```

#### **Goals** (3+ goals)
```typescript
const goals = [
  {
    id: 1,
    title: "Daily Meditation",
    target: "15 minutes daily",
    progress: 80,
    streak: 5,
    color: "bg-green-500"
  },
  // ... more goals
]
```

### **File:** `/components/screens/ShlokaReaderScreen.tsx`

#### **Current Shloka** (Hardcoded example)
```typescript
const currentShloka = {
  chapter: 2,
  verse: 47,
  sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।",
  transliteration: "karmaṇy evādhikāras te mā phaleṣu kadācana",
  translation: "You have a right to perform your actions...",
  commentary: "This verse teaches the principle of karma yoga..."
}
```

#### **Related Verses** (3 verses)
```typescript
const relatedVerses = [
  { chapter: 2, verse: 46, title: "As a reservoir contains water..." },
  { chapter: 2, verse: 48, title: "Be steadfast in yoga, O Arjuna..." },
  { chapter: 3, verse: 19, title: "Therefore, without attachment..." }
]
```

### **File:** `/components/screens/MeditationTimerScreen.tsx`

#### **Meditation Types** (4 types)
```typescript
const meditationTypes = [
  { id: "mindfulness", name: "Mindfulness", description: "Present moment awareness" },
  { id: "breathing", name: "Breath Focus", description: "Focused breathing practice" },
  { id: "mantra", name: "Mantra Meditation", description: "Sacred sound repetition" },
  { id: "guided", name: "Guided", description: "Follow voice instructions" }
]
```

#### **Duration Options**
```typescript
const durations = [
  { value: "5", label: "5 minutes" },
  { value: "10", label: "10 minutes" },
  { value: "15", label: "15 minutes" },
  { value: "20", label: "20 minutes" },
  { value: "30", label: "30 minutes" },
  { value: "45", label: "45 minutes" },
  { value: "60", label: "60 minutes" }
]
```

#### **Timer Settings**
```typescript
selectedDuration: "15"                 // Default 15 minutes
breathingGuide: true                   // Breathing guide enabled
soundEnabled: true                     // Sound enabled
breathingCycle: 4000                   // 4 second breath cycle (ms)
```

### **File:** `/components/screens/MenuScreen.tsx`

#### **Menu Items** (40+ menu items organized in categories)
```typescript
const menuItems = [
  {
    category: "Practice & Learning",
    icon: BookOpen,
    items: [
      { id: "practice-hub", label: "Practice Hub", icon: Target, badge: "3 new" },
      { id: "shloka-reader", label: "Shloka Reader", icon: BookOpen },
      // ... more items
    ]
  },
  // ... more categories
]
```

### **File:** `/components/screens/NotificationsScreen.tsx`

Uses **database function** (✅ migrated):
- `getUserNotifications(userId)` - User notifications

#### **Notification Icon Mapping**
```typescript
const iconMap = {
  class: Calendar,
  achievement: Award,
  social: Heart,
  reminder: Clock,
  community: Users,
  system: Play,
  message: MessageCircle,
  reward: Gift
}
```

#### **Notification Color Mapping**
```typescript
const colorMap = {
  "class": "text-blue-500",
  "achievement": "text-yellow-500",
  "social": "text-pink-500",
  "reminder": "text-orange-500",
  "community": "text-green-500",
  "system": "text-purple-500",
  "reward": "text-red-500"
}
```

### **File:** `/components/screens/MyAccountScreen.tsx`

Uses **database functions** (✅ migrated):
- User profile data from auth
- `getUserClasses(profileId)` - User's classes
- `getUserFriends(userId)` - User's friends
- `getUserAccounts(userId)` - Alternate accounts

#### **Fallback User Profile** (when no data)
```typescript
const userProfile = {
  name: "Spiritual Seeker",
  prn: "Not Set",
  level: 1,
  xp: 0,
  badges: 0,
  email: "Not Set",
  phone: "Not Set",
  joinDate: "Recently"
}
```

---

## 🗺️ Navigation & Routing

### **File:** `/App.tsx`

#### **Tab Navigation Mapping**
```typescript
const handleTabChange = (tab: string) => {
  switch (tab) {
    case 'home': setCurrentScreen('home'); break;
    case 'classes': setCurrentScreen('classes'); break;
    case 'library': setCurrentScreen('library'); break;
    case 'ask-krish': setCurrentScreen('ask-krish'); break;
    case 'class-chat': setCurrentScreen('class-chat'); break;
    case 'profile': setCurrentScreen('my-account'); break;
    case 'settings': setCurrentScreen('settings'); break;
    case 'store': setCurrentScreen('store'); break;
    case 'news': setCurrentScreen('news'); break;
    case 'rewards': setCurrentScreen('rewards'); break;
    default: setCurrentScreen('home');
  }
}
```

---

## 💾 Database Fallback Data

### **File:** `/utils/database.ts`

All fallback functions are documented with hardcoded example data used when the database is unavailable:

#### **Classes Fallback** (2 classes)
```typescript
function getFallbackClasses() {
  return [
    {
      enrollment_id: 'fallback-1',
      status: 'active',
      progress_percent: 75,
      attendance_count: 12,
      batch_id: 'batch-1',
      class_batches: {
        level_name: 'Bhagavad Gita Chapter 2',
        group_name: 'Morning Batch',
        language: 'english',
        trainer: 'Swami Vedantananda'
      }
    },
    // ... 1 more class
  ]
}
```

#### **Community Posts Fallback** (2 posts)
```typescript
function getFallbackCommunityPosts() {
  return [
    {
      id: 1,
      user: 'Raj Kumar',
      avatar: 'https://ui-avatars.com/api/...',
      time: '2h ago',
      content: 'Just completed my 30-day meditation streak!',
      likes: 24,
      comments: 12,
      location: 'Mumbai, India'
    },
    // ... 1 more post
  ]
}
```

#### **Events Fallback** (2 events)
```typescript
function getFallbackEvents() {
  return [
    {
      event_id: 'event-1',
      title: 'Janmashtami Celebration',
      description: 'Join us for a special celebration',
      start_datetime: '2025-10-20T10:00:00Z',
      end_datetime: '2025-10-20T18:00:00Z',
      location: 'ISKCON Temple, Mumbai',
      is_online: false
    },
    // ... 1 more event
  ]
}
```

#### **Leaderboard Fallback** (3 entries)
```typescript
function getFallbackLeaderboard() { /* 3 entries */ }
```

#### **Badges Fallback** (3 badge types)
```typescript
function getFallbackBadges() { /* earned badges */ }
function getFallbackAllBadges() { /* all available badges */ }
```

#### **Rooms Fallback** (1 room)
```typescript
function getFallbackRooms() { /* 1 voice room */ }
```

#### **Messages Fallback** (1 message)
```typescript
function getFallbackMessages() { /* 1 welcome message */ }
```

#### **Ask Krish History Fallback** (1 query)
```typescript
function getFallbackAskKrishHistory() { /* 1 Q&A */ }
```

#### **XP Transactions Fallback** (1 transaction)
```typescript
function getFallbackXpTransactions() { /* 1 XP event */ }
```

#### **Store Items Fallback** (3 products)
```typescript
function getFallbackStoreItems() {
  return [
    {
      item_id: '1',
      name: 'Premium Meditation Cushion',
      price: 1999,
      currency: 'INR',
      image_url: 'unsplash-url',
      category: 'accessories'
    },
    // ... 2 more items
  ]
}
```

#### **News Articles Fallback** (3 articles)
```typescript
function getFallbackNewsArticles() { /* 3 articles */ }
```

#### **Friends Fallback** (3 friends)
```typescript
function getFallbackFriends() {
  return [
    {
      id: '1',
      name: 'Priya Sharma',
      avatar: 'https://ui-avatars.com/api/...',
      level: 4,
      status: 'online',
      xp: 2000
    },
    // ... 2 more friends
  ]
}
```

#### **Accounts Fallback** (2 accounts)
```typescript
function getFallbackAccounts() { /* 2 alternate accounts */ }
```

#### **Hero Banners Fallback** (2 banners)
```typescript
function getFallbackBanners() {
  return [
    {
      id: 1,
      title: 'Chapter 4: The Yoga of Wisdom',
      subtitle: 'Discover the path of knowledge',
      image: 'unsplash-url',
      action: 'Start Learning',
      badge: 'New Chapter'
    },
    // ... 1 more banner
  ]
}
```

#### **Notifications Fallback** (5 notifications)
```typescript
function getFallbackNotifications() { /* 5 sample notifications */ }
```

---

## 🧪 Test & Development Data

### **File:** `/components/screens/PasswordSetupGuideScreen.tsx`

#### **Test User Emails** (5 users per stage)
```typescript
const TEST_USERS = [
  { email: "beginner1@test.com", stage: "Beginner", prn: "LG2024001" },
  { email: "regular1@test.com", stage: "Regular", prn: "LG2024011" },
  { email: "advanced1@test.com", stage: "Advanced", prn: "LG2024021" },
  { email: "champion1@test.com", stage: "Champion", prn: "LG2024031" },
  { email: "guru1@test.com", stage: "Guru", prn: "LG2024041" }
  // 20 more test users (25 total)
]
```

### **File:** `/components/screens/TestAuthSetupScreen.tsx`

#### **Test Profiles** (sample of 5 from 40)
```typescript
const TEST_PROFILES = [
  { email: "beginner1@test.com", stage: "Beginner", prn: "LG2024001" },
  { email: "regular1@test.com", stage: "Regular", prn: "LG2024011" },
  { email: "advanced1@test.com", stage: "Advanced", prn: "LG2024021" },
  { email: "champion1@test.com", stage: "Champion", prn: "LG2024031" },
  { email: "guru1@test.com", stage: "Guru", prn: "LG2024041" }
]
```

#### **Default Test Password**
```typescript
const DEFAULT_PASSWORD = "Test123!"
```

### **File:** `/components/screens/LoginScreen.tsx`

#### **Country Code Mapping** (for phone login)
```typescript
const countryCode = selectedCountry === "India" ? "+91" : "+1"
```

### **File:** `/components/screens/DatabaseStatusScreen.tsx`

#### **Tables to Check** (for database verification)
```typescript
const tablesToCheck = ['users', 'profiles', 'badges', 'progress']
```

### **File:** `/components/dev/ProfileSwitcher.tsx`

Development tool for switching between test profiles (likely has hardcoded test user list)

---

## 📊 Summary Statistics

### **Total Hardcoded Variables Count:**

| Category | Count | Status |
|----------|-------|--------|
| **Design System Variables** | 50+ | ✅ Intentional (Design Tokens) |
| **Screen/Route Names** | 50+ | ✅ Intentional (App Structure) |
| **Test User Data** | 40+ | ⚠️ Development Only |
| **UI Content Arrays** | 200+ | 🔄 To Be Migrated |
| **Fallback Data Functions** | 15+ | ✅ Intentional (Offline Support) |
| **Configuration Constants** | 30+ | ✅ Intentional (App Config) |

### **Migration Status:**

- ✅ **Migrated to Database:** HomeScreen, NotificationsScreen, ClassesScreen (partial), MyAccountScreen
- 🔄 **Using Fallbacks:** All database functions have hardcoded fallback data
- ⚠️ **Still Hardcoded:** LibraryScreen, AskKrishScreen, CalendarScreen, LeaderboardScreen, BadgesScreen, StoreScreen, NewsScreen, RewardsScreen, ProgressDashboardScreen, PracticeHubScreen, MeditationTimerScreen, ShlokaReaderScreen, MenuScreen

---

## 🎯 Next Steps

### **Priority 1: Core Content**
1. Library media items & playlists
2. Ask Krish suggestions & history
3. Calendar events
4. Leaderboard data

### **Priority 2: Gamification**
5. Badges catalog
6. Rewards catalog
7. Progress tracking data

### **Priority 3: Commerce**
8. Store products & categories
9. News articles

### **Priority 4: Static Data** (May remain hardcoded)
- Design system colors
- Typography scale
- Navigation structure
- Menu items structure
- Onboarding steps
- Country list
- Meditation types/durations

---

## 📝 Notes

- **Design tokens** in `globals.css` should remain hardcoded (part of design system)
- **Fallback data** in `database.ts` is intentional for offline support
- **Test data** should only exist in development environment
- **Screen names/routes** are part of app architecture and should remain hardcoded
- **UI content arrays** (events, articles, products) should be migrated to database when SQL schema is executed

---

**Generated:** January 2025  
**App Version:** LearnGeeta Mobile v1.0  
**Database Status:** Supabase integration in progress with fallback support
