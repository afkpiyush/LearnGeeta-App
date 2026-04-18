# 🔄 Migration Guide: Mock Data → Supabase

This guide helps you gradually migrate from mock data to real Supabase data, one module at a time.

## 📋 Migration Strategy

### Phased Approach (Recommended)

```
Phase 1: Authentication (Week 1)
  ↓
Phase 2: User Profiles (Week 1-2)
  ↓
Phase 3: Progress & Streaks (Week 2)
  ↓
Phase 4: Gamification (Week 3)
  ↓
Phase 5: Classes & Lessons (Week 3-4)
  ↓
Phase 6: Community Features (Week 4-5)
  ↓
Phase 7: Store & Payments (Week 5-6)
```

## 🎯 Phase-by-Phase Migration

### Phase 1: Authentication ⭐ START HERE

**Goal**: Replace login/registration with Supabase Auth

**Files to Update**:
- `LoginScreen.tsx`
- `RegistrationScreen.tsx`
- `App.tsx` (add auth state)

**Changes**:

1. **Update LoginScreen.tsx**:
```typescript
// Before (Mock)
const handleLogin = () => {
  setCurrentScreen('onboarding');
};

// After (Supabase)
const handleLogin = async () => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  });
  
  if (error) {
    alert(error.message);
    return;
  }
  
  setCurrentScreen('onboarding');
};
```

2. **Update RegistrationScreen.tsx**:
```typescript
// After (Supabase)
const handleRegister = async () => {
  // Sign up with Supabase
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: formData.email,
    password: formData.password,
    options: {
      data: {
        full_name: formData.name,
        phone: `${formData.countryCode}${formData.phone}`
      }
    }
  });
  
  if (authError) {
    alert(authError.message);
    return;
  }
  
  // Create profile
  if (authData.user) {
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        user_id: authData.user.id,
        timezone: formData.timezone,
        language: formData.language
      });
      
    if (profileError) {
      console.error('Profile creation error:', profileError);
    }
  }
  
  onRegister();
};
```

3. **Update App.tsx** (add auth persistence):
```typescript
import { useEffect, useState } from 'react';
import { supabase } from './utils/supabase/client';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
      
      if (session) {
        setCurrentScreen('home');
      }
    });
    
    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );
    
    return () => subscription.unsubscribe();
  }, []);
  
  // ... rest of your code
}
```

**Testing Checklist**:
- [ ] Can create new account
- [ ] Can login with credentials
- [ ] Session persists on refresh
- [ ] Can logout
- [ ] Error messages show correctly

---

### Phase 2: User Profiles & Settings

**Goal**: Use real user data from Supabase

**Files to Update**:
- `MyAccountScreen.tsx`
- `SettingsScreen.tsx`

**Changes**:

```typescript
// In MyAccountScreen.tsx
import { useState, useEffect } from 'react';
import { userService } from '../../utils/supabase/database';

export function MyAccountScreen({ onBack, onNavigate }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadProfile();
  }, []);
  
  const loadProfile = async () => {
    const { data, error } = await userService.getCurrentProfile();
    if (data) {
      setProfile(data);
    }
    setLoading(false);
  };
  
  // Use profile data in UI
  return (
    <MobileLayout title="My Account" onBack={onBack}>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div>
          <h2>{profile?.user?.full_name}</h2>
          <p>{profile?.prn}</p>
          {/* ... rest of UI */}
        </div>
      )}
    </MobileLayout>
  );
}
```

**Testing Checklist**:
- [ ] Profile data loads correctly
- [ ] Can update profile
- [ ] Settings save to database
- [ ] Changes persist

---

### Phase 3: Progress & Streaks

**Goal**: Track real user progress and meditation streaks

**Files to Update**:
- `ProgressDashboardScreen.tsx` (use `.supabase.tsx` version)
- `MeditationTimerScreen.tsx`
- `ShlokaReaderScreen.tsx`

**Changes**:

```typescript
// In MeditationTimerScreen.tsx
const handleSessionComplete = async () => {
  const { data: profile } = await userService.getCurrentProfile();
  
  if (!profile) return;
  
  // Record progress
  await progressService.recordProgress({
    profile_id: profile.profile_id,
    type: 'meditation',
    duration_minutes: parseInt(selectedDuration)
  });
  
  // Update streak
  await progressService.updateStreak(profile.profile_id);
  
  // Award XP
  await gamificationService.addXP(
    profile.profile_id,
    parseInt(selectedDuration) * 2, // 2 XP per minute
    'Completed meditation session'
  );
  
  alert(`Meditation completed! +${parseInt(selectedDuration) * 2} XP earned`);
};
```

