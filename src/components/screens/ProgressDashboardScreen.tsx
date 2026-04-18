import { MobileLayout } from "../MobileLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  TrendingUp,
  Target,
  Flame,
  Clock,
  BookOpen,
  Award,
  Calendar,
  Users,
  Share2,
  Settings,
  ChevronRight,
  Star,
  Trophy,
  Zap
} from "lucide-react";

interface ProgressDashboardScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function ProgressDashboardScreen({ onBack, onNavigate }: ProgressDashboardScreenProps) {
  const progressData = {
    level: 3,
    xp: 1250,
    nextLevelXP: 1500,
    dayStreak: 12,
    totalDays: 45,
    shlokas: { completed: 45, total: 700 },
    meditation: { minutes: 180, sessions: 24 },
    classes: { attended: 8, total: 12 },
    badges: { earned: 7, total: 25 }
  };

  const weeklyStats = [
    { day: 'Mon', shloka: 2, meditation: 15, xp: 75 },
    { day: 'Tue', shloka: 1, meditation: 20, xp: 90 },
    { day: 'Wed', shloka: 3, meditation: 15, xp: 120 },
    { day: 'Thu', shloka: 2, meditation: 0, xp: 50 },
    { day: 'Fri', shloka: 1, meditation: 30, xp: 110 },
    { day: 'Sat', shloka: 2, meditation: 25, xp: 95 },
    { day: 'Sun', shloka: 3, meditation: 45, xp: 150 }
  ];

  const achievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first shloka reading",
      icon: BookOpen,
      earned: true,
      earnedDate: "2 weeks ago"
    },
    {
      id: 2,
      title: "Meditation Master",
      description: "Complete 7 consecutive meditation sessions",
      icon: Target,
      earned: true,
      earnedDate: "1 week ago"
    },
    {
      id: 3,
      title: "Knowledge Seeker",
      description: "Read 50 shlokas",
      icon: Star,
      earned: false,
      progress: 90
    },
    {
      id: 4,
      title: "Community Helper",
      description: "Help 10 fellow learners",
      icon: Users,
      earned: false,
      progress: 60
    }
  ];

  const goals = [
    {
      id: 1,
      title: "Daily Meditation",
      target: "15 minutes daily",
      progress: 80,
      streak: 5,
      color: "bg-green-500"
    },
    {
      id: 2,
      title: "Weekly Shlokas",
      target: "10 shlokas per week",
      progress: 60,
      streak: 2,
      color: "bg-blue-500"
    },
    {
      id: 3,
      title: "Class Attendance",
      target: "3 classes per week",
      progress: 66,
      streak: 1,
      color: "bg-purple-500"
    }
  ];

  const getMaxValue = (data: any[], key: string) => {
    return Math.max(...data.map(item => item[key]));
  };

  return (
    <MobileLayout
      title="Your Progress"
      showBack
      onBack={onBack}
      showBottomNav={false}
    >
      <div className="space-y-6 pb-4">
        {/* Level and XP Overview */}
        <div className="px-4 pt-4">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Level {progressData.level}</h2>
                    <p className="text-sm text-muted-foreground">Spiritual Seeker</p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onNavigate('gamified-progress')}
                >
                  View Gamified
                </Button>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>XP Progress</span>
                  <span>{progressData.xp} / {progressData.nextLevelXP}</span>
                </div>
                <Progress 
                  value={(progressData.xp / progressData.nextLevelXP) * 100} 
                  className="h-3"
                />
                <p className="text-xs text-muted-foreground">
                  {progressData.nextLevelXP - progressData.xp} XP to next level
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Metrics */}
        <div className="px-4">
          <div className="grid grid-cols-2 gap-3">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-2xl font-bold text-foreground">{progressData.dayStreak}</p>
                <p className="text-sm text-muted-foreground">Day Streak</p>
                <Badge variant="secondary" className="mt-2 text-xs">
                  {progressData.totalDays} total days
                </Badge>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-foreground">{progressData.shlokas.completed}</p>
                <p className="text-sm text-muted-foreground">Shlokas Read</p>
                <Progress 
                  value={(progressData.shlokas.completed / progressData.shlokas.total) * 100} 
                  className="mt-2 h-1"
                />
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-foreground">{progressData.meditation.minutes}m</p>
                <p className="text-sm text-muted-foreground">Meditation</p>
                <Badge variant="secondary" className="mt-2 text-xs">
                  {progressData.meditation.sessions} sessions
                </Badge>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-2xl font-bold text-foreground">{progressData.badges.earned}</p>
                <p className="text-sm text-muted-foreground">Badges</p>
                <Progress 
                  value={(progressData.badges.earned / progressData.badges.total) * 100} 
                  className="mt-2 h-1"
                />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="px-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">This Week's Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* XP Chart */}
                <div>
                  <p className="text-sm font-medium mb-2">Daily XP Earned</p>
                  <div className="flex items-end justify-between h-20 space-x-1">
                    {weeklyStats.map((day, index) => {
                      const maxXP = getMaxValue(weeklyStats, 'xp');
                      const height = (day.xp / maxXP) * 100;
                      return (
                        <div key={index} className="flex flex-col items-center space-y-1 flex-1">
                          <div 
                            className="w-full bg-primary rounded-t-sm min-h-[4px]"
                            style={{ height: `${height}%` }}
                          ></div>
                          <span className="text-xs text-muted-foreground">{day.day}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Goals Progress */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Current Goals</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('goal-setting')}
            >
              Manage <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-3">
            {goals.map((goal) => (
              <Card key={goal.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{goal.title}</h4>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {goal.streak} streak
                      </Badge>
                      <span className="text-sm font-medium">{goal.progress}%</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{goal.target}</p>
                  <Progress value={goal.progress} className="h-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Achievements */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Achievements</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('badges')}
            >
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-3">
            {achievements.slice(0, 3).map((achievement) => {
              const Icon = achievement.icon;
              return (
                <Card key={achievement.id} className={achievement.earned ? 'bg-accent/50' : ''}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        achievement.earned 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-foreground">{achievement.title}</h4>
                          {achievement.earned && (
                            <Badge className="text-xs bg-primary">Earned</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {achievement.description}
                        </p>
                        
                        {achievement.earned ? (
                          <p className="text-xs text-muted-foreground">
                            Earned {achievement.earnedDate}
                          </p>
                        ) : achievement.progress && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Progress</span>
                              <span>{achievement.progress}%</span>
                            </div>
                            <Progress value={achievement.progress} className="h-1" />
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-4">
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline"
              onClick={() => onNavigate('share-progress')}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Progress
            </Button>
            <Button 
              variant="outline"
              onClick={() => onNavigate('leaderboard')}
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Leaderboard
            </Button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}