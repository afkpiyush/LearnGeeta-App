/**
 * ProgressDashboardScreen - Supabase Integration Example
 * 
 * This is an example of how to integrate the Progress Dashboard with Supabase.
 * Copy this code to replace /components/screens/ProgressDashboardScreen.tsx
 * to use real data from Supabase instead of mock data.
 */

import { useState, useEffect } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  TrendingUp,
  Target,
  Flame,
  Clock,
  BookOpen,
  Award,
  Users,
  Share2,
  ChevronRight,
  Trophy,
  Zap
} from "lucide-react";
import { 
  userService, 
  progressService, 
  gamificationService 
} from "../../utils/supabase/database";

interface ProgressDashboardScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function ProgressDashboardScreen({ onBack, onNavigate }: ProgressDashboardScreenProps) {
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState<any>(null);
  const [progressData, setProgressData] = useState({
    level: 1,
    xp: 0,
    nextLevelXP: 500,
    dayStreak: 0,
    totalDays: 0,
    shlokas: { completed: 0, total: 700 },
    meditation: { minutes: 0, sessions: 0 },
    classes: { attended: 0, total: 12 },
    badges: { earned: 0, total: 25 }
  });
  const [badges, setBadges] = useState<any[]>([]);

  useEffect(() => {
    loadProgressData();
  }, []);

  const loadProgressData = async () => {
    try {
      setLoading(true);

      // Get current profile
      const { data: profile } = await userService.getCurrentProfile();
      if (!profile) {
        console.error('No profile found');
        return;
      }
      setProfileData(profile);

      // Get XP total
      const { total: xpTotal } = await gamificationService.getUserXP(profile.profile_id);

      // Calculate level (500 XP per level)
      const level = Math.floor(xpTotal / 500) + 1;
      const xpInCurrentLevel = xpTotal % 500;
      const nextLevelXP = 500;

      // Get streak data
      const { data: streakData } = await progressService.getStreak(profile.profile_id);

      // Get all progress records
      const { data: allProgress } = await progressService.getUserProgress(profile.profile_id);

      // Calculate meditation stats
      const meditationProgress = allProgress?.filter((p: any) => p.type === 'meditation') || [];
      const meditationMinutes = meditationProgress.reduce(
        (sum: number, p: any) => sum + (p.duration_minutes || 0), 
        0
      );

      // Calculate shloka stats
      const shlokaProgress = allProgress?.filter((p: any) => p.type === 'shloka') || [];

      // Get badges
      const { data: userBadges } = await gamificationService.getUserBadges(profile.profile_id);

      // Calculate total active days (unique completion dates)
      const uniqueDates = new Set(
        allProgress?.map((p: any) => p.completed_at.split('T')[0]) || []
      );

      setProgressData({
        level,
        xp: xpInCurrentLevel,
        nextLevelXP,
        dayStreak: streakData?.current_streak_days || 0,
        totalDays: uniqueDates.size,
        shlokas: { 
          completed: shlokaProgress.length, 
          total: 700 
        },
        meditation: { 
          minutes: meditationMinutes, 
          sessions: meditationProgress.length 
        },
        classes: { 
          attended: 0, // TODO: Get from enrollments
          total: 12 
        },
        badges: { 
          earned: userBadges?.length || 0, 
          total: 25 
        }
      });

      setBadges(userBadges || []);

    } catch (error) {
      console.error('Error loading progress:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <MobileLayout
        title="Your Progress"
        showBack
        onBack={onBack}
        showBottomNav={false}
      >
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your progress...</p>
          </div>
        </div>
      </MobileLayout>
    );
  }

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

        {/* Recent Badges */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Recent Achievements</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('badges')}
            >
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-3">
            {badges.slice(0, 3).map((badgeAward: any) => (
              <Card key={badgeAward.badge_award_id} className="bg-accent/50">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-foreground">{badgeAward.badge?.name}</h4>
                        <Badge className="text-xs bg-primary">Earned</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {badgeAward.badge?.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Earned {new Date(badgeAward.awarded_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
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

        {/* Refresh Button */}
        <div className="px-4">
          <Button 
            variant="outline"
            className="w-full"
            onClick={loadProgressData}
          >
            Refresh Data
          </Button>
        </div>
      </div>
    </MobileLayout>
  );
}
