import { useState, useEffect } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  BookOpen,
  Calendar,
  Gamepad2,
  Headphones,
  Bell,
  HandMetal,
  Mic,
  Target,
  Award,
  FileText,
  TrendingUp,
  MessageCircle,
  Radio,
  Video,
  Users,
  Flame,
  BookMarked,
  Sparkles,
  BookCheck,
  Heart,
  Gift,
  ShoppingBag,
  PartyPopper,
  Megaphone,
  Settings,
  Globe,
  UserPlus,
  Info,
  Plus,
  ChevronDown,
  ChevronUp,
  Zap,
  User
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface SuperHomeScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
  userStats?: any;
  isGuestMode?: boolean;
}

interface FeatureTile {
  id: string;
  icon: any;
  label: string;
  route: string;
  badge?: string;
  badgeVariant?: "default" | "success" | "warning" | "secondary";
  usageCount?: number;
  pinned?: boolean;
}

export function SuperHomeScreen({
  activeTab,
  onTabChange,
  onNavigate,
  userProfile,
  userStats,
  isGuestMode
}: SuperHomeScreenProps) {
  const [greeting, setGreeting] = useState("");
  const [exploreExpanded, setExploreExpanded] = useState(false);
  const [showFABMenu, setShowFABMenu] = useState(false);
  
  // Feature tiles with usage tracking
  const [learningTiles, setLearningTiles] = useState<FeatureTile[]>([
    { id: "daily-shloka", icon: BookOpen, label: "Daily Shloka", route: "shloka-reader", usageCount: 0 },
    { id: "meditation", icon: Sparkles, label: "Meditation", route: "meditation-timer", usageCount: 0 },
    { id: "games", icon: Gamepad2, label: "Games", route: "placeholder", usageCount: 0 },
    { id: "my-classes", icon: Headphones, label: "My Classes", route: "classes", usageCount: 0 },
    { id: "calendar", icon: Calendar, label: "My Calendar", route: "calendar", usageCount: 0 },
    { id: "library", icon: BookMarked, label: "Library", route: "library", usageCount: 0 },
    { id: "practice-hub", icon: Target, label: "Practice Hub", route: "practice-hub", usageCount: 0 },
    { id: "rewards", icon: Gift, label: "Rewards", route: "rewards", usageCount: 0 }
  ]);

  const [sevaTiles, setSevaTiles] = useState<FeatureTile[]>([
    { id: "volunteer-dash", icon: Target, label: "Dashboard", route: "volunteer-dashboard", badge: "New", badgeVariant: "success", usageCount: 0 },
    { id: "voice-profile", icon: Mic, label: "Voice Profile", route: "volunteer-voice-bot", usageCount: 0 },
    { id: "opportunities", icon: TrendingUp, label: "Opportunities", route: "volunteer-opportunities", usageCount: 0 },
    { id: "certificates", icon: Award, label: "Certificates", route: "badges", usageCount: 0 },
    { id: "seva-gateway", icon: Heart, label: "Seva Gateway", route: "volunteer-gateway", usageCount: 0 },
    { id: "parichay", icon: FileText, label: "Parichay", route: "volunteer-parichay", badge: "Complete", badgeVariant: "secondary", usageCount: 0 }
  ]);

  const [toolTiles, setToolTiles] = useState<FeatureTile[]>([
    { id: "mantra-counter", icon: HandMetal, label: "Mantra", route: "practice-hub", usageCount: 0 },
    { id: "rituals", icon: Flame, label: "Rituals", route: "calendar", usageCount: 0 },
    { id: "ask-krish", icon: MessageCircle, label: "Ask Krish", route: "ask-krish", usageCount: 0 },
    { id: "journal", icon: BookCheck, label: "Journal", route: "practice-hub", usageCount: 0 },
    { id: "festival-cal", icon: PartyPopper, label: "Festivals", route: "calendar", usageCount: 0 },
    { id: "news", icon: Megaphone, label: "News", route: "news", usageCount: 0 }
  ]);

  // Sangha items (horizontal scroll)
  const sanghaItems = [
    { id: "chat-circles", icon: MessageCircle, label: "Chat Circles", route: "class-chat" },
    { id: "voice-rooms", icon: Radio, label: "Voice Rooms", route: "class-audio-room" },
    { id: "discourses", icon: Video, label: "Discourses", route: "library" },
    { id: "live-satsangs", icon: Users, label: "Live Satsangs", route: "classes" }
  ];

  // Store & Events (horizontal carousel)
  const storeEvents = [
    { id: "donate", icon: Heart, label: "Donate for Seva", route: "store" },
    { id: "workshop", icon: Users, label: "Attend Workshop", route: "classes" },
    { id: "books", icon: ShoppingBag, label: "Buy Books", route: "store" },
    { id: "specials", icon: Gift, label: "Gita Jayanti", route: "store", badge: "Special" }
  ];

  // Explore More items (collapsible)
  const exploreItems = [
    { id: "settings", icon: Settings, label: "Settings", route: "settings" },
    { id: "my-account", icon: User, label: "My Account", route: "my-account" },
    { id: "social", icon: Globe, label: "Social", route: "placeholder" },
    { id: "news", icon: Megaphone, label: "News", route: "news" },
    { id: "leaderboard", icon: Award, label: "Leaderboard", route: "leaderboard" },
    { id: "invite", icon: UserPlus, label: "Invite", route: "placeholder" },
    { id: "help", icon: Info, label: "Help", route: "placeholder" },
    { id: "menu", icon: Settings, label: "More", route: "menu" }
  ];

  // Set greeting based on time
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 17) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  // Load usage data from localStorage
  useEffect(() => {
    const loadUsageData = () => {
      const saved = localStorage.getItem("superhome-usage-data");
      if (saved) {
        try {
          const data = JSON.parse(saved);
          
          // Only restore usage counts and pinned status, not the entire objects
          if (data.learning) {
            setLearningTiles(prev => prev.map(tile => {
              const savedTile = data.learning.find((s: any) => s.id === tile.id);
              if (savedTile) {
                return { ...tile, usageCount: savedTile.usageCount || 0, pinned: savedTile.pinned || false };
              }
              return tile;
            }));
          }
          
          if (data.seva) {
            setSevaTiles(prev => prev.map(tile => {
              const savedTile = data.seva.find((s: any) => s.id === tile.id);
              if (savedTile) {
                return { ...tile, usageCount: savedTile.usageCount || 0, pinned: savedTile.pinned || false };
              }
              return tile;
            }));
          }
          
          if (data.tools) {
            setToolTiles(prev => prev.map(tile => {
              const savedTile = data.tools.find((s: any) => s.id === tile.id);
              if (savedTile) {
                return { ...tile, usageCount: savedTile.usageCount || 0, pinned: savedTile.pinned || false };
              }
              return tile;
            }));
          }
        } catch (error) {
          console.error('[SuperHome] Error loading usage data:', error);
        }
      }
    };
    loadUsageData();
  }, []);

  // Save usage data to localStorage (only save id, usageCount, pinned - not icons)
  const saveUsageData = (learning: FeatureTile[], seva: FeatureTile[], tools: FeatureTile[]) => {
    try {
      const dataToSave = {
        learning: learning.map(t => ({ id: t.id, usageCount: t.usageCount, pinned: t.pinned })),
        seva: seva.map(t => ({ id: t.id, usageCount: t.usageCount, pinned: t.pinned })),
        tools: tools.map(t => ({ id: t.id, usageCount: t.usageCount, pinned: t.pinned }))
      };
      localStorage.setItem("superhome-usage-data", JSON.stringify(dataToSave));
    } catch (error) {
      console.error('[SuperHome] Error saving usage data:', error);
    }
  };

  // Track feature usage
  const trackUsage = (tileId: string, section: "learning" | "seva" | "tools") => {
    let updated: FeatureTile[] = [];
    
    if (section === "learning") {
      updated = learningTiles.map(tile =>
        tile.id === tileId ? { ...tile, usageCount: (tile.usageCount || 0) + 1 } : tile
      );
      // Sort by usage count (descending) and pinned status
      updated.sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return (b.usageCount || 0) - (a.usageCount || 0);
      });
      setLearningTiles(updated);
      saveUsageData(updated, sevaTiles, toolTiles);
    } else if (section === "seva") {
      updated = sevaTiles.map(tile =>
        tile.id === tileId ? { ...tile, usageCount: (tile.usageCount || 0) + 1 } : tile
      );
      updated.sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return (b.usageCount || 0) - (a.usageCount || 0);
      });
      setSevaTiles(updated);
      saveUsageData(learningTiles, updated, toolTiles);
    } else if (section === "tools") {
      updated = toolTiles.map(tile =>
        tile.id === tileId ? { ...tile, usageCount: (tile.usageCount || 0) + 1 } : tile
      );
      updated.sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return (b.usageCount || 0) - (a.usageCount || 0);
      });
      setToolTiles(updated);
      saveUsageData(learningTiles, sevaTiles, updated);
    }
  };

  // Handle tile click
  const handleTileClick = (tile: FeatureTile, section: "learning" | "seva" | "tools") => {
    console.log(`[SuperHome] 📱 Navigating to: ${tile.route} (${tile.label})`);
    trackUsage(tile.id, section);
    
    // Show toast for certain features during demo
    if (tile.badge === "New") {
      toast.success(`Opening ${tile.label} - Brand new feature! ✨`);
    }
    
    onNavigate(tile.route as any);
  };

  // Handle simple navigation
  const handleNavigation = (route: string) => {
    console.log(`[SuperHome] 🧭 Navigating to: ${route}`);
    onNavigate(route as any);
  };

  // FAB Quick Actions
  const handleFABAction = (action: string) => {
    console.log(`[SuperHome] ⚡ FAB Action: ${action}`);
    setShowFABMenu(false);
    switch (action) {
      case "class":
        onNavigate("classes");
        break;
      case "meditation":
        onNavigate("meditation-timer");
        break;
      case "seva":
        onNavigate("volunteer-dashboard");
        break;
    }
  };

  const userName = userProfile?.full_name?.split(" ")[0] || "Friend";
  const userInitials = userProfile?.full_name
    ?.split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase() || "LG";

  return (
    <MobileLayout
      activeTab={activeTab}
      onTabChange={onTabChange}
      showBottomNav={true}
    >
      <div className="min-h-screen" style={{ backgroundColor: "#F9FAFB" }}>
        {/* HEADER with Saffron Gradient */}
        <div 
          className="sticky top-0 z-40 pb-3"
          style={{
            background: "linear-gradient(135deg, #FFF7E5 0%, #FFFAF0 100%)"
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 pt-3 pb-2">
            {/* Left: Logo */}
            <div className="flex items-center gap-2">
              <div 
                className="w-6 h-6 rounded-full flex items-center justify-center text-white"
                style={{ backgroundColor: "#F57C00" }}
              >
                <BookOpen size={14} />
              </div>
            </div>

            {/* Center: Title */}
            <h1 className="font-semibold" style={{ fontSize: "15px", color: "#222222" }}>
              Learn Gita SuperApp
            </h1>

            {/* Right: Bell + Profile */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => onNavigate("notifications")}
                className="p-1"
              >
                <Bell size={20} strokeWidth={1.5} style={{ color: "#6B6B6B" }} />
              </button>
              <Avatar 
                className="w-7 h-7 cursor-pointer border-2"
                style={{ borderColor: "#F57C00" }}
                onClick={() => onNavigate("my-account")}
              >
                <AvatarFallback 
                  className="text-white"
                  style={{ backgroundColor: "#F57C00", fontSize: "11px" }}
                >
                  {userInitials}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>

          {/* Info Ticker */}
          <div 
            className="mx-4 px-3 py-1.5 rounded-md flex items-center gap-2"
            style={{ backgroundColor: "#F2F2F2" }}
          >
            <div className="flex-1 overflow-hidden">
              <p 
                className="text-xs whitespace-nowrap overflow-hidden text-ellipsis"
                style={{ color: "#555555" }}
              >
                Next class in 00:30 ⏱️ • Join via Zoom • New Bhakti Yoga Class Open
              </p>
            </div>
          </div>
        </div>

        {/* SCROLLABLE CONTENT */}
        <div className="pb-28 px-4 space-y-4">
          
          {/* HERO BANNER */}
          <Card 
            className="border-0 shadow-sm overflow-hidden"
            style={{ 
              background: "linear-gradient(135deg, #FFE6B3 0%, #FFB84D 100%)",
              borderRadius: "12px"
            }}
          >
            <CardContent className="p-4">
              <h2 className="font-semibold mb-1" style={{ fontSize: "16px", color: "#222222" }}>
                🌼 Begin Your Gita Journey Today
              </h2>
              <p className="text-xs mb-3" style={{ color: "#555555" }}>
                New batches starting soon
              </p>
              <Button 
                size="sm"
                className="text-white shadow-md"
                style={{ backgroundColor: "#FF7B00", borderRadius: "8px", fontSize: "13px" }}
                onClick={() => onNavigate("classes")}
              >
                Register Now
              </Button>
            </CardContent>
          </Card>

          {/* SECTION: MY LEARNING */}
          <section>
            <div className="mb-3">
              <h3 className="font-semibold" style={{ fontSize: "14px", color: "#222222" }}>
                My Learning
              </h3>
              <p className="text-xs" style={{ color: "#6B6B6B" }}>
                Your daily wisdom hub
              </p>
            </div>
            <Card className="border-0 shadow-sm" style={{ borderRadius: "12px", backgroundColor: "#FFFFFF" }}>
              <CardContent className="p-3">
                <div className="grid grid-cols-4 gap-3">
                  {learningTiles.slice(0, 8).map((tile) => {
                    const Icon = tile.icon;
                    return (
                      <button
                        key={tile.id}
                        onClick={() => handleTileClick(tile, "learning")}
                        className="flex flex-col items-center gap-1.5 p-2 rounded-lg transition-colors"
                        style={{ 
                          backgroundColor: "transparent",
                        }}
                        onMouseDown={(e) => {
                          e.currentTarget.style.backgroundColor = "#FFF1E6";
                        }}
                        onMouseUp={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                      >
                        <div 
                          className="w-7 h-7 flex items-center justify-center rounded-lg"
                          style={{ backgroundColor: "#FFF7E5" }}
                        >
                          <Icon size={18} strokeWidth={1.5} style={{ color: "#F57C00" }} />
                        </div>
                        <span 
                          className="text-center leading-tight"
                          style={{ fontSize: "11px", color: "#222222" }}
                        >
                          {tile.label}
                        </span>
                        {tile.badge && (
                          <Badge 
                            variant={tile.badgeVariant || "default"}
                            className="text-[8px] px-1 py-0 h-3"
                          >
                            {tile.badge}
                          </Badge>
                        )}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* SECTION: MY SEVA */}
          <section>
            <div className="mb-3">
              <h3 className="font-semibold" style={{ fontSize: "14px", color: "#222222" }}>
                My Seva
              </h3>
              <p className="text-xs" style={{ color: "#6B6B6B" }}>
                Serve through your devotion
              </p>
            </div>
            <Card className="border-0 shadow-sm" style={{ borderRadius: "12px", backgroundColor: "#FFFFFF" }}>
              <CardContent className="p-3">
                <div className="grid grid-cols-4 gap-3">
                  {sevaTiles.slice(0, 8).map((tile) => {
                    const Icon = tile.icon;
                    return (
                      <button
                        key={tile.id}
                        onClick={() => handleTileClick(tile, "seva")}
                        className="flex flex-col items-center gap-1.5 p-2 rounded-lg transition-colors relative"
                        style={{ backgroundColor: "transparent" }}
                        onMouseDown={(e) => {
                          e.currentTarget.style.backgroundColor = "#FFF1E6";
                        }}
                        onMouseUp={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                      >
                        <div 
                          className="w-7 h-7 flex items-center justify-center rounded-lg"
                          style={{ backgroundColor: "#FFF7E5" }}
                        >
                          <Icon size={18} strokeWidth={1.5} style={{ color: "#F57C00" }} />
                        </div>
                        <span 
                          className="text-center leading-tight"
                          style={{ fontSize: "11px", color: "#222222" }}
                        >
                          {tile.label}
                        </span>
                        {tile.badge && (
                          <Badge 
                            variant={tile.badgeVariant || "default"}
                            className="text-[8px] px-1 py-0 h-3 absolute top-0 right-0"
                          >
                            {tile.badge}
                          </Badge>
                        )}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* SECTION: MY SANGHA */}
          <section>
            <div className="mb-3">
              <h3 className="font-semibold" style={{ fontSize: "14px", color: "#222222" }}>
                My Sangha
              </h3>
              <p className="text-xs" style={{ color: "#6B6B6B" }}>
                Connect with your spiritual community
              </p>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
              {sanghaItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Card
                    key={item.id}
                    className="border-0 shadow-sm cursor-pointer flex-shrink-0"
                    style={{ 
                      borderRadius: "12px", 
                      backgroundColor: "#FFFFFF",
                      width: "100px"
                    }}
                    onClick={() => handleNavigation(item.route)}
                  >
                    <CardContent className="p-3 flex flex-col items-center gap-2">
                      <div 
                        className="w-10 h-10 flex items-center justify-center rounded-full"
                        style={{ backgroundColor: "#FFF7E5" }}
                      >
                        <Icon size={20} strokeWidth={1.5} style={{ color: "#F57C00" }} />
                      </div>
                      <span 
                        className="text-center leading-tight"
                        style={{ fontSize: "11px", color: "#222222" }}
                      >
                        {item.label}
                      </span>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* SECTION: MY PROGRESS */}
          <section>
            <div className="mb-3">
              <h3 className="font-semibold" style={{ fontSize: "14px", color: "#222222" }}>
                My Progress
              </h3>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
              {/* Streak Card */}
              <Card
                className="border-0 shadow-sm flex-shrink-0 cursor-pointer"
                style={{ 
                  borderRadius: "12px", 
                  backgroundColor: "#FFF8ED",
                  width: "120px"
                }}
                onClick={() => onNavigate("progress-dashboard")}
              >
                <CardContent className="p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Flame size={16} style={{ color: "#F57C00" }} />
                    <span className="font-semibold" style={{ fontSize: "11px", color: "#6B6B6B" }}>
                      Streak
                    </span>
                  </div>
                  <p className="font-bold" style={{ fontSize: "20px", color: "#222222" }}>
                    {userStats?.streak || 15}
                  </p>
                  <p className="text-xs" style={{ color: "#6B6B6B" }}>
                    Days Active
                  </p>
                </CardContent>
              </Card>

              {/* Shlokas Learned Card */}
              <Card
                className="border-0 shadow-sm flex-shrink-0 cursor-pointer"
                style={{ 
                  borderRadius: "12px", 
                  backgroundColor: "#FFF8ED",
                  width: "120px"
                }}
                onClick={() => onNavigate("progress-dashboard")}
              >
                <CardContent className="p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <BookOpen size={16} style={{ color: "#F57C00" }} />
                    <span className="font-semibold" style={{ fontSize: "11px", color: "#6B6B6B" }}>
                      Shlokas
                    </span>
                  </div>
                  <p className="font-bold" style={{ fontSize: "20px", color: "#222222" }}>
                    {userStats?.shlokas_learned || 47}
                  </p>
                  <p className="text-xs" style={{ color: "#6B6B6B" }}>
                    Learned
                  </p>
                </CardContent>
              </Card>

              {/* Meditation Hours Card */}
              <Card
                className="border-0 shadow-sm flex-shrink-0 cursor-pointer"
                style={{ 
                  borderRadius: "12px", 
                  backgroundColor: "#FFF8ED",
                  width: "120px"
                }}
                onClick={() => onNavigate("progress-dashboard")}
              >
                <CardContent className="p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles size={16} style={{ color: "#F57C00" }} />
                    <span className="font-semibold" style={{ fontSize: "11px", color: "#6B6B6B" }}>
                      Meditation
                    </span>
                  </div>
                  <p className="font-bold" style={{ fontSize: "20px", color: "#222222" }}>
                    {userStats?.meditation_hours || 8}
                  </p>
                  <p className="text-xs" style={{ color: "#6B6B6B" }}>
                    Hours
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* SECTION: SPIRITUAL TOOLS */}
          <section>
            <div className="mb-3">
              <h3 className="font-semibold" style={{ fontSize: "14px", color: "#222222" }}>
                Spiritual Tools
              </h3>
            </div>
            <Card className="border-0 shadow-sm" style={{ borderRadius: "12px", backgroundColor: "#FFFFFF" }}>
              <CardContent className="p-3">
                <div className="grid grid-cols-4 gap-3">
                  {toolTiles.slice(0, 8).map((tile) => {
                    const Icon = tile.icon;
                    return (
                      <button
                        key={tile.id}
                        onClick={() => handleTileClick(tile, "tools")}
                        className="flex flex-col items-center gap-1.5 p-2 rounded-lg transition-colors"
                        style={{ backgroundColor: "transparent" }}
                        onMouseDown={(e) => {
                          e.currentTarget.style.backgroundColor = "#FFF1E6";
                        }}
                        onMouseUp={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                      >
                        <div 
                          className="w-7 h-7 flex items-center justify-center rounded-lg"
                          style={{ backgroundColor: "#FFF7E5" }}
                        >
                          <Icon size={18} strokeWidth={1.5} style={{ color: "#F57C00" }} />
                        </div>
                        <span 
                          className="text-center leading-tight"
                          style={{ fontSize: "11px", color: "#222222" }}
                        >
                          {tile.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* SECTION: STORE & EVENTS */}
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold" style={{ fontSize: "14px", color: "#222222" }}>
                Store & Events
              </h3>
              <button 
                className="text-xs"
                style={{ color: "#F57C00" }}
                onClick={() => {
                  console.log('[SuperHome] 🛍️ View All Store & Events');
                  onNavigate("store");
                }}
              >
                View All
              </button>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
              {storeEvents.map((item) => {
                const Icon = item.icon;
                return (
                  <Card
                    key={item.id}
                    className="border-0 shadow-sm cursor-pointer flex-shrink-0 relative"
                    style={{ 
                      borderRadius: "12px", 
                      backgroundColor: "#FFF9F3",
                      width: "140px"
                    }}
                    onClick={() => handleNavigation(item.route)}
                  >
                    <CardContent className="p-3 flex flex-col items-center gap-2">
                      <div 
                        className="w-10 h-10 flex items-center justify-center rounded-full"
                        style={{ backgroundColor: "#FFE6B3" }}
                      >
                        <Icon size={20} strokeWidth={1.5} style={{ color: "#F57C00" }} />
                      </div>
                      <span 
                        className="text-center leading-tight"
                        style={{ fontSize: "11px", color: "#222222" }}
                      >
                        {item.label}
                      </span>
                      {item.badge && (
                        <Badge 
                          variant="secondary"
                          className="text-[8px] px-1 py-0 h-3 absolute top-2 right-2"
                          style={{ backgroundColor: "#B71C1C", color: "#FFFFFF" }}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* SECTION: EXPLORE MORE */}
          <section>
            <div className="mb-3">
              <button
                onClick={() => setExploreExpanded(!exploreExpanded)}
                className="flex items-center justify-between w-full"
              >
                <h3 className="font-semibold" style={{ fontSize: "14px", color: "#222222" }}>
                  Explore More
                </h3>
                {exploreExpanded ? (
                  <ChevronUp size={16} style={{ color: "#6B6B6B" }} />
                ) : (
                  <ChevronDown size={16} style={{ color: "#6B6B6B" }} />
                )}
              </button>
            </div>
            
            {exploreExpanded && (
              <Card className="border-0 shadow-sm" style={{ borderRadius: "12px", backgroundColor: "#FFFFFF" }}>
                <CardContent className="p-3">
                  <div className="grid grid-cols-4 gap-3">
                    {exploreItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleNavigation(item.route)}
                          className="flex flex-col items-center gap-1.5 p-2 rounded-lg transition-colors"
                          style={{ backgroundColor: "transparent" }}
                          onMouseDown={(e) => {
                            e.currentTarget.style.backgroundColor = "#FFF1E6";
                          }}
                          onMouseUp={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                          }}
                        >
                          <div 
                            className="w-6 h-6 flex items-center justify-center rounded-lg"
                            style={{ backgroundColor: "#F7F7F8" }}
                          >
                            <Icon size={15} strokeWidth={1.5} style={{ color: "#6B6B6B" }} />
                          </div>
                          <span 
                            className="text-center leading-tight"
                            style={{ fontSize: "10px", color: "#222222" }}
                          >
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </section>
        </div>

        {/* FLOATING ACTION BUTTON (FAB) */}
        <div className="fixed left-1/2 transform -translate-x-1/2 z-50" style={{ bottom: "80px" }}>
          {/* FAB Menu (shown when FAB is clicked) */}
          {showFABMenu && (
            <div 
              className="absolute bottom-16 left-1/2 transform -translate-x-1/2 rounded-xl shadow-lg p-2 space-y-2"
              style={{ backgroundColor: "#FFFFFF", width: "160px" }}
            >
              <button
                onClick={() => handleFABAction("class")}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Headphones size={18} style={{ color: "#F57C00" }} />
                <span style={{ fontSize: "13px", color: "#222222" }}>Join Class</span>
              </button>
              <button
                onClick={() => handleFABAction("meditation")}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Sparkles size={18} style={{ color: "#F57C00" }} />
                <span style={{ fontSize: "13px", color: "#222222" }}>Start Meditation</span>
              </button>
              <button
                onClick={() => handleFABAction("seva")}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Heart size={18} style={{ color: "#F57C00" }} />
                <span style={{ fontSize: "13px", color: "#222222" }}>Record Seva</span>
              </button>
            </div>
          )}

          {/* Main FAB Button */}
          <button
            onClick={() => setShowFABMenu(!showFABMenu)}
            className="rounded-full shadow-xl flex items-center justify-center relative overflow-hidden"
            style={{ 
              width: "56px", 
              height: "56px",
              backgroundColor: "#F57C00"
            }}
          >
            {/* Pulse Animation */}
            <div 
              className="absolute inset-0 rounded-full animate-ping"
              style={{ 
                backgroundColor: "#F57C00",
                opacity: 0.3,
                animationDuration: "2s"
              }}
            />
            
            {/* Icon */}
            <div className="relative z-10">
              {showFABMenu ? (
                <Plus size={24} className="text-white" style={{ transform: "rotate(45deg)" }} />
              ) : (
                <Zap size={24} className="text-white" />
              )}
            </div>
          </button>
        </div>

        {/* Bottom Navigation Space */}
        <div className="h-20" />
      </div>
    </MobileLayout>
  );
}
