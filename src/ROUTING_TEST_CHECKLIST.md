# Quick Routing Test Checklist

## ✅ Test Navigation

### Bottom Navigation Bar
- [ ] Click **Home** tab → Should navigate to `/` and highlight Home
- [ ] Click **Classes** tab → Should navigate to `/classes` and highlight Classes  
- [ ] Click **Library** tab → Should navigate to `/library` and highlight Library
- [ ] Click **Ask Krish** tab → Should navigate to `/ask-krish` and highlight Ask Krish
- [ ] Click **More** tab → Should navigate to `/menu` and highlight More

### Browser Navigation
- [ ] Click browser **Back button** → Should go to previous screen
- [ ] Click browser **Forward button** → Should go to next screen
- [ ] **Refresh page** → Should stay on same route with state preserved

### URL Bar
- [ ] Check URL updates when navigating → Should show `/screen-name`
- [ ] Copy URL and **paste in new tab** → Should open same screen
- [ ] Type `/volunteer/parichay` in address bar → Should navigate there

### Top Bar Navigation
- [ ] Click **Logo** → Should go to home (`/`)
- [ ] Click **Notifications bell** → Should navigate to `/notifications`
- [ ] Click **Profile avatar** → Should navigate to `/my-account` (or show login if guest)
- [ ] Click **Back arrow** (on subscreen) → Should go back in history

### Protected Routes (Guest Mode)
- [ ] Go to `/progress-dashboard` → Should show login modal and redirect
- [ ] Go to `/leaderboard` → Should show login modal and redirect
- [ ] Go to `/my-account` → Should show login modal and redirect
- [ ] Go to `/badges` → Should show login modal and redirect
- [ ] Go to `/rewards` → Should show login modal and redirect

### Screen-to-Screen Navigation
From HomeScreen:
- [ ] Click **"Shloka Reader"** card → Navigate to `/shloka-reader`
- [ ] Click **"Meditation Timer"** card → Navigate to `/meditation-timer`
- [ ] Click **"View All"** on calendar → Navigate to `/calendar`

From MenuScreen (More):
- [ ] Click **"Volunteer Gateway"** → Navigate to `/volunteer`
- [ ] Click **"SuperHome"** → Navigate to `/superhome`
- [ ] Click **"Settings"** → Navigate to `/settings`

### Volunteer Module Navigation
- [ ] Go to `/volunteer` → Should show Gateway screen
- [ ] Click **"Parichay Satra"** → Navigate to `/volunteer/parichay`
- [ ] Click **"AI Voice Bot"** → Navigate to `/volunteer/voice-bot`
- [ ] Go to `/volunteer/dashboard` → Should show dashboard
- [ ] Go to `/volunteer/opportunities` → Should show opportunities

### 404 Error Page
- [ ] Type `/invalid-route` in address bar → Should show NotFoundScreen
- [ ] Click **"Go to Home"** button → Navigate to `/`
- [ ] Click **"Go Back"** button → Go back in history

### Deep Linking
- [ ] Bookmark `/volunteer/parichay` → Reopen bookmark → Should go directly there
- [ ] Share `/superhome` URL → Open in new window → Should work
- [ ] Open `/classes` in new tab → Should load Classes screen

## 🎯 What Should Work

### ✅ All existing functionality preserved
- Guest mode and feature unlock system
- Login modal for protected features  
- Profile switcher for testing
- Translation system
- Supabase integration
- All 50+ screens accessible

### ✅ New routing features
- Browser back/forward buttons
- URL bar shows current route
- Bookmarkable URLs
- Shareable links
- Deep linking support
- 404 error page

## 🐛 Common Issues

### Issue: "Cannot read properties of undefined"
**Fix**: Make sure ScreenWrapper is wrapping the screen component in routes.tsx

### Issue: BottomNav not highlighting correctly
**Fix**: Check that route paths match the tab detection logic in ScreenWrapper

### Issue: Protected route not showing login modal
**Fix**: Verify ProtectedRoute wrapper is around the screen in routes.tsx

### Issue: onNavigate callback not working
**Fix**: Ensure screen name is mapped in useAppNavigation hook

### Issue: TopBar back button not working
**Fix**: TopBar now has fallback navigation, but custom onBack still works

## 🎉 Success Indicators

- ✅ URL bar updates when navigating
- ✅ Back button returns to previous screen
- ✅ Refresh keeps you on same page
- ✅ Bookmarks work correctly
- ✅ Protected routes trigger login modal
- ✅ Bottom nav highlights active tab
- ✅ All existing features still work
- ✅ No console errors

---

**Everything working?** Your routing is fully enabled! 🚀
