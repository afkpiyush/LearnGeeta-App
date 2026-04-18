/**
 * Language Selection Integration Example
 * 
 * This file shows how to integrate the language selection feature
 * into your App.tsx. Copy the relevant parts into your actual App.tsx.
 */

import { useState, useEffect } from "react";
import { initTranslateWithCustomStyling, getCurrentLanguage } from "./utils/googleTranslate";
import { Toaster } from "./components/ui/sonner";

export default function AppWithLanguageExample() {
  // Add language state
  const [appLanguage, setAppLanguage] = useState('en');
  
  // Your existing app state
  const [currentScreen, setCurrentScreen] = useState<Screen>('pre-login');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  // ... other state

  // Initialize Google Translate on app load
  useEffect(() => {
    console.log('[App] 🌍 Initializing Google Translate');
    
    // Get saved language preference
    const savedLanguage = getCurrentLanguage();
    console.log('[App] 📝 Saved language:', savedLanguage);
    
    // Set app language state
    setAppLanguage(savedLanguage);
    
    // Initialize Google Translate with custom styling
    initTranslateWithCustomStyling(savedLanguage);
  }, []);

  // Optional: Sync language with user profile from database
  useEffect(() => {
    if (userProfile?.preferred_language) {
      const profileLanguage = userProfile.preferred_language;
      
      // Only change if different from current
      if (profileLanguage !== appLanguage) {
        console.log('[App] 👤 Loading user language preference:', profileLanguage);
        setAppLanguage(profileLanguage);
        // Note: Don't call changeLanguage here to avoid reload loop
        // Just set the state for UI display
      }
    }
  }, [userProfile, appLanguage]);

  // Handle language change from settings
  const handleLanguageChange = (languageCode: string) => {
    console.log('[App] 🔄 Language changed to:', languageCode);
    setAppLanguage(languageCode);
    
    // Optional: Save to user profile in database
    if (userProfile) {
      updateUserLanguagePreference(userProfile.profile_id, languageCode);
    }
    
    // Note: changeLanguage() in the utility will handle the actual translation
  };

  // Optional: Save language preference to database
  const updateUserLanguagePreference = async (profileId: string, languageCode: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ preferred_language: languageCode })
        .eq('profile_id', profileId);
      
      if (error) {
        console.error('[App] ❌ Failed to save language preference:', error);
      } else {
        console.log('[App] ✅ Language preference saved');
      }
    } catch (error) {
      console.error('[App] ❌ Error saving language:', error);
    }
  };

  return (
    <div className="mobile-container overflow-hidden">
      {/* Add hidden Google Translate element container */}
      <div id="google_translate_element" style={{ display: 'none' }}></div>
      
      {/* Your existing app screens */}
      {renderScreen()}
      
      {/* Toaster for notifications */}
      <Toaster />
      
      {/* Dev tools */}
      <ProfileSwitcher />
    </div>
  );
}

/**
 * Alternative: Simpler integration without database sync
 */
export function SimpleLanguageIntegration() {
  const [appLanguage, setAppLanguage] = useState('en');

  useEffect(() => {
    // Get and apply saved language
    const lang = getCurrentLanguage();
    setAppLanguage(lang);
    
    // Initialize translation (hide this element)
    if (!document.getElementById('google_translate_element')) {
      const div = document.createElement('div');
      div.id = 'google_translate_element';
      div.style.display = 'none';
      document.body.appendChild(div);
    }
    
    initTranslateWithCustomStyling(lang);
  }, []);

  return (
    <div className="mobile-container">
      {/* Your app content */}
    </div>
  );
}

/**
 * How to add language selector to a specific screen
 */
export function ScreenWithLanguageSelector() {
  return (
    <SettingsScreen 
      onBack={() => setCurrentScreen('home')}
      onNavigate={navigateToScreen}
      // Language selector is already integrated in SettingsScreen!
    />
  );
}

/**
 * How to add language selector to TopBar (optional)
 */
export function ScreenWithTopBarLanguage() {
  return (
    <MobileLayout
      title="Home"
      activeTab="home"
      onTabChange={handleTabChange}
      userProfile={userProfile}
      showLanguageSelector={true}  // ← Add this prop
    >
      {/* Screen content */}
    </MobileLayout>
  );
}

/**
 * CSS to add to globals.css for RTL support
 */
const RTL_CSS = `
/* RTL Language Support */
html[dir="rtl"] {
  direction: rtl;
}

html[dir="rtl"] body {
  text-align: right;
}

/* Flip icons and margins for RTL */
html[dir="rtl"] .icon-flip {
  transform: scaleX(-1);
}

html[dir="rtl"] .mr-2 {
  margin-right: 0;
  margin-left: 0.5rem;
}

/* Google Translate custom styling */
.goog-te-banner-frame {
  display: none !important;
}

body {
  top: 0 !important;
}

#google_translate_element {
  display: none !important;
}
`;

/**
 * Database migration to add language preference
 */
const DATABASE_MIGRATION = `
-- Add language preference column to profiles
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS preferred_language TEXT DEFAULT 'en';

-- Add index for faster queries
CREATE INDEX IF NOT EXISTS idx_profiles_language 
ON profiles(preferred_language);

-- Add comment
COMMENT ON COLUMN profiles.preferred_language IS 
'User preferred language code (e.g., en, hi, sa, ta)';
`;
