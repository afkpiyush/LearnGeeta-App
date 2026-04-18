import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "./components/layouts/RootLayout";
import { ProtectedRoute } from "./components/layouts/ProtectedRoute";
import { ScreenWrapper } from "./components/layouts/ScreenWrapper";

// Screens
import { HomeScreen } from "./components/screens/HomeScreen";
import { PracticeHubScreen } from "./components/screens/PracticeHubScreen";
import { ClassesScreen } from "./components/screens/ClassesScreen";
import { NightMeditationScreen } from "./components/screens/NightMeditationScreen";
import { LibraryScreen } from "./components/screens/LibraryScreen";
import { AskKrishScreen } from "./components/screens/AskKrishScreen";
import { MenuScreen } from "./components/screens/MenuScreen";
import { NotificationsScreen } from "./components/screens/NotificationsScreen";
import { ShlokaReaderScreen } from "./components/screens/ShlokaReaderScreen";
import { MeditationTimerScreen } from "./components/screens/MeditationTimerScreen";
import { ProgressDashboardScreen } from "./components/screens/ProgressDashboardScreen";
import { LeaderboardScreen } from "./components/screens/LeaderboardScreen";
import { CalendarScreen } from "./components/screens/CalendarScreen";
import { MyAccountScreen } from "./components/screens/MyAccountScreen";
import { ClassChatScreen } from "./components/screens/ClassChatScreen";
import { ClassAudioRoomScreen } from "./components/screens/ClassAudioRoomScreen";
import { StoreScreen } from "./components/screens/StoreScreen";
import { NewsScreen } from "./components/screens/NewsScreen";
import { BadgesScreen } from "./components/screens/BadgesScreen";
import { SettingsScreen } from "./components/screens/SettingsScreen";
import { RewardsScreen } from "./components/screens/RewardsScreen";
import { VolunteerGatewayScreen } from "./components/screens/VolunteerGatewayScreen";
import { VolunteerParichayScreen } from "./components/screens/VolunteerParichayScreen";
import { VolunteerVoiceBotScreen } from "./components/screens/VolunteerVoiceBotScreen";
import { VolunteerDashboardScreen } from "./components/screens/VolunteerDashboardScreen";
import { VolunteerOpportunitiesScreen } from "./components/screens/VolunteerOpportunitiesScreen";
import { SuperHomeScreen } from "./components/screens/SuperHomeScreen";
import { RegistrationScreen } from "./components/screens/RegistrationScreen";
import { OnboardingScreens } from "./components/screens/OnboardingScreens";
import { PreLoginScreen } from "./components/screens/PreLoginScreen";
import { SetupVerificationScreen } from "./components/screens/SetupVerificationScreen";
import { DatabaseStatusScreen } from "./components/screens/DatabaseStatusScreen";
import { TestAuthSetupScreen } from "./components/screens/TestAuthSetupScreen";
import { PasswordSetupGuideScreen } from "./components/screens/PasswordSetupGuideScreen";
import { SyncAuthUsersScreen } from "./components/screens/SyncAuthUsersScreen";
import { NotFoundScreen } from "./components/screens/NotFoundScreen";
import { DatabaseSchemaScreen } from "./components/screens/DatabaseSchemaScreen";
import { AdminPanelScreen } from "./components/screens/AdminPanelScreen";
import { ClassDetailsScreen } from "./components/screens/ClassDetailsScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      // Main App Routes - Default landing is Home
      { 
        index: true, 
        element: <ScreenWrapper><HomeScreen /></ScreenWrapper>
      },
      
      // Core Features
      { 
        path: "practice-hub", 
        element: <ScreenWrapper><PracticeHubScreen /></ScreenWrapper>
      },
      { 
        path: "classes", 
        element: <ScreenWrapper><ClassesScreen /></ScreenWrapper>
      },
      { 
        path: "night-meditation", 
        element: <ScreenWrapper><NightMeditationScreen /></ScreenWrapper>
      },
      { 
        path: "library", 
        element: <ScreenWrapper><LibraryScreen /></ScreenWrapper>
      },
      { 
        path: "ask-krish", 
        element: <ScreenWrapper><AskKrishScreen /></ScreenWrapper>
      },
      { 
        path: "menu", 
        element: <ScreenWrapper><MenuScreen /></ScreenWrapper>
      },
      
      // Practice Hub Sub-Features
      { 
        path: "shloka-reader", 
        element: <ScreenWrapper><ShlokaReaderScreen /></ScreenWrapper>
      },
      { 
        path: "meditation-timer", 
        element: <ScreenWrapper><MeditationTimerScreen /></ScreenWrapper>
      },
      
      // Protected Routes - Require Login
      { 
        path: "progress-dashboard", 
        element: (
          <ProtectedRoute feature="progress">
            <ScreenWrapper><ProgressDashboardScreen /></ScreenWrapper>
          </ProtectedRoute>
        )
      },
      { 
        path: "leaderboard", 
        element: (
          <ProtectedRoute feature="leaderboard">
            <ScreenWrapper><LeaderboardScreen /></ScreenWrapper>
          </ProtectedRoute>
        )
      },
      { 
        path: "my-account", 
        element: (
          <ProtectedRoute feature="profile">
            <ScreenWrapper><MyAccountScreen /></ScreenWrapper>
          </ProtectedRoute>
        )
      },
      { 
        path: "badges", 
        element: (
          <ProtectedRoute feature="badges">
            <ScreenWrapper><BadgesScreen /></ScreenWrapper>
          </ProtectedRoute>
        )
      },
      { 
        path: "rewards", 
        element: (
          <ProtectedRoute feature="rewards">
            <ScreenWrapper><RewardsScreen /></ScreenWrapper>
          </ProtectedRoute>
        )
      },
      
      // Community & Social
      { 
        path: "calendar", 
        element: <ScreenWrapper><CalendarScreen /></ScreenWrapper>
      },
      { 
        path: "class-chat", 
        element: <ScreenWrapper><ClassChatScreen /></ScreenWrapper>
      },
      { 
        path: "class-audio-room", 
        element: <ScreenWrapper><ClassAudioRoomScreen /></ScreenWrapper>
      },
      { 
        path: "class-details", 
        element: <ScreenWrapper><ClassDetailsScreen /></ScreenWrapper>
      },
      { 
        path: "store", 
        element: <ScreenWrapper><StoreScreen /></ScreenWrapper>
      },
      { 
        path: "news", 
        element: <ScreenWrapper><NewsScreen /></ScreenWrapper>
      },
      
      // Volunteer Management System
      { 
        path: "volunteer", 
        element: <ScreenWrapper><VolunteerGatewayScreen /></ScreenWrapper>
      },
      { 
        path: "volunteer/parichay", 
        element: <ScreenWrapper><VolunteerParichayScreen /></ScreenWrapper>
      },
      { 
        path: "volunteer/voice-bot", 
        element: <ScreenWrapper><VolunteerVoiceBotScreen /></ScreenWrapper>
      },
      { 
        path: "volunteer/dashboard", 
        element: <ScreenWrapper><VolunteerDashboardScreen /></ScreenWrapper>
      },
      { 
        path: "volunteer/opportunities", 
        element: <ScreenWrapper><VolunteerOpportunitiesScreen /></ScreenWrapper>
      },
      
      // SuperApp Features
      { 
        path: "superhome", 
        element: <ScreenWrapper><SuperHomeScreen /></ScreenWrapper>
      },
      
      // Settings & Utilities
      { 
        path: "settings", 
        element: <ScreenWrapper><SettingsScreen /></ScreenWrapper>
      },
      { 
        path: "notifications", 
        element: <ScreenWrapper><NotificationsScreen /></ScreenWrapper>
      },
      
      // Auth & Onboarding
      { 
        path: "pre-login", 
        element: <ScreenWrapper><PreLoginScreen /></ScreenWrapper>
      },
      { 
        path: "registration", 
        element: <ScreenWrapper><RegistrationScreen /></ScreenWrapper>
      },
      { 
        path: "onboarding", 
        element: <ScreenWrapper><OnboardingScreens /></ScreenWrapper>
      },
      
      // Setup & Admin Routes
      { 
        path: "setup-verification", 
        element: <ScreenWrapper><DatabaseStatusScreen /></ScreenWrapper>
      },
      { 
        path: "test-auth-setup", 
        element: <ScreenWrapper><TestAuthSetupScreen /></ScreenWrapper>
      },
      { 
        path: "auth-user-check", 
        element: <ScreenWrapper><PasswordSetupGuideScreen /></ScreenWrapper>
      },
      { 
        path: "sync-auth-users", 
        element: <ScreenWrapper><SyncAuthUsersScreen /></ScreenWrapper>
      },
      { 
        path: "database-schema", 
        element: <ScreenWrapper><DatabaseSchemaScreen /></ScreenWrapper>
      },
      { 
        path: "admin", 
        element: <ScreenWrapper><AdminPanelScreen /></ScreenWrapper>
      },
      
      // 404 Not Found
      { 
        path: "*", 
        element: <NotFoundScreen /> 
      },
    ],
  },
]);