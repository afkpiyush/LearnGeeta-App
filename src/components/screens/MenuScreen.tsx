import { useState } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { 
  Calendar,
  BookOpen,
  Users,
  Gamepad2,
  ShoppingBag,
  HelpCircle,
  Settings,
  Heart,
  UserCheck,
  UserPlus,
  Award,
  FileText,
  Bell,
  ChevronRight,
  Target,
  Clock,
  Gift,
  Grid3X3,
  List
} from "lucide-react";

interface MenuScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

export function MenuScreen({ activeTab, onTabChange, onNavigate, userProfile }: MenuScreenProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');

  const menuItems = [
    {
      category: "Dashboard & Views",
      items: [
        {
          id: "superhome",
          title: "SuperHome",
          subtitle: "Personalized dashboard with all features",
          icon: Grid3X3,
          badge: "New",
          badgeVariant: "default" as const
        }
      ]
    },
    {
      category: "Practice & Learning",
      items: [
        {
          id: "practice-hub",
          title: "Practice Hub",
          subtitle: "Daily practices and spiritual routines",
          icon: Target,
          badge: null,
          badgeVariant: null
        },
        {
          id: "routine",
          title: "Rituals & Routine",
          subtitle: "Morning and evening spiritual practices",
          icon: Clock,
          badge: null,
          badgeVariant: null
        },
        {
          id: "events",
          title: "Events",
          subtitle: "Workshops, seminars, and gatherings",
          icon: Calendar,
          badge: "3 upcoming",
          badgeVariant: "secondary" as const
        },
        {
          id: "workshops",
          title: "Workshops",
          subtitle: "Interactive learning sessions",
          icon: Users,
          badge: null,
          badgeVariant: null
        }
      ]
    },
    {
      category: "Community & Social",
      items: [
        {
          id: "social",
          title: "Social Feed",
          subtitle: "Connect with fellow learners",
          icon: Heart,
          badge: null,
          badgeVariant: null
        },
        {
          id: "volunteer",
          title: "Volunteer",
          subtitle: "Contribute to the community",
          icon: UserCheck,
          badge: "Help needed",
          badgeVariant: "outline" as const
        },
        {
          id: "news",
          title: "News & Updates",
          subtitle: "Latest from the spiritual world",
          icon: FileText,
          badge: "5 new",
          badgeVariant: "secondary" as const
        }
      ]
    },
    {
      category: "Entertainment & Rewards",
      items: [
        {
          id: "games",
          title: "Games",
          subtitle: "Spiritual learning through play",
          icon: Gamepad2,
          badge: "Coming Soon",
          badgeVariant: "outline" as const
        },
        {
          id: "store",
          title: "Store",
          subtitle: "Books, courses, and spiritual items",
          icon: ShoppingBag,
          badge: "20% off",
          badgeVariant: "default" as const
        },
        {
          id: "rewards",
          title: "Rewards Center",
          subtitle: "Redeem your spiritual journey points",
          icon: Gift,
          badge: "1,250 XP",
          badgeVariant: "secondary" as const
        }
      ]
    },
    {
      category: "Account & Support",
      items: [
        {
          id: "calendar",
          title: "Calendar",
          subtitle: "Your learning schedule and events",
          icon: Calendar,
          badge: null,
          badgeVariant: null
        },
        {
          id: "badges",
          title: "Badges & Certificates",
          subtitle: "Your achievements and progress",
          icon: Award,
          badge: "12 earned",
          badgeVariant: "secondary" as const
        },
        {
          id: "help",
          title: "Help & Support",
          subtitle: "Get assistance and learn more",
          icon: HelpCircle,
          badge: null,
          badgeVariant: null
        },
        {
          id: "settings",
          title: "Settings",
          subtitle: "Preferences and account settings",
          icon: Settings,
          badge: null,
          badgeVariant: null
        }
      ]
    },
    {
      category: "Account Management",
      items: [
        {
          id: "switch-account",
          title: "Switch Account",
          subtitle: "Manage multiple profiles",
          icon: UserPlus,
          badge: "2 accounts",
          badgeVariant: "outline" as const
        },
        {
          id: "profile",
          title: "My Account",
          subtitle: "Profile, friends, and personal info",
          icon: Users,
          badge: null,
          badgeVariant: null
        }
      ]
    }
  ];

  const handleItemClick = (itemId: string) => {
    switch (itemId) {
      case "practice-hub":
        onNavigate('practice-hub');
        break;
      case "calendar":
        onNavigate('calendar');
        break;
      case "profile":
        onNavigate('profile');
        break;
      case "badges":
        onNavigate('badges');
        break;
      case "settings":
        onNavigate('settings');
        break;
      case "help":
        onNavigate('help');
        break;
      case "social":
        onNavigate('social');
        break;
      case "store":
        onNavigate('store');
        break;
      case "games":
        onNavigate('games');
        break;
      case "news":
        onNavigate('news');
        break;
      case "events":
        onNavigate('events');
        break;
      case "workshops":
        onNavigate('workshops');
        break;
      case "routine":
        onNavigate('routine');
        break;
      case "volunteer":
        onNavigate('volunteer');
        break;
      case "rewards":
        onNavigate('rewards');
        break;
      case "switch-account":
        onNavigate('switch-account');
        break;
      case "superhome":
        onNavigate('superhome');
        break;
      default:
        // For items not yet implemented, show a placeholder
        onNavigate('placeholder');
    }
  };

  const renderListView = () => (
    <>
      {menuItems.map((category, categoryIndex) => (
        <div key={categoryIndex} className="px-4">
          <h3 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wide">
            {category.category}
          </h3>
          
          <div className="space-y-2">
            {category.items.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent 
                    className="p-4"
                    onClick={() => handleItemClick(item.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-foreground">{item.title}</h4>
                          {item.badge && (
                            <Badge variant={item.badgeVariant || "secondary"} className="text-xs">
                              {item.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                      </div>
                      
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );

  const renderGridView = () => (
    <>
      {menuItems.map((category, categoryIndex) => (
        <div key={categoryIndex} className="px-4">
          <h3 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wide">
            {category.category}
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            {category.items.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent 
                    className="p-4 text-center"
                    onClick={() => handleItemClick(item.id)}
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg mx-auto flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-center space-x-1 mb-1">
                          <h4 className="font-medium text-foreground text-sm">{item.title}</h4>
                          {item.badge && (
                            <Badge variant={item.badgeVariant || "secondary"} className="text-xs">
                              {item.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">{item.subtitle}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );

  return (
    <MobileLayout
      title="More"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
    >
      <div className="space-y-6 pb-4">
        {/* View Mode Toggle */}
        <div className="px-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Menu Options</h2>
            <div className="flex space-x-1 bg-muted rounded-lg p-1">
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="px-3 py-1"
              >
                <List className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="px-3 py-1"
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Render based on view mode */}
        {viewMode === 'list' ? renderListView() : renderGridView()}
        
        {/* Quick Actions */}
        <div className="px-4">
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="p-4">
              <div className="text-center">
                <h3 className="font-semibold text-foreground mb-2">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Get instant support or explore our learning resources
                </p>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => onNavigate('help')}
                    className="flex-1 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
                  >
                    Contact Support
                  </button>
                  <button 
                    onClick={() => onNavigate('ask-krish')}
                    className="flex-1 px-3 py-2 bg-white border border-primary text-primary rounded-lg text-sm font-medium"
                  >
                    Ask Krish
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MobileLayout>
  );
}