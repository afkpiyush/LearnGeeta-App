import { Outlet, useLocation } from "react-router";
import { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "../../contexts/AuthContext";
import { getCurrentSession, getUserStats } from "../../utils/auth";
import { LoginModal } from "../LoginModal";
import { ProfileSwitcher } from "../dev/ProfileSwitcher";
import { Toaster } from "../ui/sonner";
import { toast } from "sonner@2.0.3";

function RootLayoutContent() {
  const location = useLocation();
  const auth = useAuth();

  // Check for existing session on mount
  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const { session: existingSession, profile } = await getCurrentSession();
      
      if (existingSession && profile) {
        console.log('[RootLayout] 🔐 Found existing session - auto-login');
        auth.setUser(existingSession.user);
        auth.setSession(existingSession);
        auth.setUserProfile(profile);
        auth.setIsGuestMode(false);
        
        // Get user stats
        if (profile.profile_id) {
          const stats = await getUserStats(profile.profile_id);
          auth.setUserStats(stats);
        }
        
        toast.success(`Welcome back, ${profile.full_name || 'Learner'}! 🙏`);
      } else {
        console.log('[RootLayout] 👤 No session found - starting as guest');
      }
    } catch (error) {
      console.log('[RootLayout] ⚠️ Session check failed - continuing as guest');
    }
  };

  const handleLoginSuccess = async (authUser?: any, authSession?: any, profile?: any) => {
    if (authUser && authSession && profile) {
      await auth.handleLogin(authUser, authSession, profile);
      
      toast.success(`Welcome, ${profile.full_name || 'Learner'}! 🎉`, {
        description: 'You now have access to all premium features'
      });
      
      console.log('[RootLayout] ✅ Login successful - unlocked features');
    }
  };

  const handleContinueAsGuest = () => {
    console.log('[RootLayout] 👤 User dismissed login - staying as guest');
    auth.setShowLoginModal(false);
  };

  // Hide ProfileSwitcher on certain screens
  const hideProfileSwitcher = [
    '/setup-verification',
    '/test-auth-setup',
    '/auth-user-check',
    '/sync-auth-users',
    '/pre-login'
  ].includes(location.pathname);

  return (
    <div className="mobile-container overflow-hidden">
      <Outlet />
      
      {/* Feature Unlock Login Modal */}
      <LoginModal
        isOpen={auth.showLoginModal}
        onClose={() => auth.setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
        onContinueAsGuest={handleContinueAsGuest}
      />
      
      <Toaster />
      
      {/* Dev Tool: Profile Switcher for testing different user states */}
      {!hideProfileSwitcher && <ProfileSwitcher />}
    </div>
  );
}

export function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutContent />
    </AuthProvider>
  );
}
