# 🕉️ LearnGeeta 2.0 - Supabase Backend Integration

> **Complete PostgreSQL backend for the LearnGeeta spiritual learning platform**

## 🎯 Overview

This project includes a **fully integrated Supabase backend** with:
- ✅ 28 database tables covering all app features
- ✅ Row Level Security (RLS) for data protection
- ✅ Real-time subscriptions for chat and notifications
- ✅ Helper functions for all database operations
- ✅ Complete documentation and migration guides

## 🚀 Quick Links

| Document | Purpose | Read Time |
|----------|---------|-----------|
| **[QUICK_START.md](./QUICK_START.md)** | Get started in 5 minutes | 5 min |
| **[SUPABASE_INTEGRATION.md](./SUPABASE_INTEGRATION.md)** | Complete setup guide | 20 min |
| **[MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md)** | Migrate from mock to real data | 15 min |
| **[SUPABASE_SUMMARY.md](./SUPABASE_SUMMARY.md)** | Technical overview | 10 min |

## 📦 What's Included

### Database Schema (`/supabase/schema.sql`)
Complete PostgreSQL schema with:
- 🧑‍💼 Auth & User Management (4 tables)
- 🎓 Learning Module (4 tables)
- 🧘 Practice & Progress (2 tables)
- 🕉️ Gamification (4 tables)
- 🎧 Community (3 tables)
- 🎯 Library (2 tables)
- 📆 Events & Store (5 tables)
- 🔔 System (4 tables)

### Helper Functions (`/utils/supabase/database.ts`)
Pre-built services for:
- `userService` - Profile and settings
- `learningService` - Classes and lessons
- `progressService` - Activity tracking
- `gamificationService` - XP and badges
- `communityService` - Chat and rooms
- `notificationService` - Alerts
- `libraryService` - Playlists
- `storeService` - Products and orders

### Example Integration
- **`ProgressDashboardScreen.supabase.tsx`** - Full working example

## ⚡ 5-Minute Setup

```bash
# 1. Create Supabase project at supabase.com

# 2. Copy and run schema
# Open: Supabase Dashboard > SQL Editor
# Paste: /supabase/schema.sql
# Run the SQL

# 3. Create storage buckets
# Go to: Storage > New Bucket
# Create: avatars, media, certificates, attachments

# 4. Update credentials
# Edit: /utils/supabase/info.tsx
# Add your Project ID and API Key

# 5. Done! Your backend is ready.
```

## 🎨 Current Features

### ✅ Working Now (Mock Data)
All 25+ screens are **fully functional** with realistic mock data:
- Login & Registration (4 variants)
- Home Dashboard
- Practice Hub
- Shloka Reader
- Meditation Timer
- Classes Management
- Library & Playlists
- Ask Krish AI
- Leaderboard
- Badges & Rewards
- Store
- News & Social
- Profile & Settings
- And more...

### 🔄 After Supabase Setup
Enable real backend features:
- Real user authentication
- Persistent data storage
- Real-time chat updates
- Actual XP and badges
- Live leaderboards
- Progress tracking
- File uploads
- Multi-device sync

## 📖 How to Use

### For Prototyping (No Setup Needed)
```typescript
// App works right now with mock data!
// Test all features and user flows
// Perfect for design reviews and user testing
```

### For Production (Follow Setup Guide)
```typescript
import { 
  userService, 
  progressService, 
  gamificationService 
} from './utils/supabase/database';

// Get current user
const { data: profile } = await userService.getCurrentProfile();

// Record meditation
await progressService.recordProgress({
  profile_id: profile.profile_id,
  type: 'meditation',
  duration_minutes: 15
});

// Award XP
await gamificationService.addXP(
  profile.profile_id,
  50,
  'Completed meditation'
);
```

## 🔐 Security

### Row Level Security (RLS)
- ✅ Users can only access their own data
- ✅ Messages visible only to room participants
- ✅ Orders are private to owners
- ✅ Public data (badges, events) readable by all

### Authentication
- Email/Password signup
- WhatsApp number login (optional)
- OAuth providers (Google, Facebook)
- Session management
- Secure password hashing

## 📊 Database Structure

```
LearnGeeta Database
├── Auth & Users
│   ├── users (core accounts)
│   ├── profiles (extended data)
│   ├── accounts (multi-account)
│   └── settings (preferences)
│
├── Learning
│   ├── class_batches
│   ├── enrollments
│   ├── lessons
│   └── media
│
├── Progress
│   ├── progress (activity log)
│   └── streaks (daily tracking)
│
├── Gamification
│   ├── badges
│   ├── badge_awards
│   ├── xp_transactions
│   └── leaderboard_entries
│
├── Community
│   ├── rooms (audio/video)
│   ├── messages (chat)
│   └── ask_krish_queries
│
├── Content
│   ├── playlists
│   └── playlist_items
│
├── Commerce
│   ├── events
│   ├── volunteer_opportunities
│   ├── products
│   ├── orders
│   └── order_items
│
└── System
    ├── notifications
    ├── support_tickets
    ├── certificates
    └── audit_logs
```

