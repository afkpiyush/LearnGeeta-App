import { useNavigate as useRouterNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

/**
 * Custom hook that provides navigation helpers for the LearnGeeta app
 * Maps old screen names to new route paths
 */
export function useAppNavigation() {
  const navigate = useRouterNavigate();
  const auth = useAuth();

  // Map screen names to routes
  const screenToRoute: Record<string, string> = {
    'home': '/',
    'pre-login': '/pre-login',
    'login': '/', // Login is now a modal, redirect to home
    'registration': '/registration',
    'onboarding': '/onboarding',
    'practice-hub': '/practice-hub',
    'classes': '/classes',
    'library': '/library',
    'ask-krish': '/ask-krish',
    'menu': '/menu',
    'notifications': '/notifications',
    'shloka-reader': '/shloka-reader',
    'meditation-timer': '/meditation-timer',
    'progress-dashboard': '/progress-dashboard',
    'leaderboard': '/leaderboard',
    'calendar': '/calendar',
    'my-account': '/my-account',
    'profile': '/my-account',
    'class-chat': '/class-chat',
    'class-audio-room': '/class-audio-room',
    'store': '/store',
    'news': '/news',
    'badges': '/badges',
    'settings': '/settings',
    'rewards': '/rewards',
    'volunteer': '/volunteer',
    'volunteer-gateway': '/volunteer',
    'volunteer-parichay': '/volunteer/parichay',
    'volunteer-voice-bot': '/volunteer/voice-bot',
    'volunteer-dashboard': '/volunteer/dashboard',
    'volunteer-opportunities': '/volunteer/opportunities',
    'night-meditation': '/night-meditation',
    'night': '/night-meditation',
    'superhome': '/superhome',
    'setup-verification': '/setup-verification',
    'test-auth-setup': '/test-auth-setup',
    'auth-user-check': '/auth-user-check',
    'sync-auth-users': '/sync-auth-users',
  };

  /**
   * Navigate to a screen by name or path
   * Supports both old screen names and new route paths
   */
  const navigateToScreen = (screenOrPath: string) => {
    // If it's a route path (starts with /), use directly
    if (screenOrPath.startsWith('/')) {
      navigate(screenOrPath);
      return;
    }

    // Otherwise, map screen name to route
    const route = screenToRoute[screenOrPath] || '/';
    navigate(route);
  };

  /**
   * Navigate back in history
   */
  const navigateBack = () => {
    navigate(-1);
  };

  /**
   * Navigate to home
   */
  const navigateToHome = () => {
    navigate('/');
  };

  return {
    navigate: navigateToScreen,
    navigateBack,
    navigateToHome,
    auth,
  };
}
