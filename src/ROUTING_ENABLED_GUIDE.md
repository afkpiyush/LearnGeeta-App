# React Router Integration Guide

## ✅ Successfully Enabled!

The LearnGeeta app now uses **React Router's Data Mode** for proper URL-based navigation across all 50+ screens.

## 🗺️ Route Structure

### Core App Routes
| Route | Screen | Auth Required |
|-------|--------|---------------|
| `/` | HomeScreen | No (Guest Mode) |
| `/practice-hub` | PracticeHubScreen | No |
| `/classes` | ClassesScreen | No |
| `/library` | LibraryScreen | No |
| `/ask-krish` | AskKrishScreen | No |
| `/menu` | MenuScreen (More) | No |

### Practice Features
| Route | Screen | Auth Required |
|-------|--------|---------------|
| `/shloka-reader` | ShlokaReaderScreen | No |
| `/meditation-timer` | MeditationTimerScreen | No |

### Protected Routes (Login Required)
| Route | Screen | Feature |
|-------|--------|---------|
| `/progress-dashboard` | ProgressDashboardScreen | Progress Tracking |
| `/leaderboard` | LeaderboardScreen | Leaderboard |
| `/my-account` | MyAccountScreen | User Profile |
| `/badges` | BadgesScreen | Badges & Achievements |
| `/rewards` | RewardsScreen | Rewards System |

### Community & Social
| Route | Screen | Auth Required |
|-------|--------|---------------|
| `/calendar` | CalendarScreen | No |
| `/class-chat` | ClassChatScreen | No |
| `/class-audio-room` | ClassAudioRoomScreen | No |
| `/store` | StoreScreen | No |
| `/news` | NewsScreen | No |
| `/notifications` | NotificationsScreen | No |

### Volunteer Management System
| Route | Screen | Description |
|-------|--------|-------------|
| `/volunteer` | VolunteerGatewayScreen | Gateway Hub |
| `/volunteer/parichay` | VolunteerParichayScreen | Parichay Satra |
| `/volunteer/voice-bot` | VolunteerVoiceBotScreen | AI Voice Bot |
| `/volunteer/dashboard` | VolunteerDashboardScreen | Volunteer Dashboard |
| `/volunteer/opportunities` | VolunteerOpportunitiesScreen | Opportunities List |

### SuperApp Features
| Route | Screen | Description |
|-------|--------|-------------|
| `/superhome` | SuperHomeScreen | Personalized Dashboard |

### Settings & Utilities
| Route | Screen | Description |
|-------|--------|-------------|
| `/settings` | SettingsScreen | App Settings |

### Auth & Onboarding
| Route | Screen | Description |
|-------|--------|-------------|
| `/pre-login` | PreLoginScreen | Pre-login Landing |
| `/registration` | RegistrationScreen | New User Registration |
| `/onboarding` | OnboardingScreens | Onboarding Flow |

### Setup & Admin Routes
| Route | Screen | Description |
|-------|--------|-------------|
| `/setup-verification` | DatabaseStatusScreen | Database Setup |
| `/test-auth-setup` | TestAuthSetupScreen | Auth Testing |
| `/auth-user-check` | PasswordSetupGuideScreen | Password Setup |
| `/sync-auth-users` | SyncAuthUsersScreen | User Sync |

### Special Routes
| Route | Screen | Description |
|-------|--------|-------------|
| `*` (404) | NotFoundScreen | Page Not Found |

## 🏗️ Architecture

### Key Components

#### 1. **RootLayout** (`/components/layouts/RootLayout.tsx`)
- Top-level layout wrapper
- Provides AuthProvider context
- Handles session checking on mount
- Manages LoginModal globally
- Includes Toaster and ProfileSwitcher

#### 2. **AuthProvider** (`/contexts/AuthContext.tsx`)
- Global authentication state management
- Provides user, session, profile, stats
- Handles login, logout, and feature unlock requests
- Available via `useAuth()` hook

#### 3. **ScreenWrapper** (`/components/layouts/ScreenWrapper.tsx`)
- Injects router-aware props into screen components
- Provides backward compatibility with callback-based navigation
- Automatically derives `activeTab` from current route
- Injects `onNavigate`, `userProfile`, `isGuestMode`, etc.

#### 4. **ProtectedRoute** (`/components/layouts/ProtectedRoute.tsx`)
- Wrapper for routes requiring authentication
- Automatically triggers login modal for guest users
- Redirects to home if not authenticated
- Shows appropriate feature-specific messages

#### 5. **BottomNav** (`/components/BottomNav.tsx`)
- Updated to use React Router's `Link` components
- Automatically highlights active tab based on `useLocation()`
- No longer requires `activeTab` or `onTabChange` props

#### 6. **TopBar** (`/components/TopBar.tsx`)
- Updated to use `useNavigate()` for navigation
- Fallback navigation if callbacks not provided
- Handles back button, notifications, profile clicks

## 🎯 How to Use

### Navigate Between Screens

#### In Screen Components (using injected props):
```tsx
// Old callback-based navigation still works!
<Button onClick={() => onNavigate('practice-hub')}>
  Go to Practice Hub
</Button>

// Screen names are automatically mapped to routes
onNavigate('volunteer-parichay') // → /volunteer/parichay
```

#### Using React Router Hooks (recommended for new code):
```tsx
import { useNavigate } from 'react-router';

function MyComponent() {
  const navigate = useNavigate();
  
  return (
    <Button onClick={() => navigate('/practice-hub')}>
      Go to Practice Hub
    </Button>
  );
}
```

#### Using Link Components:
```tsx
import { Link } from 'react-router';

<Link to="/practice-hub" className="...">
  Practice Hub
</Link>
```

### Access Auth State

