# 🚀 LearnGeeta 2.0 - Supabase Integration Guide

This document explains how to integrate the LearnGeeta 2.0 frontend with Supabase backend.

## 📋 Overview

The LearnGeeta app uses a comprehensive PostgreSQL schema with:
- **28+ tables** covering all app modules
- **Row Level Security (RLS)** for data protection
- **Real-time subscriptions** for chat and notifications
- **Storage buckets** for media files
- **Normalized relational structure** with proper foreign keys

## 🔧 Setup Instructions

### Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details:
   - **Name**: LearnGeeta
   - **Database Password**: (choose a strong password)
   - **Region**: Select closest to your users (e.g., ap-south-1 for India)
4. Click "Create new project"

### Step 2: Execute Database Schema

1. Open your Supabase Dashboard
2. Go to **SQL Editor** (left sidebar)
3. Click **New Query**
4. Copy the entire contents of `/supabase/schema.sql`
5. Paste into the SQL editor
6. Click **Run** (or press Ctrl+Enter)
7. Wait for confirmation message

### Step 3: Create Storage Buckets

1. Go to **Storage** (left sidebar)
2. Click **New Bucket** for each:

   **Bucket 1: avatars**
   - Name: `avatars`
   - Public: ✅ Yes
   - File size limit: 2MB
   - Allowed MIME types: `image/png, image/jpeg, image/webp`

   **Bucket 2: media**
   - Name: `media`
   - Public: ✅ Yes
   - File size limit: 100MB
   - Allowed MIME types: `video/*, audio/*, application/pdf`

   **Bucket 3: certificates**
   - Name: `certificates`
   - Public: ✅ Yes (read-only via signed URLs)
   - File size limit: 5MB
   - Allowed MIME types: `application/pdf`

   **Bucket 4: attachments**
   - Name: `attachments`
   - Public: ❌ No
   - File size limit: 10MB
   - Allowed MIME types: `audio/*, image/*, application/*`

### Step 4: Configure Authentication

1. Go to **Authentication** > **Providers**
2. Enable **Email** provider:
   - Enable Email provider: ✅ Yes
   - Confirm email: ✅ Yes (recommended)
   - Email OTP: ✅ Yes (optional)

3. (Optional) Enable **Phone** provider:
   - For WhatsApp number login
   - Requires Twilio integration

4. (Optional) Enable **OAuth** providers:
   - Google (recommended)
   - Facebook
   - Configure redirect URLs

### Step 5: Get API Credentials

1. Go to **Settings** > **API**
2. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc...` (this is safe for client-side)
3. Update `/utils/supabase/info.tsx`:

```typescript
export const projectId = 'your-project-id'; // e.g., 'abcdefgh'
export const publicAnonKey = 'your-anon-key'; // starts with eyJhbGc...
```

### Step 6: Install Dependencies

The Supabase client is already configured. No additional installation needed in Figma Make environment.

```typescript
// Already available:
import { supabase } from './utils/supabase/client';
```

## 📦 Database Structure

### Core Tables

#### 🧑‍💼 Authentication & Users
- `users` - Core user accounts
- `profiles` - Extended user profiles
- `accounts` - Multi-account support
- `family_members` - Family linking

#### 🎓 Learning
- `class_batches` - Class groups
- `enrollments` - User enrollments
- `lessons` - Class lessons
- `media` - Video/Audio content

#### 🧘 Practice & Progress
- `progress` - Activity tracking
- `streaks` - Daily streak tracking

#### 🕉️ Gamification
- `badges` - Achievement definitions
- `badge_awards` - Earned badges
- `xp_transactions` - XP history
- `leaderboard_entries` - Rankings

#### 🎧 Community
- `rooms` - Audio/Video rooms
- `messages` - Chat messages
- `ask_krish_queries` - AI queries

#### 🎯 Content
- `playlists` - User playlists
- `playlist_items` - Playlist content

#### 📆 Events & Store
- `events` - Workshops/Events
- `volunteer_opportunities` - Volunteering
- `products` - Store items
- `orders` - User purchases

#### 🔔 System
- `notifications` - User notifications
- `support_tickets` - Help tickets
- `certificates` - Certificates
- `audit_logs` - Activity logs
- `settings` - User preferences

## 🔐 Security (RLS)

Row Level Security is enabled on all user tables. Policies ensure:

- ✅ Users can only see their own data
- ✅ Messages are visible only to room participants
- ✅ Public data (badges, events, products) is readable by all
- ✅ Admins have elevated permissions (configure via user.role)

## 💻 Using Supabase in Frontend

### Authentication

```typescript
import { supabase } from './utils/supabase/client';

// Sign up
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'securepassword',
  options: {
    data: {
      full_name: 'John Doe'
    }
  }
});

// Sign in
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
});

// Get current user
const { data: { user } } = await supabase.auth.getUser();

// Sign out
await supabase.auth.signOut();
```

### Database Operations

```typescript
import { 
  userService, 
  learningService, 
  progressService,
  gamificationService,
  communityService,
  notificationService
} from './utils/supabase/database';

// Get user profile
const { data: profile } = await userService.getCurrentProfile();

// Get enrollments
const { data: enrollments } = await learningService.getEnrollments(profileId);

// Record meditation progress
await progressService.recordProgress({
  profile_id: profileId,
  type: 'meditation',
  duration_minutes: 15
});

