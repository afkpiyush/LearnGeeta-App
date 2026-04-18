import { useState, useEffect } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  User,
  Settings,
  Award,
  FileText,
  Users,
  UserPlus,
  Share2,
  Edit,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  Languages,
  ChevronRight,
  Download,
  ExternalLink
} from "lucide-react";
import { getUserClasses, getUserFriends, getUserAccounts } from "../../utils/database";

interface MyAccountScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
  userStats?: any;
  onLogout?: () => void;
}

export function MyAccountScreen({ onBack, onNavigate, userProfile: userData, userStats, onLogout }: MyAccountScreenProps) {
  console.log('[MyAccountScreen] 👤 Rendering with userData:', userData?.full_name);
  
  const [showPersonalInfo, setShowPersonalInfo] = useState(true);
  const [myClasses, setMyClasses] = useState<any[]>([]);
  const [friends, setFriends] = useState<any[]>([]);
  const [alternateAccounts, setAlternateAccounts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch user data from database
  useEffect(() => {
    const fetchData = async () => {
      console.log('[MyAccountScreen] 📡 Fetching user data...');
      setIsLoading(true);

      try {
        // Fetch classes
        if (userData?.profile_id) {
          console.log('[MyAccountScreen] 📚 Fetching classes for profile:', userData.profile_id);
          const classesData = await getUserClasses(userData.profile_id);
          const transformedClasses = classesData.map((enrollment: any) => ({
            id: enrollment.batch_id,
            title: enrollment.class_batches?.level_name || 'Class',
            teacher: enrollment.class_batches?.users?.full_name || 'Teacher',
            progress: enrollment.progress_percent || 0,
            status: enrollment.status
          }));
          setMyClasses(transformedClasses);
          console.log('[MyAccountScreen] ✅ Loaded', transformedClasses.length, 'classes');
        }

        // Fetch friends
        if (userData?.user_id) {
          console.log('[MyAccountScreen] 👥 Fetching friends for user:', userData.user_id);
          const friendsData = await getUserFriends(userData.user_id);
          setFriends(friendsData);
          console.log('[MyAccountScreen] ✅ Loaded', friendsData.length, 'friends');
        }

        // Fetch alternate accounts
        if (userData?.user_id) {
          console.log('[MyAccountScreen] 🔄 Fetching accounts for user:', userData.user_id);
          const accountsData = await getUserAccounts(userData.user_id);
          setAlternateAccounts(accountsData);
          console.log('[MyAccountScreen] ✅ Loaded', accountsData.length, 'accounts');
        }
      } catch (error) {
        console.error('[MyAccountScreen] ❌ Error fetching data:', error);
      } finally {
        setIsLoading(false);
        console.log('[MyAccountScreen] 🏁 Data loading complete');
      }
    };

    fetchData();
  }, [userData]);

  // Use real user data or fallback
  const userProfile = {
    name: userData?.full_name || "Spiritual Seeker",
    prn: userData?.prn || "Not Set",
    email: userData?.email || "Not Set",
    phone: userData?.phone || "Not Set",
    location: "Mumbai, Maharashtra, India",
    timezone: userData?.timezone || "IST (UTC+5:30)",
    language: userData?.language || "English",
    joinDate: userData?.created_at ? new Date(userData.created_at).toLocaleDateString() : "Recently",
    avatar: userData?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(userData?.full_name || 'User')}&background=F57C00&color=fff`,
    level: Math.floor((userStats?.totalXP || 0) / 500) + 1,
    xp: userStats?.totalXP || 0,
    streak: userStats?.currentStreak || 0,
    badges: userStats?.badgeCount || 0,
    certificates: 0
  };

  return (
    <MobileLayout
      title="My Account"
      showBack
      onBack={onBack}
      showBottomNav={false}
      userProfile={userData}
    >
      <div className="space-y-6 pb-4">
        {/* Profile Header */}
        <div className="px-4 pt-4">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/5">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <Avatar className="w-20 h-20 ring-4 ring-white shadow-lg">
                  <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
                  <AvatarFallback className="text-lg font-bold">
                    {userProfile.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-foreground">{userProfile.name}</h2>
                  <p className="text-sm text-muted-foreground mb-2">PRN: {userProfile.prn}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <Badge className="bg-primary text-primary-foreground">
                      Level {userProfile.level}
                    </Badge>
                    <span className="text-muted-foreground">{userProfile.xp} XP</span>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" onClick={() => onNavigate('edit-profile')}>
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-lg font-bold text-foreground">{userProfile.streak}</p>
                  <p className="text-xs text-muted-foreground">Day Streak</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">{userProfile.badges}</p>
                  <p className="text-xs text-muted-foreground">Badges</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">{userProfile.certificates}</p>
                  <p className="text-xs text-muted-foreground">Certificates</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Personal Information */}
        <div className="px-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Personal Information</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowPersonalInfo(!showPersonalInfo)}
                >
                  {showPersonalInfo ? 'Hide' : 'Show'}
                </Button>
              </div>
            </CardHeader>
            
            {showPersonalInfo && (
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{userProfile.email}</p>
                    <p className="text-xs text-muted-foreground">Email Address</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{userProfile.phone}</p>
                    <p className="text-xs text-muted-foreground">Phone Number</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{userProfile.location}</p>
                    <p className="text-xs text-muted-foreground">Location</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{userProfile.timezone}</p>
                    <p className="text-xs text-muted-foreground">Timezone</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Languages className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{userProfile.language}</p>
                    <p className="text-xs text-muted-foreground">Languages</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{userProfile.joinDate}</p>
                    <p className="text-xs text-muted-foreground">Member Since</p>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        </div>

        {/* Badges Preview */}
        <div className="px-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Achievements</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onNavigate('badges')}
                >
                  View All <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground">Badge {index + 1}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certificates */}
        <div className="px-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Certificates</CardTitle>
                <Badge variant="secondary">{userProfile.certificates} earned</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Chapter 2 Completion</p>
                    <p className="text-sm text-muted-foreground">Issued March 2024</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* My Classes */}
        <div className="px-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">My Classes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {myClasses.map((cls) => (
                <div key={cls.id} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">{cls.title}</h4>
                    <p className="text-sm text-muted-foreground">{cls.teacher}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="w-20 bg-muted rounded-full h-1">
                        <div 
                          className="bg-primary h-1 rounded-full" 
                          style={{ width: `${cls.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{cls.progress}%</span>
                    </div>
                  </div>
                  <Badge variant={cls.status === 'active' ? 'default' : 'secondary'}>
                    {cls.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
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
              Share Profile
            </Button>
          </div>
        </div>

        {/* Account Management */}
        <div className="px-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Account Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Switch Account</p>
                  <p className="text-sm text-muted-foreground">{alternateAccounts.length} linked accounts</p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onNavigate('switch-profile')}
                >
                  Manage <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              
              <div className="flex space-x-3">
                {alternateAccounts.map((account) => (
                  <div key={account.id} className="text-center">
                    <Avatar className="w-10 h-10 mx-auto mb-1">
                      <AvatarImage src={account.avatar} alt={account.name} />
                      <AvatarFallback className="text-xs">
                        {account.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <p className="text-xs text-muted-foreground">{account.name}</p>
                  </div>
                ))}
                <div className="text-center">
                  <button 
                    className="w-10 h-10 border-2 border-dashed border-muted-foreground rounded-full flex items-center justify-center mx-auto mb-1"
                    onClick={() => onNavigate('manage-accounts')}
                  >
                    <UserPlus className="w-4 h-4 text-muted-foreground" />
                  </button>
                  <p className="text-xs text-muted-foreground">Add</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* My Friends */}
        <div className="px-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">My Friends</CardTitle>
                <Badge variant="secondary">{friends.length} friends</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-3">
                {friends.map((friend) => (
                  <div key={friend.id} className="text-center">
                    <div className="relative">
                      <Avatar className="w-12 h-12 mx-auto mb-1">
                        <AvatarImage src={friend.avatar} alt={friend.name} />
                        <AvatarFallback className="text-xs">
                          {friend.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`absolute -bottom-1 right-0 w-3 h-3 rounded-full border-2 border-white ${
                        friend.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                    </div>
                    <p className="text-xs font-medium text-foreground truncate">{friend.name.split(' ')[0]}</p>
                    <p className="text-xs text-muted-foreground">Lvl {friend.level}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Logout Button */}
        {onLogout && (
          <div className="px-4 pb-6">
            <Button
              variant="outline"
              className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
              onClick={onLogout}
            >
              Logout
            </Button>
          </div>
        )}
      </div>
    </MobileLayout>
  );
}