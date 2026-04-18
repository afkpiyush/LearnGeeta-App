import { Bell, ArrowLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { LanguageSelector } from "./LanguageSelector";
import { useState, useEffect } from "react";
import { getCurrentLanguage, changeLanguage } from "../utils/googleTranslate";
import { Link, useNavigate } from "react-router";

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  showNotifications?: boolean;
  showProfile?: boolean;
  onBack?: () => void;
  onNotifications?: () => void;
  onProfile?: () => void;
  onLogoClick?: () => void;
  userProfile?: any;
  isGuestMode?: boolean;
}

export function TopBar({
  title,
  showBack = false,
  showNotifications = true,
  showProfile = true,
  onBack,
  onNotifications,
  onProfile,
  onLogoClick,
  userProfile,
  isGuestMode = false
}: TopBarProps) {
  const navigate = useNavigate();
  console.log('[TopBar] 🎨 Rendering TopBar', { 
    hasUserProfile: !!userProfile, 
    userName: userProfile?.full_name,
    avatarUrl: userProfile?.avatar_url 
  });

  // Generate initials from user's full name
  const getInitials = (name?: string) => {
    if (!name) {
      console.log('[TopBar] ⚠️ No user name, using default initials "LG"');
      return 'LG';
    }
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    console.log('[TopBar] ✅ Generated initials:', initials, 'from name:', name);
    return initials;
  };

  // Handle navigation with fallbacks
  const handleLogoClick = () => {
    if (onLogoClick) {
      onLogoClick();
    } else {
      navigate('/');
    }
  };

  const handleNotificationsClick = () => {
    if (onNotifications) {
      onNotifications();
    } else {
      navigate('/notifications');
    }
  };

  const handleProfileClick = () => {
    if (onProfile) {
      onProfile();
    } else {
      navigate('/my-account');
    }
  };

  const handleBackClick = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };
  
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-border sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        {showBack ? (
          <button
            onClick={handleBackClick}
            className="p-1 hover:bg-accent rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
        ) : (
          <button 
            onClick={handleLogoClick}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">LG</span>
            </div>
            {!title && (
              <span className="font-bold text-foreground">LearnGeeta</span>
            )}
          </button>
        )}
      </div>

      {title && (
        <div className="flex-1 text-center">
          <h1 className="font-semibold text-foreground truncate">{title}</h1>
        </div>
      )}

      <div className="flex items-center space-x-3">
        {showNotifications && (
          <button
            onClick={handleNotificationsClick}
            className="p-2 hover:bg-accent rounded-lg transition-colors relative"
          >
            <Bell className="w-5 h-5 text-foreground" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"></div>
          </button>
        )}
        
        {showProfile && (
          <button onClick={handleProfileClick} className="flex-shrink-0 relative">
            <Avatar className="w-8 h-8">
              <AvatarImage src={userProfile?.avatar_url} alt="Profile" />
              <AvatarFallback className={`text-xs ${isGuestMode ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground'}`}>
                {getInitials(userProfile?.full_name)}
              </AvatarFallback>
            </Avatar>
            {isGuestMode && (
              <div className="absolute -bottom-1 -right-1 bg-muted-foreground text-background text-[8px] px-1 rounded-full font-medium">
                Guest
              </div>
            )}
          </button>
        )}
      </div>
    </div>
  );
}