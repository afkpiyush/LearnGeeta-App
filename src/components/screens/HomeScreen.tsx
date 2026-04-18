import { useState, useEffect } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  Calendar, 
  Play, 
  Users, 
  BookOpen, 
  Heart,
  MessageCircle,
  Share2,
  ChevronRight,
  Clock,
  MapPin,
  Sparkles
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { getHeroBanners, getTodaySchedule, getCommunityPosts } from "../../utils/database";
import { FeatureLargeCard } from "../FeatureLargeCard";
import { SmallFeatureRow } from "../SmallFeatureRow";
import { AdCard } from "../AdCard";
import { CalendarList } from "../CalendarList";
import { toast } from "sonner@2.0.3";

interface HomeScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
  userStats?: any;
  isGuestMode?: boolean;
  onLogin?: (user: any, session: any, profile: any) => void;
  onRequestLogin?: () => void;
}

export function HomeScreen({ activeTab, onTabChange, onNavigate, userProfile, userStats, isGuestMode = false, onLogin, onRequestLogin }: HomeScreenProps) {
  console.log('[HomeScreen] 🏠 Rendering with userProfile:', userProfile?.full_name);
  
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [heroBanners, setHeroBanners] = useState<any[]>([]);
  const [calendarHighlights, setCalendarHighlights] = useState<any[]>([]);
  const [communityFeed, setCommunityFeed] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Check if user is authenticated
  const isAuthenticated = !!userProfile;
  
  // Demo: Zoom reminder status - in production, fetch from database
  const hasUpcomingClass = isAuthenticated; // Show only for authenticated users
  const zoomReminderStatus = hasUpcomingClass ? "upcoming" : "none";
  
  // Use real user data or fallback to defaults
  const userName = userProfile?.full_name || "Spiritual Seeker";
  const userInitials = userName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  const currentStreak = userStats?.currentStreak || 0;
  const totalXP = userStats?.totalXP || 0;

  // Fetch data from database
  useEffect(() => {
    const fetchData = async () => {
      console.log('[HomeScreen] 📡 Fetching home screen data...');
      setIsLoading(true);

      try {
        // Fetch hero banners
        console.log('[HomeScreen] 🎨 Fetching hero banners...');
        const bannersData = await getHeroBanners();
        setHeroBanners(bannersData);
        console.log('[HomeScreen] ✅ Loaded', bannersData.length, 'banners');

        // Fetch today's schedule
        console.log('[HomeScreen] 📅 Fetching today\'s schedule...');
        const scheduleData = await getTodaySchedule(userProfile?.profile_id);
        setCalendarHighlights(scheduleData);
        console.log('[HomeScreen] ✅ Loaded', scheduleData.length, 'schedule items');

        // Fetch community posts
        console.log('[HomeScreen] 👥 Fetching community posts...');
        const postsData = await getCommunityPosts(5);
        setCommunityFeed(postsData);
        console.log('[HomeScreen] ✅ Loaded', postsData.length, 'posts');
      } catch (error) {
        console.error('[HomeScreen] ❌ Error fetching data:', error);
      } finally {
        setIsLoading(false);
        console.log('[HomeScreen] 🏁 Data loading complete');
      }
    };

    fetchData();
  }, [userProfile]);

  const currentBanner = heroBanners[currentBannerIndex] || {};

  // Handler for unlock clicks - use parent's login modal
  const handleUnlockClick = () => {
    if (onRequestLogin) {
      onRequestLogin();
    }
  };

  // Sample calendar data with different states
  const calendarItems = [
    {
      id: "1",
      date: "OCT 15",
      title: "Morning Meditation Session",
      subtitle: "Join our guided meditation practice",
      status: isAuthenticated ? "enrolled" as const : "locked" as const,
      onAction: isAuthenticated 
        ? () => toast.success("You are enrolled in this event!") 
        : handleUnlockClick,
    },
    {
      id: "2",
      date: "OCT 18",
      title: "Bhagavad Gita Study Circle",
      subtitle: "Weekly discussion on Chapter 3",
      status: isAuthenticated ? "available" as const : "locked" as const,
      onAction: isAuthenticated 
        ? () => {
            toast.success("Enrolled successfully!");
            onNavigate('calendar');
          }
        : handleUnlockClick,
    },
    {
      id: "3",
      date: "OCT 22",
      title: "Diwali Special Pooja",
      subtitle: "Traditional celebration ceremony",
      status: isAuthenticated ? "available" as const : "locked" as const,
      onAction: isAuthenticated 
        ? () => {
            toast.success("Enrolled successfully!");
            onNavigate('calendar');
          }
        : handleUnlockClick,
    },
  ];

  return (
    <MobileLayout
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
      isGuestMode={isGuestMode}
      showZoomReminder={isAuthenticated}
      zoomReminderStatus={zoomReminderStatus}
      zoomReminderTime="15:30"
      onZoomJoinClick={() => {
        toast.success("Joining class...");
        onNavigate('class-audio-room');
      }}
    >
      <div className="space-y-6 pb-4 bg-[linear-gradient(180deg,#FFF7EE_0%,#FFFCF8_18%,#FFFFFF_40%)]">
        {/* Hero Section - Carousel with 3 Cards */}
        <div className="pt-3">
          <div className="px-4 pb-3">
            <div className="rounded-2xl bg-gradient-to-r from-primary/10 via-[#FFE7CC] to-secondary/10 border border-primary/10 px-4 py-3 shadow-sm">
              <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">Today&apos;s journey</p>
              <h2 className="mt-1 text-lg font-semibold text-foreground leading-snug">
                Continue learning with a calm, focused start.
              </h2>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto px-4 snap-x snap-mandatory scrollbar-hide">
            <div className="flex-shrink-0 w-[calc(100%-32px)] snap-center">
              <FeatureLargeCard
                label="LEARN SANSKRIT"
                labelIcon={<Sparkles className="w-3 h-3" />}
                image="https://images.unsplash.com/photo-1728893758438-d45efcae7fa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5za3JpdCUyMG1lZGl0YXRpb24lMjBzcGlyaXR1YWx8ZW58MXx8fHwxNzYwMTIwMjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                isLocked={!isAuthenticated}
                onClick={() => onNavigate('shloka-reader')}
                onUnlockClick={handleUnlockClick}
              />
            </div>
            <div className="flex-shrink-0 w-[calc(100%-32px)] snap-center">
              <FeatureLargeCard
                label="MEDITATION JOURNEY"
                labelIcon={<Sparkles className="w-3 h-3" />}
                image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwcGVhY2V8ZW58MXx8fHwxNzYwMTIwMjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                isLocked={!isAuthenticated}
                onClick={() => onNavigate('meditation-timer')}
                onUnlockClick={handleUnlockClick}
              />
            </div>
            <div className="flex-shrink-0 w-[calc(100%-32px)] snap-center">
              <FeatureLargeCard
                label="GEETA WISDOM"
                labelIcon={<BookOpen className="w-3 h-3" />}
                image="https://images.unsplash.com/photo-1544947950-fa07a98d237f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjBib29rcyUyMGdvbGRlbnxlbnwxfHx8fDE3NjAxMjAyNDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                isLocked={!isAuthenticated}
                onClick={() => onNavigate('library')}
                onUnlockClick={handleUnlockClick}
              />
            </div>
          </div>
        </div>

        {/* Two Small Cards Row */}
        <div className="px-4">
          <SmallFeatureRow
            cards={[
              {
                label: "RITUALS",
                title: "Diwali Pooja Vidhi",
                image: "https://images.unsplash.com/photo-1633065330383-7923b9de36e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXdhbGklMjByaXR1YWwlMjBjYW5kbGVzfGVufDF8fHx8MTc2MDEyMDI0NXww&ixlib=rb-4.1.0&q=80&w=1080",
                isLocked: !isAuthenticated,
                onClick: () => onNavigate('library'),
                onUnlockClick: handleUnlockClick,
              },
              {
                label: "DAILY ROUTINE",
                title: "Detox your mind",
                image: "https://images.unsplash.com/photo-1705360315268-5e1ae3d43f61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWVkaXRhdGlvbiUyMG1vcm5pbmd8ZW58MXx8fHwxNzYwMTIwMjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
                isLocked: false,
                onClick: () => onNavigate('meditation-timer'),
                onUnlockClick: handleUnlockClick,
              },
            ]}
          />
        </div>

        {/* Ad/Promo Card */}
        <div className="px-4">
          <AdCard
            image="https://images.unsplash.com/photo-1603024206111-04b833249527?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjBwcm9tb3Rpb24lMjBiYW5uZXJ8ZW58MXx8fHwxNzYwMTIwMjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080"
            title="Special Offer"
            subtitle="Get Free Bhagavad Gita on completion of Geeta Jigyasu"
            onClick={() => toast.info("Promo details coming soon!")}
          />
        </div>

        {/* Calendar List */}
        <div className="px-4">
          <CalendarList items={calendarItems} title="Calendar" />
        </div>

        {/* Quick Actions */}
        <div className="px-4">
          <div className="grid grid-cols-4 gap-3">
            <Button
              variant="default"
              className="h-auto flex-col py-3 space-y-2 rounded-2xl shadow-sm"
              onClick={() => onNavigate('practice-hub')}
            >
              <Play className="w-5 h-5" />
              <span className="text-xs">Practice</span>
            </Button>
            <Button
              variant="default"
              className="h-auto flex-col py-3 space-y-2 rounded-2xl shadow-sm"
              onClick={() => onNavigate('classes')}
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-xs">Classes</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto flex-col py-3 space-y-2 rounded-2xl shadow-sm"
              onClick={() => onNavigate('calendar')}
            >
              <Calendar className="w-5 h-5 text-primary" />
              <span className="text-xs">Events</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto flex-col py-3 space-y-2 rounded-2xl shadow-sm"
              onClick={() => onNavigate('library')}
            >
              <Users className="w-5 h-5 text-primary" />
              <span className="text-xs">Community</span>
            </Button>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Today's Schedule</h3>
            <Button 
              variant="ghost" 
              size="sm"
              className="rounded-full"
              onClick={() => onNavigate('calendar')}
            >
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-3">
            {calendarHighlights.map((event) => (
              <Card key={event.id} className="overflow-hidden border-l-4 border-l-primary/80">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-center">
                        <div className="text-xs text-muted-foreground">
                          <Clock className="w-3 h-3 inline mr-1" />
                          {event.time}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{event.title}</h4>
                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                          <Users className="w-3 h-3 mr-1" />
                          {event.participants} participants
                        </div>
                      </div>
                    </div>
                    <Button size="sm" variant="default" className="rounded-full px-4 shadow-sm">
                      Join
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Feed */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Community Updates</h3>
            <Button 
              variant="ghost" 
              size="sm"
              className="rounded-full"
              onClick={() => onNavigate('social')}
            >
              See All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-4">
            {communityFeed.map((post) => (
              <Card key={post.post_id || post.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={post.profiles?.avatar_url || post.avatar} alt={post.profiles?.full_name || post.user} />
                      <AvatarFallback>{(post.profiles?.full_name || post.user || 'U').split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-foreground">{post.profiles?.full_name || post.user}</h4>
                        <span className="text-xs text-muted-foreground">{post.time_ago || post.time}</span>
                      </div>
                      
                      {post.location && (
                        <div className="flex items-center text-xs text-muted-foreground mb-2">
                          <MapPin className="w-3 h-3 mr-1" />
                          {post.location}
                        </div>
                      )}
                      
                      <p className="text-sm text-foreground mb-3 leading-6">{post.content}</p>
                      
                      <div className="flex items-center space-x-4 text-muted-foreground">
                        <button className="flex items-center space-x-1 text-xs hover:text-primary">
                          <Heart className="w-4 h-4" />
                          <span>{post.likes_count || post.likes || 0}</span>
                        </button>
                        <button className="flex items-center space-x-1 text-xs hover:text-primary">
                          <MessageCircle className="w-4 h-4" />
                          <span>{post.comments_count || post.comments || 0}</span>
                        </button>
                        <button className="flex items-center space-x-1 text-xs hover:text-primary">
                          <Share2 className="w-4 h-4" />
                          <span>Share</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}