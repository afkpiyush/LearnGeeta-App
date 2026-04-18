# React Router Quick Reference

## 🚀 Navigation Methods

### Method 1: Using Link Components (Recommended for buttons/links)
```tsx
import { Link } from 'react-router';

<Link to="/practice-hub" className="...">
  Go to Practice Hub
</Link>
```

### Method 2: Using useNavigate Hook (Programmatic)
```tsx
import { useNavigate } from 'react-router';

function MyComponent() {
  const navigate = useNavigate();
  
  return (
    <button onClick={() => navigate('/practice-hub')}>
      Go to Practice Hub
    </button>
  );
}
```

### Method 3: Using onNavigate Callback (Legacy Compatible)
```tsx
// Props are injected by ScreenWrapper
function MyScreen({ onNavigate }) {
  return (
    <button onClick={() => onNavigate('practice-hub')}>
      Go to Practice Hub
    </button>
  );
}
```

### Method 4: Using Custom Hook
```tsx
import { useAppNavigation } from '../hooks/useAppNavigation';

function MyComponent() {
  const { navigate, navigateBack, navigateToHome } = useAppNavigation();
  
  // Navigate by screen name or path
  navigate('practice-hub'); // screen name
  navigate('/practice-hub'); // path
  
  // Go back
  navigateBack();
  
  // Go home
  navigateToHome();
}
```

## 🔐 Auth State Access

### Method 1: Using useAuth Hook
```tsx
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { 
    userProfile,      // Current user profile
    isGuestMode,      // true if not logged in
    requestLogin,     // () => void - Show login modal
    handleLogout,     // () => Promise<void> - Logout
    showLoginModal,   // boolean - Login modal state
    setShowLoginModal // (show: boolean) => void
  } = useAuth();
  
  if (isGuestMode) {
    return <button onClick={() => requestLogin('feature')}>Sign In</button>;
  }
  
  return <div>Welcome, {userProfile?.full_name}!</div>;
}
```

### Method 2: Using Injected Props
```tsx
// Props are automatically injected by ScreenWrapper
function MyScreen({ 
  userProfile, 
  isGuestMode, 
  onRequestLogin,
  onLogin,
  onLogout 
}) {
  if (isGuestMode) {
    return <button onClick={onRequestLogin}>Sign In</button>;
  }
  
  return <div>Welcome, {userProfile?.full_name}!</div>;
}
```

## 🛣️ Route Paths

### Main Routes
```
/                       → HomeScreen
/practice-hub          → PracticeHubScreen
/classes               → ClassesScreen
/library               → LibraryScreen
/ask-krish             → AskKrishScreen
/menu                  → MenuScreen
```

### Protected Routes (Require Login)
```
/progress-dashboard    → ProgressDashboardScreen
/leaderboard          → LeaderboardScreen
/my-account           → MyAccountScreen
/badges               → BadgesScreen
/rewards              → RewardsScreen
```

### Volunteer Routes
```
/volunteer                  → VolunteerGatewayScreen
/volunteer/parichay        → VolunteerParichayScreen
/volunteer/voice-bot       → VolunteerVoiceBotScreen
/volunteer/dashboard       → VolunteerDashboardScreen
/volunteer/opportunities   → VolunteerOpportunitiesScreen
```

### Other Routes
```
/shloka-reader        → ShlokaReaderScreen
/meditation-timer     → MeditationTimerScreen
/calendar             → CalendarScreen
/notifications        → NotificationsScreen
/settings             → SettingsScreen
/superhome            → SuperHomeScreen
/store                → StoreScreen
/news                 → NewsScreen
```

## 🎯 Common Patterns

### Navigate and Pass State
```tsx
const navigate = useNavigate();

// With state
navigate('/class-chat', { state: { classId: 123 } });

// Read state in target component
const location = useLocation();
const classId = location.state?.classId;
```

### Navigate with Replace (No History)
```tsx
navigate('/home', { replace: true });
```

### Navigate Back
```tsx
const navigate = useNavigate();
navigate(-1); // Go back one page
navigate(-2); // Go back two pages
```

### Check Current Route
```tsx
import { useLocation } from 'react-router';

const location = useLocation();
const isActive = location.pathname === '/practice-hub';
```

### Protected Content
```tsx
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { isGuestMode, requestLogin } = useAuth();
  
  const handleFeatureClick = () => {
    if (isGuestMode) {
      requestLogin('feature-name');
      return;
    }
    
    // Feature logic here
  };
  
  return <button onClick={handleFeatureClick}>Use Feature</button>;
}
```

## 📦 Adding New Routes

### 1. Create Screen Component
```tsx
// /components/screens/NewScreen.tsx
export function NewScreen({ onNavigate, onBack }) {
  return (
    <MobileLayout title="New Screen" showBack onBack={onBack}>
      <div>Your content here</div>
    </MobileLayout>
  );
}
```

### 2. Add to routes.tsx
```tsx
import { NewScreen } from "./components/screens/NewScreen";

// In children array:
{ 
  path: "new-screen", 
  element: <ScreenWrapper><NewScreen /></ScreenWrapper>
}

// For protected route:
{ 
  path: "new-protected-screen", 
  element: (
    <ProtectedRoute feature="new-feature">
      <ScreenWrapper><NewScreen /></ScreenWrapper>
    </ProtectedRoute>
  )
}
```

### 3. Link to It
```tsx
<Link to="/new-screen">Go to New Screen</Link>
```

## 🔍 Debugging

### Check Current Route
```tsx
const location = useLocation();
console.log('Current route:', location.pathname);
```

### Log Navigation
```tsx
const navigate = useNavigate();
const handleClick = () => {
  console.log('Navigating to /practice-hub');
  navigate('/practice-hub');
};
```

### Check Auth State
```tsx
const auth = useAuth();
console.log('Auth state:', {
  isGuest: auth.isGuestMode,
  user: auth.userProfile?.full_name,
  hasSession: !!auth.session
});
```

## 💡 Tips

1. **Use Link for static navigation** (buttons, menu items)
2. **Use useNavigate for conditional navigation** (after form submit, etc.)
3. **Use onNavigate callback in screens** for backward compatibility
4. **Always wrap new routes with ScreenWrapper** for prop injection
5. **Use ProtectedRoute for login-required screens**
6. **Test with browser back/forward buttons**
7. **Bookmark URLs to test deep linking**

## 📚 Key Files

- `/routes.tsx` - Route configuration
- `/contexts/AuthContext.tsx` - Auth state
- `/hooks/useAppNavigation.ts` - Navigation helper
- `/components/layouts/RootLayout.tsx` - Root layout
- `/components/layouts/ScreenWrapper.tsx` - Prop injection
- `/components/layouts/ProtectedRoute.tsx` - Protected routes

---

**Questions?** Check `/ROUTING_ENABLED_GUIDE.md` for full documentation!
