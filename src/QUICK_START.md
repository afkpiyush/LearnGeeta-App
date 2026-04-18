# 🚀 LearnGeeta 2.0 - Quick Start Guide

## ⚡ 5-Minute Setup

### What You've Got

✅ **Complete Frontend** - 25+ screens fully functional with mock data
✅ **Database Schema** - Production-ready PostgreSQL schema in `/supabase/schema.sql`
✅ **Helper Functions** - Pre-built database utilities in `/utils/supabase/database.ts`
✅ **Integration Guide** - Step-by-step instructions in `/SUPABASE_INTEGRATION.md`

### What You Need to Do

#### Option 1: Continue with Mock Data (Prototyping)
👉 **Nothing!** The app works right now with realistic mock data.
- Perfect for design reviews
- Great for user testing
- No backend setup needed

#### Option 2: Connect to Supabase (Production)
👉 **Follow these 5 steps:**

1. **Create Supabase Project** (2 minutes)
   - Visit [supabase.com](https://supabase.com)
   - Click "New Project"
   - Note your Project URL and API Key

2. **Run Database Schema** (1 minute)
   - Open Supabase Dashboard > SQL Editor
   - Copy `/supabase/schema.sql` 
   - Paste and run in SQL Editor

3. **Create Storage Buckets** (1 minute)
   - Dashboard > Storage > New Bucket
   - Create: `avatars`, `media`, `certificates`, `attachments`

4. **Update Credentials** (30 seconds)
   - Edit `/utils/supabase/info.tsx`
   - Add your Project ID and API Key

5. **Use Real Data** (Optional)
   - See `/components/screens/ProgressDashboardScreen.supabase.tsx` for example
   - Copy pattern to other screens as needed

## 📊 Current State

### ✅ Working Now (No Setup)
- All 25+ screens functional
- Complete UI/UX flows
- Realistic mock data
- Navigation system
- Gamification UI
- Practice tracking UI
- Class management UI
- Store UI
- Social features UI

### 🔄 After Supabase Setup
- Real user authentication
- Persistent data storage
- Real-time chat updates
- Actual XP and badges
- Leaderboard rankings
- Progress tracking
- File uploads
- Multi-device sync

## 🎯 Feature Modules

### Authentication
- **Files**: `LoginScreen.tsx`, `RegistrationScreen.tsx`
- **Tables**: `users`, `profiles`, `settings`
- **Status**: UI complete, connect to Supabase auth

### Practice Hub
- **Files**: `PracticeHubScreen.tsx`, `ShlokaReaderScreen.tsx`, `MeditationTimerScreen.tsx`
- **Tables**: `progress`, `streaks`, `xp_transactions`
- **Status**: UI complete, example integration provided

### Classes
- **Files**: `ClassesScreen.tsx`, `ClassChatScreen.tsx`, `ClassAudioRoomScreen.tsx`
- **Tables**: `class_batches`, `enrollments`, `lessons`, `rooms`, `messages`
- **Status**: UI complete, ready for real-time integration

### Gamification
- **Files**: `ProgressDashboardScreen.tsx`, `LeaderboardScreen.tsx`, `BadgesScreen.tsx`
- **Tables**: `xp_transactions`, `leaderboard_entries`, `badges`, `badge_awards`
- **Status**: Example integration in `ProgressDashboardScreen.supabase.tsx`

### Library
- **Files**: `LibraryScreen.tsx`
- **Tables**: `playlists`, `playlist_items`, `media`
- **Status**: UI complete, ready for media storage

### Community
- **Files**: `AskKrishScreen.tsx`, `NewsScreen.tsx`, `NotificationsScreen.tsx`
- **Tables**: `ask_krish_queries`, `notifications`
- **Status**: UI complete, ready for real-time subscriptions

### Store & Rewards
- **Files**: `StoreScreen.tsx`, `RewardsScreen.tsx`
- **Tables**: `products`, `orders`, `order_items`
- **Status**: UI complete, ready for payment integration

## 🛠️ Development Workflow

### For Designers/Product Managers
```
1. Review current UI → All screens work with mock data
2. Test user flows → Navigation fully functional
3. Gather feedback → Make UI/UX changes
4. No backend needed → Focus on experience
```

### For Developers
```
1. Review schema → /supabase/schema.sql
2. Set up Supabase → Follow SUPABASE_INTEGRATION.md
3. Update screens → Use ProgressDashboardScreen.supabase.tsx as template
4. Add real-time → Use provided subscription examples
5. Deploy → Export and host on Vercel/Netlify
```

## 📁 Key Files

### Must-Read Documentation
- `/SUPABASE_INTEGRATION.md` - Complete integration guide
- `/supabase/schema.sql` - Database schema to execute
- `/QUICK_START.md` - This file

### Configuration
- `/utils/supabase/info.tsx` - API credentials (update this)
- `/utils/supabase/client.ts` - Supabase client setup
- `/utils/supabase/database.ts` - Helper functions

### Example Integration
- `/components/screens/ProgressDashboardScreen.supabase.tsx` - Real data example

## 🎓 Learning Path

### New to Supabase?
1. Read: [Supabase in 6 minutes](https://supabase.com/docs/guides/getting-started)
2. Watch: [Supabase Crash Course](https://www.youtube.com/watch?v=7uKQBl9uZ00)
3. Try: Run the schema and see it in dashboard

### Ready to Integrate?
1. Follow `/SUPABASE_INTEGRATION.md` step-by-step
2. Study `ProgressDashboardScreen.supabase.tsx`
3. Apply pattern to other screens
4. Test with real data

## 🚨 Important Notes

### Environment Limitations
- Schema migrations must be run manually in Supabase Dashboard
- Cannot modify database from code in Figma Make
- KV table (`kv_store_b18c63bb`) still available as fallback

### Best Practices
- Always check for errors in database operations
- Use the provided helper functions in `/utils/supabase/database.ts`
- Test with small datasets first
- Enable RLS policies for security

## 💡 Next Steps

### Immediate (Prototyping)
1. ✅ Test all screens with mock data
2. ✅ Gather user feedback
3. ✅ Refine UI/UX
4. ✅ Plan features

### When Ready (Production)
1. 🔄 Set up Supabase project
2. 🔄 Execute database schema
3. 🔄 Update API credentials
4. 🔄 Integrate real data screen by screen
5. 🔄 Test authentication
6. 🔄 Enable real-time features
7. 🔄 Add file uploads
8. 🔄 Deploy to production

## 📞 Support

### Issues with UI?
- All screens work with mock data
- Check browser console for errors
- Verify all imports are correct

### Issues with Supabase?
- Check API credentials in `/utils/supabase/info.tsx`
- Verify schema was executed successfully
- Check RLS policies in Supabase Dashboard
- Review error messages in browser console

### Need Help?
- Supabase Docs: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
- GitHub Issues: For this project

## 🎉 You're All Set!

The LearnGeeta 2.0 app is **fully functional** right now with mock data.

When you're ready to add a real backend, follow the Supabase integration guide.

**Happy coding! 🕉️**