#### In Screen Components (using injected props):
```tsx
// Props are automatically injected by ScreenWrapper
function HomeScreen({ userProfile, isGuestMode, onRequestLogin }) {
  if (isGuestMode) {
    return <Button onClick={onRequestLogin}>Sign In</Button>;
  }
  
  return <div>Welcome, {userProfile.full_name}!</div>;
}
```

#### Using the Auth Hook:
```tsx
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { userProfile, isGuestMode, requestLogin, handleLogout } = useAuth();
  
  if (isGuestMode) {
    return <Button onClick={() => requestLogin('feature-name')}>Sign In</Button>;
  }
  
  return (
    <div>
      <p>Welcome, {userProfile?.full_name}!</p>
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}
```

### Create Protected Routes

```tsx
// In routes.tsx
{ 
  path: "new-feature", 
  element: (
    <ProtectedRoute feature="feature-name">
      <ScreenWrapper><NewFeatureScreen /></ScreenWrapper>
    </ProtectedRoute>
  )
}
```

### Use Custom Navigation Hook

```tsx
import { useAppNavigation } from '../hooks/useAppNavigation';

function MyComponent() {
  const { navigate, navigateBack, navigateToHome, auth } = useAppNavigation();
  
  // Navigate by screen name (old style)
  navigate('practice-hub');
  
  // Navigate by route path
  navigate('/practice-hub');
  
  // Go back
  navigateBack();
  
  // Go home
  navigateToHome();
}
```

## 🔐 Authentication Flow

1. **Guest Mode** (Default)
   - App starts in guest mode
   - All public screens accessible
   - Protected features show lock badges

2. **Feature Unlock**
   - User clicks locked feature
   - ProtectedRoute triggers login modal
   - User can login or continue as guest
   - On login success, feature unlocks automatically

3. **Session Persistence**
   - RootLayout checks for existing session on mount
   - Auto-login if valid session found
   - Silent fallback to guest mode if no session

## 📝 Adding New Routes

### 1. Create the Screen Component
```tsx
// /components/screens/NewScreen.tsx
export function NewScreen({ onNavigate, userProfile, onBack }) {
  return (
    <MobileLayout title="New Screen" showBack onBack={onBack}>
      <div>Content here</div>
    </MobileLayout>
  );
}
```

### 2. Add Route to routes.tsx
```tsx
import { NewScreen } from "./components/screens/NewScreen";

// In the children array:
{ 
  path: "new-screen", 
  element: <ScreenWrapper><NewScreen /></ScreenWrapper>
}
```

### 3. Add Screen Name Mapping (optional)
```tsx
// In /hooks/useAppNavigation.ts
const screenToRoute: Record<string, string> = {
  // ... existing mappings
  'new-screen': '/new-screen',
};
```

### 4. Link to It
```tsx
// Using Link
<Link to="/new-screen">Go to New Screen</Link>

// Using onNavigate callback
<Button onClick={() => onNavigate('new-screen')}>Open</Button>

// Using hook
const { navigate } = useAppNavigation();
<Button onClick={() => navigate('/new-screen')}>Open</Button>
```

## 🎨 Bottom Navigation

The BottomNav automatically highlights the active tab based on the current route:

| Tab | Route(s) Highlighted |
|-----|----------------------|
| Home | `/` |
| Classes | `/classes` |
| Library | `/library` |
| Ask Krish | `/ask-krish` |
| More | `/menu` |

No need to manage `activeTab` state anymore!

## 🚀 Benefits

### ✅ Browser Integration
- Back/forward buttons work properly
- Browser history maintained
- Bookmarkable URLs

### ✅ Better UX
- Shareable direct links to screens
- Deep linking support
- Proper URL bar updates

### ✅ Developer Experience
- Cleaner state management
- No more manual screen state tracking
- Standard React Router patterns

### ✅ Backward Compatible
- Existing screen components work without changes
- Callback-based navigation still supported
- Gradual migration possible

## 🔧 Technical Details

### Route Configuration
- Uses `createBrowserRouter` (React Router v7 Data Mode)
- Nested routes under RootLayout
- ScreenWrapper provides prop injection for compatibility

### State Management
- Authentication state in AuthContext
- Available globally via useAuth hook
- Persists across route changes

### Navigation Methods
1. **Link components** - Declarative navigation
2. **useNavigate hook** - Programmatic navigation
3. **onNavigate callback** - Legacy compatibility
4. **useAppNavigation hook** - Custom wrapper with screen name mapping

## 📚 Related Files

- `/App.tsx` - RouterProvider entry point
- `/routes.tsx` - Route configuration
- `/contexts/AuthContext.tsx` - Auth state management
- `/hooks/useAppNavigation.ts` - Navigation helper hook
- `/components/layouts/RootLayout.tsx` - Root layout wrapper
- `/components/layouts/ScreenWrapper.tsx` - Screen prop injection
- `/components/layouts/ProtectedRoute.tsx` - Protected route wrapper
- `/components/BottomNav.tsx` - Bottom navigation with routing
- `/components/TopBar.tsx` - Top bar with navigation handlers
- `/components/screens/NotFoundScreen.tsx` - 404 error page

## 🎯 Next Steps

Your routing is now fully enabled! Here are some suggestions:

- **Test Navigation**: Try clicking around and using browser back/forward buttons
- **Bookmark URLs**: Test bookmarking specific screens and returning to them
- **Deep Linking**: Share URLs with specific routes
- **Add More Routes**: Follow the "Adding New Routes" guide above
- **Customize 404 Page**: Update `/components/screens/NotFoundScreen.tsx`
- **Analytics**: Add route change tracking for analytics

---

**Need help?** All existing screen components continue to work without modifications thanks to the ScreenWrapper compatibility layer!