// Add XP
await gamificationService.addXP(profileId, 50, 'Completed meditation');

// Get leaderboard
const { data: leaderboard } = await gamificationService.getLeaderboard('global');
```

### Real-time Subscriptions

```typescript
// Subscribe to room messages
const channel = await communityService.subscribeToRoomMessages(
  roomId,
  (message) => {
    console.log('New message:', message);
    // Update UI with new message
  }
);

// Unsubscribe when done
channel.unsubscribe();

// Subscribe to notifications
const notifChannel = notificationService.subscribeToNotifications(
  profileId,
  (notification) => {
    console.log('New notification:', notification);
    // Show toast notification
  }
);
```

### File Uploads

```typescript
// Upload avatar
const file = event.target.files[0];
const fileExt = file.name.split('.').pop();
const fileName = `${userId}.${fileExt}`;

const { data, error } = await supabase.storage
  .from('avatars')
  .upload(fileName, file, {
    upsert: true
  });

// Get public URL
const { data: { publicUrl } } = supabase.storage
  .from('avatars')
  .getPublicUrl(fileName);

// Update profile with avatar URL
await userService.updateProfile(profileId, {
  avatar_url: publicUrl
});
```

## 🎯 Module Mapping

### Registration Screen → Database
- Uses `users` and `profiles` tables
- Creates initial `settings` entry
- Generates unique PRN

### Practice Hub → Database
- Queries `progress` table for activity
- Updates `streaks` table daily
- Records `xp_transactions`

### Classes → Database
- Displays `class_batches` with open status
- Manages `enrollments`
- Tracks `progress` per lesson

### Library → Database
- Manages `playlists` and `playlist_items`
- References `media` table

### Leaderboard → Database
- Queries `leaderboard_entries`
- Joins with `profiles` and `users`

### Notifications → Database
- Real-time `notifications` subscription
- Marks as read

### Store → Database
- Lists `products`
- Creates `orders` and `order_items`

### Ask Krish → Database
- Stores queries in `ask_krish_queries`
- Can integrate AI responses

## 🔄 Data Flow Example

### User completes meditation session:

1. **Frontend**: User clicks "Complete" after 15-min meditation
2. **Record Progress**:
   ```typescript
   await progressService.recordProgress({
     profile_id: userProfileId,
     type: 'meditation',
     duration_minutes: 15,
     score: null
   });
   ```
3. **Update Streak**:
   ```typescript
   await progressService.updateStreak(userProfileId);
   ```
4. **Award XP**:
   ```typescript
   await gamificationService.addXP(
     userProfileId,
     50,
     'Completed 15-min meditation'
   );
   ```
5. **Update Leaderboard** (automatic via trigger)
6. **Check Badge Criteria**:
   ```typescript
   const { total } = await gamificationService.getUserXP(userProfileId);
   if (total >= 1000) {
     await gamificationService.awardBadge(userProfileId, 'meditation-master-badge-id');
   }
   ```

## 🚨 Important Notes

### Limitations in Figma Make Environment

1. **Schema is read-only** - Cannot modify tables from code
2. **Manual setup required** - Run SQL manually in Supabase Dashboard
3. **KV table still available** - Can use as fallback for prototyping

### Best Practices

1. **Always check for errors**:
   ```typescript
   const { data, error } = await supabase.from('table').select();
   if (error) {
     console.error('Database error:', error);
     return;
   }
   ```

2. **Use transactions for related operations**:
   - Create order + order items
   - Award badge + create notification

3. **Implement proper error handling**:
   - Show user-friendly messages
   - Log errors for debugging

4. **Optimize queries**:
   - Use `.select()` to specify needed columns
   - Use `.limit()` for lists
   - Create indexes for frequently queried columns

5. **Cache frequently accessed data**:
   - User profile
   - Settings
   - Static content (badges, products)

## 📊 Monitoring

### Supabase Dashboard

1. **Database** tab:
   - View table contents
   - Run custom queries
   - Monitor performance

2. **Auth** tab:
   - View users
   - Manage sessions
   - Configure providers

3. **Storage** tab:
   - View uploaded files
   - Monitor usage
   - Set policies

4. **Logs** tab:
   - View API logs
   - Database logs
   - Error tracking

## 🎓 Next Steps

1. ✅ Set up Supabase project
2. ✅ Execute schema
3. ✅ Create storage buckets
4. ✅ Configure authentication
5. ✅ Update API credentials
6. 🔄 Update frontend screens to use real data
7. 🔄 Test authentication flow
8. 🔄 Test data operations
9. 🔄 Deploy to production

## 📚 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Storage Guide](https://supabase.com/docs/guides/storage)

## 🐛 Troubleshooting

### Common Issues

**Issue**: RLS prevents data access
- **Solution**: Check policies in SQL Editor
- Verify user is authenticated
- Ensure `auth.uid()` matches `user_id`

**Issue**: Storage upload fails
- **Solution**: Check bucket exists
- Verify file size limits
- Check MIME type restrictions

**Issue**: Real-time not working
- **Solution**: Enable Realtime in database settings
- Check channel subscription
- Verify RLS policies allow SELECT

**Issue**: Foreign key violations
- **Solution**: Ensure referenced records exist
- Check cascade delete settings
- Verify data integrity

---

**Made with ❤️ for LearnGeeta 2.0**