**Testing Checklist**:
- [ ] Meditation sessions save to database
- [ ] Streak updates correctly
- [ ] XP is awarded
- [ ] Progress displays accurately

---

### Phase 4: Gamification

**Goal**: Real leaderboards, badges, and XP system

**Files to Update**:
- `LeaderboardScreen.tsx`
- `BadgesScreen.tsx`
- `RewardsScreen.tsx`

**Changes**:

```typescript
// In LeaderboardScreen.tsx
const [leaderboard, setLeaderboard] = useState([]);

useEffect(() => {
  loadLeaderboard();
}, []);

const loadLeaderboard = async () => {
  const { data } = await gamificationService.getLeaderboard('global', 100);
  setLeaderboard(data || []);
};

// Subscribe to real-time updates
useEffect(() => {
  const channel = supabase
    .channel('leaderboard')
    .on('postgres_changes',
      { event: '*', schema: 'public', table: 'leaderboard_entries' },
      () => {
        loadLeaderboard(); // Refresh when leaderboard changes
      }
    )
    .subscribe();
    
  return () => { channel.unsubscribe(); };
}, []);
```

**Testing Checklist**:
- [ ] Leaderboard shows real users
- [ ] Rankings update correctly
- [ ] Badges award properly
- [ ] XP transactions record

---

### Phase 5: Classes & Lessons

**Goal**: Real class enrollments and lesson tracking

**Files to Update**:
- `ClassesScreen.tsx`
- `ClassChatScreen.tsx`
- `ClassAudioRoomScreen.tsx`

**Changes**:

```typescript
// In ClassesScreen.tsx
const [myClasses, setMyClasses] = useState([]);
const [availableClasses, setAvailableClasses] = useState([]);

useEffect(() => {
  loadClasses();
}, []);

const loadClasses = async () => {
  const { data: profile } = await userService.getCurrentProfile();
  if (!profile) return;
  
  // Load enrolled classes
  const { data: enrollments } = await learningService.getEnrollments(
    profile.profile_id
  );
  setMyClasses(enrollments || []);
  
  // Load available classes
  const { data: available } = await learningService.getAvailableBatches();
  setAvailableClasses(available || []);
};

const handleEnroll = async (batchId) => {
  const { data: profile } = await userService.getCurrentProfile();
  if (!profile) return;
  
  const { error } = await learningService.enrollInBatch(
    profile.profile_id,
    batchId
  );
  
  if (!error) {
    loadClasses(); // Refresh
  }
};
```

**Testing Checklist**:
- [ ] Classes load from database
- [ ] Can enroll in classes
- [ ] Enrollment persists
- [ ] Class progress tracks

---

### Phase 6: Community Features

**Goal**: Real-time chat and Ask Krish queries

**Files to Update**:
- `ClassChatScreen.tsx`
- `AskKrishScreen.tsx`
- `NotificationsScreen.tsx`

**Changes**:

```typescript
// In ClassChatScreen.tsx
const [messages, setMessages] = useState([]);

useEffect(() => {
  loadMessages();
  
  // Subscribe to new messages
  const channel = communityService.subscribeToRoomMessages(
    roomId,
    (newMessage) => {
      setMessages(prev => [newMessage, ...prev]);
    }
  );
  
  return () => { channel.unsubscribe(); };
}, [roomId]);

const loadMessages = async () => {
  const { data } = await communityService.getRoomMessages(roomId);
  setMessages(data || []);
};

const handleSendMessage = async () => {
  const { data: profile } = await userService.getCurrentProfile();
  if (!profile || !message.trim()) return;
  
  await communityService.sendMessage(
    roomId,
    profile.profile_id,
    message,
    'text'
  );
  
  setMessage('');
};
```

**Testing Checklist**:
- [ ] Messages save to database
- [ ] Real-time updates work
- [ ] Notifications appear
- [ ] Ask Krish queries save

---

### Phase 7: Store & Payments

**Goal**: Real product catalog and orders

**Files to Update**:
- `StoreScreen.tsx`
- `RewardsScreen.tsx`

**Changes**:

```typescript
// In StoreScreen.tsx
const [products, setProducts] = useState([]);

useEffect(() => {
  loadProducts();
}, []);

const loadProducts = async () => {
  const { data } = await storeService.getProducts();
  setProducts(data || []);
};

const handleCheckout = async () => {
  const { data: profile } = await userService.getCurrentProfile();
  if (!profile) return;
  
  const items = cartItems.map(id => ({
    product_id: id,
    quantity: 1
  }));
  
  const { data: order, error } = await storeService.createOrder(
    profile.profile_id,
    items
  );
  
  if (order) {
    // Proceed to payment
    console.log('Order created:', order.order_id);
  }
};
```

