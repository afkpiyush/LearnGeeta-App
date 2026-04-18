import { MobileLayout } from "../MobileLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Award,
  Trophy,
  Star,
  Crown,
  Target,
  Flame,
  BookOpen,
  Clock,
  Users,
  Heart,
  Share2,
  Download,
  Lock,
  Calendar,
  FileText
} from "lucide-react";

interface BadgesScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function BadgesScreen({ onBack, onNavigate }: BadgesScreenProps) {
  const earnedBadges = [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first shloka reading",
      icon: BookOpen,
      color: "bg-blue-500",
      earnedDate: "March 15, 2024",
      rarity: "common",
      category: "learning"
    },
    {
      id: 2,
      title: "Seven Day Warrior",
      description: "Maintain a 7-day meditation streak",
      icon: Flame,
      color: "bg-orange-500",
      earnedDate: "March 22, 2024",
      rarity: "uncommon",
      category: "meditation"
    },
    {
      id: 3,
      title: "Chapter Master",
      description: "Complete an entire Gita chapter",
      icon: Crown,
      color: "bg-yellow-500",
      earnedDate: "April 10, 2024",
      rarity: "rare",
      category: "learning"
    },
    {
      id: 4,
      title: "Community Helper",
      description: "Help 10 fellow learners in discussions",
      icon: Users,
      color: "bg-green-500",
      earnedDate: "April 18, 2024",
      rarity: "uncommon",
      category: "community"
    },
    {
      id: 5,
      title: "Knowledge Seeker",
      description: "Read 50 shlokas with translation",
      icon: Target,
      color: "bg-purple-500",
      earnedDate: "May 2, 2024",
      rarity: "rare",
      category: "learning"
    },
    {
      id: 6,
      title: "Meditation Master",
      description: "Complete 100 hours of meditation",
      icon: Clock,
      color: "bg-indigo-500",
      earnedDate: "May 15, 2024",
      rarity: "epic",
      category: "meditation"
    },
    {
      id: 7,
      title: "Devoted Student",
      description: "Attend 20 live classes",
      icon: Heart,
      color: "bg-pink-500",
      earnedDate: "May 28, 2024",
      rarity: "rare",
      category: "classes"
    }
  ];

  const upcomingBadges = [
    {
      id: 8,
      title: "Sanskrit Scholar",
      description: "Learn 100 Sanskrit words",
      icon: BookOpen,
      color: "bg-gray-400",
      progress: 73,
      target: 100,
      rarity: "epic",
      category: "learning"
    },
    {
      id: 9,
      title: "Spiritual Guide",
      description: "Guide 25 new members",
      icon: Users,
      color: "bg-gray-400",
      progress: 12,
      target: 25,
      rarity: "legendary",
      category: "community"
    },
    {
      id: 10,
      title: "Consistent Learner",
      description: "Maintain 30-day study streak",
      icon: Flame,
      color: "bg-gray-400",
      progress: 18,
      target: 30,
      rarity: "rare",
      category: "learning"
    },
    {
      id: 11,
      title: "Gita Master",
      description: "Complete all 18 chapters",
      icon: Crown,
      color: "bg-gray-400",
      progress: 2,
      target: 18,
      rarity: "legendary",
      category: "learning"
    }
  ];

  const certificates = [
    {
      id: 1,
      title: "Chapter 2 Completion Certificate",
      description: "Successfully completed study of Sankhya Yoga",
      issueDate: "April 10, 2024",
      validUntil: "Lifetime",
      credentialId: "LG-CH2-2024-001234",
      skills: ["Karma Yoga", "Self-Realization", "Duty"]
    },
    {
      id: 2,
      title: "Meditation Fundamentals Certificate",
      description: "Completed 4-week meditation course",
      issueDate: "May 15, 2024",
      validUntil: "Lifetime",
      credentialId: "LG-MED-2024-001235",
      skills: ["Mindfulness", "Breath Control", "Inner Peace"]
    },
    {
      id: 3,
      title: "Sanskrit Basics Certificate",
      description: "Foundation course in Sanskrit pronunciation",
      issueDate: "May 28, 2024",
      validUntil: "Lifetime",
      credentialId: "LG-SAN-2024-001236",
      skills: ["Sanskrit Reading", "Pronunciation", "Devanagari"]
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common": return "text-gray-600 bg-gray-100";
      case "uncommon": return "text-green-600 bg-green-100";
      case "rare": return "text-blue-600 bg-blue-100";
      case "epic": return "text-purple-600 bg-purple-100";
      case "legendary": return "text-yellow-600 bg-yellow-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "learning": return BookOpen;
      case "meditation": return Clock;
      case "community": return Users;
      case "classes": return Calendar;
      default: return Award;
    }
  };

  return (
    <MobileLayout
      title="Badges & Certificates"
      showBack
      onBack={onBack}
      showBottomNav={false}
    >
      <div className="space-y-6 pb-4">
        {/* Overview Stats */}
        <div className="px-4 pt-4">
          <div className="grid grid-cols-3 gap-3">
            <Card className="text-center">
              <CardContent className="p-4">
                <Trophy className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-xl font-bold text-foreground">{earnedBadges.length}</p>
                <p className="text-sm text-muted-foreground">Badges Earned</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-4">
                <FileText className="w-8 h-8 text-secondary mx-auto mb-2" />
                <p className="text-xl font-bold text-foreground">{certificates.length}</p>
                <p className="text-sm text-muted-foreground">Certificates</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-4">
                <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <p className="text-xl font-bold text-foreground">85%</p>
                <p className="text-sm text-muted-foreground">Completion</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4">
          <Tabs defaultValue="earned" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="earned">Earned</TabsTrigger>
              <TabsTrigger value="upcoming">Progress</TabsTrigger>
              <TabsTrigger value="certificates">Certificates</TabsTrigger>
            </TabsList>
            
            <TabsContent value="earned" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Your Achievements</h3>
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share All
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {earnedBadges.map((badge) => {
                    const Icon = badge.icon;
                    return (
                      <Card key={badge.id} className="relative overflow-hidden">
                        <CardContent className="p-4 text-center">
                          <div className={`w-16 h-16 ${badge.color} rounded-full mx-auto mb-3 flex items-center justify-center shadow-lg`}>
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          
                          <h4 className="font-medium text-foreground mb-1">{badge.title}</h4>
                          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                            {badge.description}
                          </p>
                          
                          <Badge className={`text-xs ${getRarityColor(badge.rarity)}`}>
                            {badge.rarity}
                          </Badge>
                          
                          <p className="text-xs text-muted-foreground mt-2">
                            Earned {badge.earnedDate}
                          </p>
                          
                          {/* Shine effect for rare badges */}
                          {badge.rarity === 'epic' || badge.rarity === 'legendary' ? (
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-pulse" />
                          ) : null}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="upcoming" className="mt-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">In Progress</h3>
                
                <div className="space-y-3">
                  {upcomingBadges.map((badge) => {
                    const Icon = badge.icon;
                    const progressPercentage = (badge.progress / badge.target) * 100;
                    
                    return (
                      <Card key={badge.id}>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className={`w-12 h-12 ${badge.color} rounded-full flex items-center justify-center relative`}>
                              <Icon className="w-6 h-6 text-white" />
                              <Lock className="absolute -bottom-1 -right-1 w-4 h-4 bg-gray-600 text-white rounded-full p-0.5" />
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <h4 className="font-medium text-foreground">{badge.title}</h4>
                                <Badge className={`text-xs ${getRarityColor(badge.rarity)}`}>
                                  {badge.rarity}
                                </Badge>
                              </div>
                              
                              <p className="text-sm text-muted-foreground mb-2">
                                {badge.description}
                              </p>
                              
                              <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">Progress</span>
                                  <span className="font-medium">{badge.progress}/{badge.target}</span>
                                </div>
                                <Progress value={progressPercentage} className="h-2" />
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="certificates" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Certificates</h3>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download All
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {certificates.map((certificate) => (
                    <Card key={certificate.id} className="border-l-4 border-l-primary">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground mb-1">
                              {certificate.title}
                            </h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {certificate.description}
                            </p>
                            
                            <div className="space-y-1 text-xs text-muted-foreground">
                              <p>Issued: {certificate.issueDate}</p>
                              <p>Valid: {certificate.validUntil}</p>
                              <p>ID: {certificate.credentialId}</p>
                            </div>
                          </div>
                          
                          <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                            <FileText className="w-8 h-8 text-primary" />
                          </div>
                        </div>
                        
                        <div className="mb-3">
                          <p className="text-xs text-muted-foreground mb-2">Skills Demonstrated:</p>
                          <div className="flex flex-wrap gap-1">
                            {certificate.skills.map((skill, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="flex-1">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            <Share2 className="w-4 h-4 mr-2" />
                            Share
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MobileLayout>
  );
}