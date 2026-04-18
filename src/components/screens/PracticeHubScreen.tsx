import { MobileLayout } from "../MobileLayout";
import { useAuth } from "../../contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Progress } from "../ui/progress";
import { 
  BookOpen, 
  Clock, 
  Play, 
  Users, 
  Flame,
  Trophy,
  Target,
  ChevronRight,
  Mic,
  Star
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface PracticeHubScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
  isGuestMode?: boolean;
}

export function PracticeHubScreen({ activeTab, onTabChange, onNavigate, userProfile, isGuestMode = false }: PracticeHubScreenProps) {
  console.log('[PracticeHubScreen] 🧘 Rendering with userProfile:', userProfile?.full_name);
  const { xp, streak, completedVideos } = useAuth();
  
  const todaysPractices = [
    {
      id: 'daily-shloka',
      title: 'Daily Shloka',
      subtitle: 'Chapter 2, Verse 47',
      duration: '5 min',
      completed: false,
      type: 'shloka',
      sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन',
      translation: 'You have the right to perform actions, but not to the fruits thereof'
    },
    {
      id: 'meditation',
      title: 'Morning Meditation',
      subtitle: 'Breath awareness practice',
      duration: '15 min',
      completed: true,
      type: 'meditation',
      streak: 7
    },
    {
      id: 'routine',
      title: 'Daily Routine',
      subtitle: 'Gratitude & reflection',
      duration: '10 min',
      completed: false,
      type: 'routine',
      steps: 3
    }
  ];

  const activeRooms = [
    {
      id: 1,
      title: 'Chapter 4 Discussion',
      teacher: 'Dr. Ashu Goyal ji',
      listeners: 47,
      isLive: true,
      duration: '45 min',
      level: 'Intermediate'
    },
    {
      id: 2,
      title: 'Sanskrit Pronunciation',
      teacher: 'Dr. Sanjay Malpani ji',
      listeners: 23,
      isLive: true,
      duration: '30 min',
      level: 'Beginner'
    },
    {
      id: 3,
      title: 'Evening Meditation',
      teacher: 'Guided Session',
      listeners: 156,
      isLive: false,
      startTime: '6:00 PM',
      level: 'All Levels'
    }
  ];

  const progressData = {
    dayStreak: streak,
    shlokas: { completed: 45, total: 700 },
    meditation: { minutes: 180, target: 300 },
    xp: xp,
    level: Math.floor(xp / 500) + 1,
    nextLevel: (Math.floor(xp / 500) + 1) * 500,
    videos: completedVideos.length
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'shloka': return BookOpen;
      case 'meditation': return Clock;
      case 'routine': return Target;
      default: return Play;
    }
  };

  return (
    <MobileLayout
      title="Practice Hub"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
      isGuestMode={isGuestMode}
    >
      <div className="space-y-6 pb-4">
        {/* Featured Practice Card */}
        <div className="px-4 pt-4">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-primary text-primary-foreground">Today's Focus</Badge>
                <div className="flex items-center text-primary">
                  <Flame className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">{progressData.dayStreak} day streak</span>
                </div>
              </div>
              
              <h2 className="text-xl font-bold text-foreground mb-2">
                Understanding Dharma
              </h2>
              <p className="text-muted-foreground text-sm mb-4">
                Explore the concept of righteous duty through Krishna's teachings to Arjuna
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    25 min
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    Chapter 2
                  </div>
                </div>
                <Button 
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => onNavigate('shloka-reader')}
                >
                  Begin Practice
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Practice */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-4">Today's Practice</h3>
          <div className="space-y-3">
            {todaysPractices.map((practice) => {
              const Icon = getTypeIcon(practice.type);
              return (
                <Card key={practice.id} className={practice.completed ? 'bg-accent/50' : ''}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        practice.completed 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-foreground">{practice.title}</h4>
                          <div className="flex items-center space-x-2">
                            {practice.completed && (
                              <Badge variant="secondary" className="text-xs">
                                ✓ Completed
                              </Badge>
                            )}
                            <Button 
                              size="sm" 
                              variant={practice.completed ? "outline" : "default"}
                              onClick={() => {
                                if (practice.type === 'shloka') onNavigate('shloka-reader');
                                if (practice.type === 'meditation') onNavigate('meditation-timer');
                              }}
                            >
                              {practice.completed ? 'Review' : 'Start'}
                            </Button>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-2">{practice.subtitle}</p>
                        
                        {practice.type === 'shloka' && practice.sanskrit && (
                          <div className="bg-muted/50 rounded-lg p-3 mb-2">
                            <p className="text-sm font-medium text-foreground mb-1">
                              {practice.sanskrit}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {practice.translation}
                            </p>
                          </div>
                        )}
                        
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="w-3 h-3 mr-1" />
                          {practice.duration}
                          {practice.streak && (
                            <>
                              <span className="mx-2">•</span>
                              <Flame className="w-3 h-3 mr-1 text-orange-500" />
                              {practice.streak} day streak
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Active Rooms */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Active Rooms</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('rooms-directory')}
            >
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-3">
            {activeRooms.map((room) => (
              <Card key={room.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        room.isLive ? 'bg-red-500' : 'bg-muted'
                      }`} />
                      <span className={`text-xs font-medium ${
                        room.isLive ? 'text-red-600' : 'text-muted-foreground'
                      }`}>
                        {room.isLive ? 'LIVE' : 'STARTING SOON'}
                      </span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {room.level}
                    </Badge>
                  </div>
                  
                  <h4 className="font-medium text-foreground mb-1">{room.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{room.teacher}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center">
                        <Users className="w-3 h-3 mr-1" />
                        {room.listeners} listening
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {room.isLive ? room.duration : room.startTime}
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      variant={room.isLive ? "default" : "outline"}
                      onClick={() => onNavigate('class-audio-room')}
                    >
                      {room.isLive ? (
                        <>
                          <Mic className="w-3 h-3 mr-1" />
                          Join
                        </>
                      ) : (
                        'Notify Me'
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Progress Summary */}
        <div className="px-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Your Progress</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onNavigate('progress-dashboard')}
                >
                  View Details <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* XP and Level */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Level {progressData.level}</p>
                    <p className="text-sm text-muted-foreground">{progressData.xp} XP</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Next Level</p>
                  <p className="font-medium text-foreground">{progressData.nextLevel - progressData.xp} XP to go</p>
                </div>
              </div>
              
              <Progress 
                value={(progressData.xp / progressData.nextLevel) * 100} 
                className="h-2" 
              />
              
              {/* Progress Stats */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center w-8 h-8 bg-accent rounded-full mx-auto mb-1">
                    <Flame className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{progressData.dayStreak}</p>
                  <p className="text-xs text-muted-foreground">Day Streak</p>
                </div>
                <div>
                  <div className="flex items-center justify-center w-8 h-8 bg-accent rounded-full mx-auto mb-1">
                    <Play className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{progressData.videos}</p>
                  <p className="text-xs text-muted-foreground">Videos</p>
                </div>
                <div>
                  <div className="flex items-center justify-center w-8 h-8 bg-accent rounded-full mx-auto mb-1">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{progressData.meditation.minutes}m</p>
                  <p className="text-xs text-muted-foreground">Meditation</p>
                </div>
              </div>

              {/* Leaderboard Action */}
              <div className="mt-4 pt-4 border-t border-border">
                <Button 
                  className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white font-medium shadow-md transition-all flex items-center justify-center"
                  onClick={() => onNavigate('leaderboard')}
                >
                  <Trophy className="w-4 h-4 mr-2" />
                  View Global Leaderboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MobileLayout>
  );
}