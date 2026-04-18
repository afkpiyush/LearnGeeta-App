import { MobileLayout } from "../MobileLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  Gift,
  Star,
  Zap,
  Trophy,
  ShoppingBag,
  BookOpen,
  Clock,
  Coffee,
  Smartphone,
  Headphones
} from "lucide-react";

interface RewardsScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

export function RewardsScreen({ activeTab, onTabChange, onNavigate, userProfile }: RewardsScreenProps) {
  const userStats = {
    totalXP: 1250,
    availablePoints: 450,
    level: 3,
    nextLevelXP: 1500
  };

  const rewards = [
    {
      id: 1,
      title: "Advanced Course Access",
      description: "Unlock any advanced course for 30 days",
      cost: 500,
      icon: BookOpen,
      category: "courses",
      available: true
    },
    {
      id: 2,
      title: "Meditation Cushion",
      description: "Traditional meditation cushion delivered to your door",
      cost: 800,
      icon: Gift,
      category: "physical",
      available: true
    },
    {
      id: 3,
      title: "Extended Library Access",
      description: "Access to exclusive audio content for 60 days",
      cost: 300,
      icon: Headphones,
      category: "digital",
      available: true
    },
    {
      id: 4,
      title: "Personal Spiritual Mentor Session",
      description: "1-on-1 guidance session with certified mentor",
      cost: 1200,
      icon: Star,
      category: "sessions",
      available: false
    },
    {
      id: 5,
      title: "LearnGeeta Merchandise",
      description: "T-shirt, mug, and notebook bundle",
      cost: 600,
      icon: ShoppingBag,
      category: "physical",
      available: true
    },
    {
      id: 6,
      title: "Special App Features",
      description: "Unlock special app features for 90 days",
      cost: 400,
      icon: Smartphone,
      category: "digital",
      available: true
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: "Completed Chapter 2",
      xpEarned: 150,
      timeAgo: "2 hours ago"
    },
    {
      id: 2,
      action: "7-day meditation streak",
      xpEarned: 100,
      timeAgo: "1 day ago"
    },
    {
      id: 3,
      action: "Helped community member",
      xpEarned: 50,
      timeAgo: "2 days ago"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'courses': return 'bg-blue-100 text-blue-800';
      case 'physical': return 'bg-green-100 text-green-800';
      case 'digital': return 'bg-purple-100 text-purple-800';
      case 'sessions': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <MobileLayout
      title="Rewards Center"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
    >
      <div className="space-y-6 pb-4">
        {/* Stats Header */}
        <div className="px-4 pt-4">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/5">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-xl font-bold text-foreground">Level {userStats.level}</h2>
                <p className="text-sm text-muted-foreground">Spiritual Seeker</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">{userStats.availablePoints}</p>
                  <p className="text-sm text-muted-foreground">Available Points</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-secondary">{userStats.totalXP}</p>
                  <p className="text-sm text-muted-foreground">Total XP</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Next Level Progress</span>
                  <span>{userStats.totalXP} / {userStats.nextLevelXP}</span>
                </div>
                <Progress value={(userStats.totalXP / userStats.nextLevelXP) * 100} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Available Rewards */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-4">Available Rewards</h3>
          <div className="space-y-3">
            {rewards.map((reward) => {
              const Icon = reward.icon;
              const canAfford = userStats.availablePoints >= reward.cost;
              
              return (
                <Card key={reward.id} className={`${!reward.available ? 'opacity-60' : ''}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        reward.available && canAfford 
                          ? 'bg-primary/10' 
                          : 'bg-muted'
                      }`}>
                        <Icon className={`w-6 h-6 ${
                          reward.available && canAfford 
                            ? 'text-primary' 
                            : 'text-muted-foreground'
                        }`} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-medium text-foreground">{reward.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">{reward.description}</p>
                          </div>
                          <Badge className={getCategoryColor(reward.category)}>
                            {reward.category}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Zap className="w-4 h-4 text-primary" />
                            <span className="font-medium text-foreground">{reward.cost} points</span>
                          </div>
                          
                          <Button 
                            size="sm"
                            disabled={!reward.available || !canAfford}
                            variant={canAfford && reward.available ? "default" : "outline"}
                          >
                            {!reward.available ? 'Coming Soon' : 
                             !canAfford ? 'Need More Points' : 'Redeem'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-4">Recent XP Activity</h3>
          <Card>
            <CardContent className="p-4">
              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground text-sm">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.timeAgo}</p>
                    </div>
                    <div className="flex items-center space-x-1 text-primary">
                      <Zap className="w-3 h-3" />
                      <span className="font-medium text-sm">+{activity.xpEarned}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* How to Earn More */}
        <div className="px-4">
          <Card className="bg-accent/50">
            <CardHeader>
              <CardTitle className="text-lg">How to Earn More Points</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <BookOpen className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Complete Chapters</p>
                  <p className="text-sm text-muted-foreground">Earn 100-200 XP per chapter</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Daily Meditation</p>
                  <p className="text-sm text-muted-foreground">Earn 50 XP daily + streak bonuses</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Star className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Help Community</p>
                  <p className="text-sm text-muted-foreground">Earn 25-50 XP for helping others</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MobileLayout>
  );
}