## 🎓 Module Mapping

| App Feature | Database Tables | Status |
|-------------|----------------|--------|
| **Authentication** | `users`, `profiles` | ✅ Ready |
| **Practice Hub** | `progress`, `streaks`, `xp_transactions` | ✅ Ready |
| **Classes** | `class_batches`, `enrollments`, `lessons` | ✅ Ready |
| **Chat** | `rooms`, `messages` | ✅ Real-time ready |
| **Leaderboard** | `leaderboard_entries`, `xp_transactions` | ✅ Ready |
| **Library** | `playlists`, `playlist_items`, `media` | ✅ Ready |
| **Store** | `products`, `orders`, `order_items` | ✅ Ready |
| **Notifications** | `notifications` | ✅ Real-time ready |
| **Badges** | `badges`, `badge_awards` | ✅ Ready |
| **Events** | `events`, `volunteer_opportunities` | ✅ Ready |

## 💻 Code Examples

### Authentication
```typescript
// Sign up
await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123',
  options: { data: { full_name: 'John Doe' } }
});

// Sign in
await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
});
```

### Real-time Chat
```typescript
// Subscribe to messages
const channel = await communityService.subscribeToRoomMessages(
  roomId,
  (message) => {
    console.log('New message:', message);
  }
);

// Send message
await communityService.sendMessage(
  roomId,
  profileId,
  'Hello everyone!'
);
```

### Track Progress
```typescript
// Record meditation session
await progressService.recordProgress({
  profile_id: profileId,
  type: 'meditation',
  duration_minutes: 15
});

// Update streak
await progressService.updateStreak(profileId);

// Award XP
await gamificationService.addXP(
  profileId,
  30,
  'Daily meditation bonus'
);
```

## 📱 Storage Buckets

| Bucket | Public | Purpose | Size Limit |
|--------|--------|---------|------------|
| `avatars` | ✅ Yes | Profile pictures | 2 MB |
| `media` | ✅ Yes | Videos, audio, PDFs | 100 MB |
| `certificates` | ✅ Yes | Course certificates | 5 MB |
| `attachments` | ❌ No | Chat files | 10 MB |

## 🔄 Migration Path

### Phase-by-Phase Approach
1. **Authentication** - Replace login with Supabase Auth
2. **Profiles** - Use real user data
3. **Progress** - Track real meditation sessions
4. **Gamification** - Real XP, badges, leaderboards
5. **Classes** - Live enrollments
6. **Community** - Real-time chat
7. **Store** - Real orders

See **[MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md)** for detailed steps.

## 📚 Documentation

### Setup Guides
- 📖 [Quick Start](./QUICK_START.md) - 5-minute overview
- 📖 [Integration Guide](./SUPABASE_INTEGRATION.md) - Complete setup
- 📖 [Migration Guide](./MIGRATION_GUIDE.md) - Mock → Real data
- 📖 [Technical Summary](./SUPABASE_SUMMARY.md) - Architecture overview

### Code Reference
- 💻 [Schema SQL](./supabase/schema.sql) - Database structure
- 💻 [Helper Functions](./utils/supabase/database.ts) - API reference
- 💻 [Example Integration](./components/screens/ProgressDashboardScreen.supabase.tsx) - Working code

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript
- **Database**: PostgreSQL (Supabase)
- **Auth**: Supabase Auth
- **Storage**: Supabase Storage
- **Real-time**: Supabase Realtime
- **Styling**: Tailwind CSS

## ✅ Checklist

### Before Starting
- [ ] Read [QUICK_START.md](./QUICK_START.md)
- [ ] Understand app structure
- [ ] Review mock data implementation

### Setup Supabase
- [ ] Create Supabase project
- [ ] Execute schema SQL
- [ ] Create storage buckets
- [ ] Configure authentication
- [ ] Update API credentials

### Integration
- [ ] Test authentication
- [ ] Migrate one screen
- [ ] Test real-time features
- [ ] Add file uploads
- [ ] Deploy to production

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Schema errors** | Ensure SQL runs completely in Supabase Dashboard |
| **RLS violations** | Check user is authenticated, verify policies |
| **Real-time not working** | Enable Realtime in database settings |
| **Upload fails** | Check bucket exists, verify file size/type |

## 📞 Support

- **Supabase Docs**: https://supabase.com/docs
- **Discord**: https://discord.supabase.com
- **Issues**: Check documentation files first

## 🎉 Ready to Go!

The LearnGeeta app is **fully functional** right now with mock data.

When you're ready to add a real backend:
1. Follow [QUICK_START.md](./QUICK_START.md)
2. Set up Supabase (5 minutes)
3. Integrate screens gradually (use [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md))

---

**Made with ❤️ for LearnGeeta 2.0 - Spiritual Learning Platform 🕉️**

*Last Updated: January 2025*