**Testing Checklist**:
- [ ] Products load from database
- [ ] Can add to cart
- [ ] Orders create successfully
- [ ] Inventory updates

---

## 🔄 Data Migration Utilities

### Seed Initial Data

```typescript
// Run once to populate initial data
import { supabase } from './utils/supabase/client';

async function seedInitialData() {
  // Add sample class batches
  const { data: batches } = await supabase
    .from('class_batches')
    .insert([
      {
        level_name: 'Beginner',
        group_name: 'Morning Batch',
        language: 'english',
        start_time: new Date().toISOString(),
        capacity: 50,
        status: 'open'
      }
    ])
    .select();
  
  // Add products
  await supabase.from('products').insert([
    {
      title: 'Bhagavad Gita As It Is',
      description: 'Complete commentary',
      price: 299,
      currency: 'INR',
      stock: 100,
      sku: 'BG-001'
    }
  ]);
  
  console.log('Seed data added');
}
```

### Testing with Mock Users

```typescript
// Create test users for development
async function createTestUsers() {
  const testUsers = [
    { email: 'test1@learngeeta.com', password: 'Test123!', name: 'Test User 1' },
    { email: 'test2@learngeeta.com', password: 'Test123!', name: 'Test User 2' }
  ];
  
  for (const user of testUsers) {
    const { data } = await supabase.auth.signUp({
      email: user.email,
      password: user.password,
      options: { data: { full_name: user.name } }
    });
    
    if (data.user) {
      // Create profile
      await supabase.from('profiles').insert({
        user_id: data.user.id,
        language: 'english'
      });
      
      // Add some initial XP
      await gamificationService.addXP(
        data.user.id,
        250,
        'Welcome bonus'
      );
    }
  }
}
```

## 📊 Progress Tracking

Use this checklist to track your migration:

### Authentication & Users
- [ ] Sign up works
- [ ] Sign in works
- [ ] Session persistence
- [ ] Profile creation
- [ ] Settings management

### Progress & Tracking
- [ ] Meditation sessions save
- [ ] Shloka progress tracks
- [ ] Streaks update
- [ ] XP awards correctly

### Gamification
- [ ] Leaderboard displays
- [ ] Badges award
- [ ] XP transactions log
- [ ] Real-time updates

### Learning
- [ ] Classes load
- [ ] Enrollment works
- [ ] Lessons display
- [ ] Progress tracks

### Community
- [ ] Chat messages save
- [ ] Real-time messaging
- [ ] Notifications work
- [ ] Ask Krish queries

### Commerce
- [ ] Products display
- [ ] Orders create
- [ ] Cart functionality
- [ ] Rewards system

## 🚨 Common Migration Issues

### Issue: "relation does not exist"
**Cause**: Schema not executed
**Fix**: Run `/supabase/schema.sql` in Supabase Dashboard

### Issue: "RLS policy violated"
**Cause**: Missing or incorrect RLS policies
**Fix**: Verify policies in schema, ensure user is authenticated

### Issue: "Cannot read property of undefined"
**Cause**: Data structure mismatch
**Fix**: Check query joins and null values

### Issue: Real-time not updating
**Cause**: Realtime not enabled or wrong channel
**Fix**: Enable Realtime in database settings, check channel name

## ✅ Testing Strategy

### Unit Tests
```typescript
// Test individual functions
describe('Progress Service', () => {
  it('should record meditation progress', async () => {
    const result = await progressService.recordProgress({
      profile_id: 'test-profile-id',
      type: 'meditation',
      duration_minutes: 15
    });
    expect(result.error).toBeNull();
  });
});
```

### Integration Tests
- Test complete user flows (signup → login → activity → logout)
- Verify data persists across sessions
- Check real-time updates work correctly

### Load Testing
- Test with multiple concurrent users
- Verify leaderboard performance
- Check database query speed

## 📈 Optimization Tips

1. **Cache frequently accessed data**:
```typescript
const [cachedProfile, setCachedProfile] = useState(null);

useEffect(() => {
  if (!cachedProfile) {
    loadProfile();
  }
}, []);
```

2. **Use database indexes** (already in schema):
```sql
CREATE INDEX idx_progress_profile_id ON progress(profile_id);
```

3. **Batch operations**:
```typescript
// Instead of multiple inserts
await supabase.from('xp_transactions').insert([
  { profile_id, amount: 50, reason: 'Task 1' },
  { profile_id, amount: 30, reason: 'Task 2' }
]);
```

4. **Optimize queries**:
```typescript
// Select only needed columns
await supabase
  .from('profiles')
  .select('profile_id, user_id')
  .eq('user_id', userId);
```

---

**Ready to migrate? Start with Phase 1 and work your way through! 🚀**
