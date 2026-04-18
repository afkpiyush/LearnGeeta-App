import { ReactNode } from "react";
import { TopBar } from "./TopBar";
import { BottomNav } from "./BottomNav";
import { ZoomReminderBar, ZoomReminderStatus } from "./ZoomReminderBar";

interface MobileLayoutProps {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
  showBottomNav?: boolean;
  activeTab?: string;
  onBack?: () => void;
  onTabChange?: (tab: string) => void;
  onNotifications?: () => void;
  onProfile?: () => void;
  onLogoClick?: () => void;
  userProfile?: any;
  isGuestMode?: boolean;
  // Zoom Reminder Bar props
  showZoomReminder?: boolean;
  zoomReminderStatus?: ZoomReminderStatus;
  zoomReminderTime?: string;
  zoomUrl?: string;
  onZoomJoinClick?: () => void;
}

export function MobileLayout({
  children,
  title,
  showBack = false,
  showBottomNav = true,
  activeTab = 'home',
  onBack,
  onTabChange = () => {}, // Default no-op since routing handles navigation
  onNotifications,
  onProfile,
  onLogoClick,
  userProfile,
  isGuestMode = false,
  showZoomReminder = false,
  zoomReminderStatus = "none",
  zoomReminderTime,
  zoomUrl,
  onZoomJoinClick,
}: MobileLayoutProps) {
  console.log('[MobileLayout] 📱 Rendering', { 
    title, 
    showBack, 
    showBottomNav,
    hasUserProfile: !!userProfile,
    userName: userProfile?.full_name,
    showZoomReminder,
    zoomReminderStatus
  });

  return (
    <div className="mobile-container">
      <TopBar
        title={title}
        showBack={showBack}
        onBack={onBack}
        onNotifications={onNotifications}
        onProfile={onProfile}
        onLogoClick={onLogoClick}
        userProfile={userProfile}
        isGuestMode={isGuestMode}
      />
      
      {/* Zoom Reminder Bar - Positioned below header, sticky at top */}
      {showZoomReminder && zoomReminderStatus !== "none" && (
        <div className="sticky top-[64px] z-40">
          <ZoomReminderBar
            status={zoomReminderStatus}
            timeRemaining={zoomReminderTime}
            zoomUrl={zoomUrl}
            onJoinClick={onZoomJoinClick}
          />
        </div>
      )}
      
      <main className={`${showBottomNav ? 'pb-20' : 'pb-4'} min-h-[calc(100vh-64px)]`}>
        {children}
      </main>
      
      {showBottomNav && <BottomNav />}
    </div>
  );
}