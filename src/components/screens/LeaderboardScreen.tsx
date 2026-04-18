import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Trophy,
  Crown,
  Medal,
  Star,
  Users,
  UserPlus,
  Zap,
  Target,
  TrendingUp,
  Share2
} from "lucide-react";

interface LeaderboardScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function LeaderboardScreen({ onBack, onNavigate }: LeaderboardScreenProps) {
  const [activeTab, setActiveTab] = useState("global");
  const { xp, streak } = useAuth();

  const baseGlobal = [
    {
      rank: 1,
      name: "Arjun Patel",
      avatar: "https://ui-avatars.com/api/?name=Arjun+Patel&background=F57C00&color=fff",
      xp: 4250,
      badges: 15,
      location: "Mumbai, India",
      streak: 45,
      isCurrentUser: false
    },
    {
      rank: 2,
      name: "Priya Sharma",
      avatar: "https://ui-avatars.com/api/?name=Priya+Sharma&background=B71C1C&color=fff",
      xp: 3890,
      badges: 12,
      location: "Delhi, India",
      streak: 32,
      isCurrentUser: false
    },
    {
      rank: 3,
      name: "Raj Kumar",
      avatar: "https://ui-avatars.com/api/?name=Raj+Kumar&background=34A853&color=fff",
      xp: 3675,
      badges: 14,
      location: "Bangalore, India",
      streak: 28,
      isCurrentUser: false
    },
    {
      rank: 4,
      name: "Meera Gupta",
      avatar: "https://ui-avatars.com/api/?name=Meera+Gupta&background=F9A825&color=fff",
      xp: 3210,
      badges: 11,
      location: "Chennai, India",
      streak: 25,
      isCurrentUser: false
    },
    {
      rank: 5,
      name: "Ankit Singh",
      avatar: "https://ui-avatars.com/api/?name=Ankit+Singh&background=E91E63&color=fff",
      xp: 2950,
      badges: 10,
      location: "Pune, India",
      streak: 22,
    }
  ];

  const globalLeaderboard = [...baseGlobal, {
    name: "You",
    avatar: "https://ui-avatars.com/api/?name=You&background=9C27B0&color=fff",
    xp: xp,
    badges: 7,
    location: "Your City",
    streak: streak,
    isCurrentUser: true
  }].sort((a, b) => b.xp - a.xp).map((user, index) => ({...user, rank: index + 1}));

  const baseBatch = [
    {
      rank: 1,
      name: "Kavya Iyer",
      avatar: "https://ui-avatars.com/api/?name=Kavya+Iyer&background=F57C00&color=fff",
      xp: 2850,
      badges: 9,
      streak: 18,
      isCurrentUser: false
    },
    {
      rank: 2,
      name: "Rohit Jain",
      avatar: "https://ui-avatars.com/api/?name=Rohit+Jain&background=B71C1C&color=fff",
      xp: 2340,
      badges: 8,
      streak: 15,
    }
  ];

  const batchLeaderboard = [...baseBatch, {
    name: "You",
    avatar: "https://ui-avatars.com/api/?name=You&background=9C27B0&color=fff",
    xp: xp,
    badges: 7,
    streak: streak,
    isCurrentUser: true
  }].sort((a, b) => b.xp - a.xp).map((user, index) => ({...user, rank: index + 1}));

  const baseFriends = [
    {
      rank: 1,
      name: "Best Friend",
      avatar: "https://ui-avatars.com/api/?name=Best+Friend&background=F57C00&color=fff",
      xp: 1890,
      badges: 8,
      streak: 20,
      isCurrentUser: false
    },
    {
      rank: 3,
      name: "College Friend",
      avatar: "https://ui-avatars.com/api/?name=College+Friend&background=34A853&color=fff",
      xp: 980,
      badges: 5,
      streak: 8,
      isCurrentUser: false
    }
  ];

  const friendsLeaderboard = [...baseFriends, {
    name: "You",
    avatar: "https://ui-avatars.com/api/?name=You&background=9C27B0&color=fff",
    xp: xp,
    badges: 7,
    streak: streak,
    isCurrentUser: true
  }].sort((a, b) => b.xp - a.xp).map((user, index) => ({...user, rank: index + 1}));

  const getCurrentLeaderboard = () => {
    switch (activeTab) {
      case "global": return globalLeaderboard;
      case "batch": return batchLeaderboard;
      case "friends": return friendsLeaderboard;
      default: return globalLeaderboard;
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Medal className="w-6 h-6 text-amber-600" />;
      default: return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank <= 3) {
      const colors = ["bg-yellow-100 text-yellow-800", "bg-gray-100 text-gray-800", "bg-amber-100 text-amber-800"];
      return colors[rank - 1];
    }
    return "bg-muted text-muted-foreground";
  };

  const currentUser = getCurrentLeaderboard().find(user => user.isCurrentUser);

