import { ReactNode, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import { toast } from "sonner@2.0.3";

interface ProtectedRouteProps {
  children: ReactNode;
  feature?: string;
}

const featureMessages: Record<string, string> = {
  progress: 'Sign in to track your progress and earn rewards! 🏆',
  leaderboard: 'Sign in to compete on the leaderboard! 🏅',
  profile: 'Sign in to view your profile! 👤',
  badges: 'Sign in to collect badges and achievements! 🏆',
  rewards: 'Sign in to earn and redeem rewards! 🎁',
};

export function ProtectedRoute({ children, feature = 'feature' }: ProtectedRouteProps) {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // If user is not logged in (guest mode) and no profile
    if (auth.isGuestMode && !auth.userProfile) {
      // Show appropriate message
      const message = featureMessages[feature] || 'Sign in to access this feature! 🔒';
      toast.info(message);
      
      // Request login
      auth.requestLogin(feature);
      
      // Navigate back to home or previous page
      navigate('/', { replace: true });
    }
  }, [auth.isGuestMode, auth.userProfile, feature, navigate, location]);

  // If logged in, render the protected content
  if (!auth.isGuestMode && auth.userProfile) {
    return <>{children}</>;
  }

  // While checking or redirecting, show nothing
  return null;
}
