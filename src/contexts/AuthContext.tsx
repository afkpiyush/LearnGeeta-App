import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { UserProfile } from "../utils/auth";

interface AuthContextType {
  user: any;
  session: any;
  userProfile: UserProfile | null;
  userStats: any;
  isGuestMode: boolean;
  isCheckingSession: boolean;
  showLoginModal: boolean;
  setUser: (user: any) => void;
  setSession: (session: any) => void;
  setUserProfile: (profile: UserProfile | null) => void;
  setUserStats: (stats: any) => void;
  setIsGuestMode: (isGuest: boolean) => void;
  setShowLoginModal: (show: boolean) => void;
  requestLogin: (feature?: string) => void;
  handleLogin: (user: any, session: any, profile: UserProfile) => Promise<void>;
  handleLogout: () => Promise<void>;
  
  // Progress tracking
  xp: number;
  streak: number;
  completedVideos: number[];
  completeVideo: (videoId: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [session, setSession] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [userStats, setUserStats] = useState<any>(null);
  const [isGuestMode, setIsGuestMode] = useState(true);
  const [isCheckingSession, setIsCheckingSession] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  // Progress tracking hooks
  const [xp, setXp] = useState(1250);
  const [streak, setStreak] = useState(12);
  const [completedVideos, setCompletedVideos] = useState<number[]>([]);

  const completeVideo = (videoId: number) => {
    if (!completedVideos.includes(videoId)) {
      setCompletedVideos([...completedVideos, videoId]);
      setXp(xp + 50);
      setStreak(streak + 1);
    }
  };

  const requestLogin = (feature?: string) => {
    console.log('[Auth] 🔒 Feature locked - requesting login', feature);
    setShowLoginModal(true);
  };

  const handleLogin = async (authUser: any, authSession: any, profile: UserProfile) => {
    setUser(authUser);
    setSession(authSession);
    setUserProfile(profile);
    setIsGuestMode(false);
    setShowLoginModal(false);
    
    // Get user stats
    if (profile.profile_id) {
      const { getUserStats } = await import("../utils/auth");
      const stats = await getUserStats(profile.profile_id);
      setUserStats(stats);
    }
  };

  const handleLogout = async () => {
    const { logout } = await import("../utils/auth");
    await logout();
    setUser(null);
    setSession(null);
    setUserProfile(null);
    setUserStats(null);
    setIsGuestMode(true);
  };

  const value = {
    user,
    session,
    userProfile,
    userStats,
    isGuestMode,
    isCheckingSession,
    showLoginModal,
    setUser,
    setSession,
    setUserProfile,
    setUserStats,
    setIsGuestMode,
    setShowLoginModal,
    requestLogin,
    handleLogin,
    handleLogout,
    xp,
    streak,
    completedVideos,
    completeVideo,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