  return (
    <MobileLayout
      title="Leaderboard"
      showBack
      onBack={onBack}
      showBottomNav={false}
    >
      <div className="space-y-6 pb-4">
        {/* Header Stats */}
        <div className="px-4 pt-4">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/5">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">
                Spiritual Champions
              </h2>
              <p className="text-sm text-muted-foreground">
                Compete with fellow learners on your spiritual journey
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="global">Global</TabsTrigger>
              <TabsTrigger value="batch">My Batch</TabsTrigger>
              <TabsTrigger value="friends">Friends</TabsTrigger>
            </TabsList>
            
            <TabsContent value="global" className="mt-6">
              <LeaderboardContent 
                leaderboard={globalLeaderboard} 
                title="Global Rankings"
                subtitle="Top performers worldwide"
              />
            </TabsContent>
            
            <TabsContent value="batch" className="mt-6">
              <LeaderboardContent 
                leaderboard={batchLeaderboard} 
                title="Morning Batch Rankings"
                subtitle="Your current learning group"
              />
            </TabsContent>
            
            <TabsContent value="friends" className="mt-6">
              <LeaderboardContent 
                leaderboard={friendsLeaderboard} 
                title="Friends Rankings"
                subtitle="Compete with your friends"
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Your Position Card */}
        {currentUser && (
          <div className="px-4">
            <Card className="border-primary/50 bg-primary/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-foreground">Your Position</h3>
                  <Badge className={`${getRankBadge(currentUser.rank)} text-xs`}>
                    Rank #{currentUser.rank}
                  </Badge>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                    <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{currentUser.name}</h4>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Zap className="w-3 h-3 mr-1" />
                        {currentUser.xp} XP
                      </div>
                      <div className="flex items-center">
                        <Star className="w-3 h-3 mr-1" />
                        {currentUser.badges} badges
                      </div>
                      <div className="flex items-center">
                        <Target className="w-3 h-3 mr-1" />
                        {currentUser.streak} streak
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Action Buttons */}
        <div className="px-4">
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline"
              onClick={() => onNavigate('invite-friends')}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Invite Friends
            </Button>
            <Button 
              variant="outline"
              onClick={() => onNavigate('share-progress')}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Rank
            </Button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );

  function LeaderboardContent({ 
    leaderboard, 
    title, 
    subtitle 
  }: { 
    leaderboard: any[], 
    title: string, 
    subtitle: string 
  }) {
    // Separate top 3 and others
    const topThree = leaderboard.filter(user => user.rank <= 3 && !user.isCurrentUser);
    const others = leaderboard.filter(user => user.rank > 3);

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>

        {/* Top 3 Podium */}
        {topThree.length > 0 && (
          <Card>
            <CardContent className="p-6">
              <div className="flex items-end justify-center space-x-4">
                {/* 2nd Place */}
                {topThree[1] && (
                  <div className="text-center">
                    <div className="relative">
                      <Avatar className="w-16 h-16 mx-auto mb-2">
                        <AvatarImage src={topThree[1].avatar} alt={topThree[1].name} />
                        <AvatarFallback>{topThree[1].name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -top-2 -right-2">
                        <Medal className="w-6 h-6 text-gray-400" />
                      </div>
                    </div>
                    <h4 className="font-medium text-sm">{topThree[1].name}</h4>
                    <p className="text-xs text-muted-foreground">{topThree[1].xp} XP</p>
                    <div className="w-16 h-12 bg-gray-200 rounded-t-lg mt-2 flex items-center justify-center">
                      <span className="text-xs font-bold">2nd</span>
                    </div>
                  </div>
                )}

                {/* 1st Place */}
                {topThree[0] && (
                  <div className="text-center">
                    <div className="relative">
                      <Avatar className="w-20 h-20 mx-auto mb-2 ring-4 ring-yellow-400">
                        <AvatarImage src={topThree[0].avatar} alt={topThree[0].name} />
                        <AvatarFallback>{topThree[0].name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -top-2 -right-2">
                        <Crown className="w-8 h-8 text-yellow-500" />
                      </div>
                    </div>
                    <h4 className="font-medium">{topThree[0].name}</h4>
                    <p className="text-sm text-muted-foreground">{topThree[0].xp} XP</p>
                    <div className="w-20 h-16 bg-yellow-200 rounded-t-lg mt-2 flex items-center justify-center">
                      <span className="font-bold">1st</span>
                    </div>
                  </div>
                )}

                {/* 3rd Place */}
                {topThree[2] && (
                  <div className="text-center">
                    <div className="relative">
                      <Avatar className="w-16 h-16 mx-auto mb-2">
                        <AvatarImage src={topThree[2].avatar} alt={topThree[2].name} />
                        <AvatarFallback>{topThree[2].name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -top-2 -right-2">
                        <Medal className="w-6 h-6 text-amber-600" />
                      </div>
                    </div>
                    <h4 className="font-medium text-sm">{topThree[2].name}</h4>
                    <p className="text-xs text-muted-foreground">{topThree[2].xp} XP</p>
                    <div className="w-16 h-8 bg-amber-200 rounded-t-lg mt-2 flex items-center justify-center">
                      <span className="text-xs font-bold">3rd</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Rest of Rankings */}
        <div className="space-y-2">
          {others.map((user, index) => (
            <Card 
              key={index} 
              className={user.isCurrentUser ? 'border-primary/50 bg-primary/5' : ''}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8">
                    {getRankIcon(user.rank)}
                  </div>
                  
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-foreground">{user.name}</h4>
                      {user.isCurrentUser && (
                        <Badge variant="secondary" className="text-xs">You</Badge>
                      )}
                    </div>
                    {user.location && (
                      <p className="text-xs text-muted-foreground">{user.location}</p>
                    )}
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-1">
                      <Zap className="w-3 h-3 text-primary" />
                      <span className="font-medium text-sm">{user.xp}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <span>{user.badges} badges</span>
                      <span>{user.streak} streak</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }
}