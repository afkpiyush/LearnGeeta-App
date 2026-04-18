import { ReactElement, cloneElement } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useAppNavigation } from "../../hooks/useAppNavigation";
import { useLocation } from "react-router";

interface ScreenWrapperProps {
  children: ReactElement;
}

/**
 * Wrapper component that injects router-aware props into screen components
 * This allows screens to work with both old callback-based navigation and new React Router
 */
export function ScreenWrapper({ children }: ScreenWrapperProps) {
  const auth = useAuth();
  const { navigate } = useAppNavigation();
  const location = useLocation();

  // Derive activeTab from current route
  const getActiveTabFromPath = (pathname: string): string => {
    if (pathname === '/') return 'home';
    if (pathname.startsWith('/classes')) return 'classes';
    if (pathname.startsWith('/night-meditation')) return 'night';
    if (pathname.startsWith('/library')) return 'library';
    if (pathname.startsWith('/ask-krish')) return 'ask-krish';
    if (pathname.startsWith('/menu')) return 'more';
    return 'home';
  };

  const activeTab = getActiveTabFromPath(location.pathname);

  // No-op for onTabChange since navigation is handled by router
  const handleTabChange = (tab: string) => {
    // Router handles this automatically through Link clicks
    console.log('[ScreenWrapper] Tab change to:', tab);
  };

  // Inject router-aware props into the screen component
  const injectedProps = {
    activeTab,
    onTabChange: handleTabChange,
    onNavigate: navigate,
    userProfile: auth.userProfile,
    userStats: auth.userStats,
    isGuestMode: auth.isGuestMode,
    onLogin: auth.handleLogin,
    onRequestLogin: auth.requestLogin,
    onLogout: auth.handleLogout,
  };

  return cloneElement(children, injectedProps);
}
