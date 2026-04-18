import { useEffect, useState } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  Bell, 
  Calendar, 
  MessageCircle,
  Award,
  Users,
  Play,
  Book,
  Heart,
  Gift,
  ChevronRight,
  Clock,
  Trash2
} from "lucide-react";
import { getUserNotifications } from "../../utils/database";

interface NotificationsScreenProps {
  onBack: () => void;
  userProfile?: any;
}

export function NotificationsScreen({ onBack, userProfile }: NotificationsScreenProps) {
  console.log('[NotificationsScreen] 🔔 Rendering for user:', userProfile?.full_name);
  
  const [notificationsList, setNotificationsList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      console.log('[NotificationsScreen] 📡 Fetching notifications...');
      setIsLoading(true);

      try {
        const data = await getUserNotifications(userProfile?.profile_id || '');
        setNotificationsList(data);
        console.log('[NotificationsScreen] ✅ Loaded', data.length, 'notifications');
      } catch (error) {
        console.error('[NotificationsScreen] ❌ Error fetching notifications:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNotifications();
  }, [userProfile]);

  // Helper function to format time ago
  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    return `${diffDays}d`;
  };

  // Helper function to group notifications by time
  const groupNotificationsByTime = (notifications: any[]) => {
    const now = new Date();
    const today: any[] = [];
    const yesterday: any[] = [];
    const thisWeek: any[] = [];

    notifications.forEach(notification => {
      const notifDate = new Date(notification.created_at);
      const diffTime = Math.abs(now.getTime() - notifDate.getTime());
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      // Add icon based on type
      const iconMap: any = {
        class: Calendar,
        achievement: Award,
        social: Heart,
        reminder: Clock,
        community: Users,
        system: Play,
        message: MessageCircle,
        reward: Gift
      };

      const mappedNotification = {
        ...notification,
        id: notification.notification_id || notification.id,
        icon: iconMap[notification.type] || Bell,
        isUnread: !notification.is_read,
        time: notification.time || formatTimeAgo(notification.created_at)
      };

      if (diffDays === 0) {
        today.push(mappedNotification);
      } else if (diffDays === 1) {
        yesterday.push(mappedNotification);
      } else if (diffDays <= 7) {
        thisWeek.push(mappedNotification);
      }
    });

    return { today, yesterday, thisWeek };
  };

  const notifications = groupNotificationsByTime(notificationsList);

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "class": return "text-blue-500";
      case "achievement": return "text-yellow-500";
      case "social": return "text-pink-500";
      case "reminder": return "text-orange-500";
      case "community": return "text-green-500";
      case "system": return "text-purple-500";
      case "reward": return "text-red-500";
      default: return "text-gray-500";
    }
  };

  const renderNotificationGroup = (title: string, notifications: any[]) => {
    if (!notifications || notifications.length === 0) return null;
    
    return (
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground px-4">{title}</h3>
        <div className="space-y-2">
          {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <Card key={notification.id} className={`mx-4 ${notification.isUnread ? 'border-primary/50 bg-primary/5' : ''}`}>
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  {/* Avatar or Icon */}
                  <div className="flex-shrink-0">
                    {notification.avatar ? (
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={notification.avatar} alt="Avatar" />
                        <AvatarFallback>
                          <Icon className="w-5 h-5" />
                        </AvatarFallback>
                      </Avatar>
                    ) : (
                      <div className={`w-10 h-10 rounded-full bg-accent flex items-center justify-center ${getNotificationColor(notification.type)}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className={`font-medium text-sm ${notification.isUnread ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {notification.title}
                      </h4>
                      <div className="flex items-center space-x-2">
                        {notification.isUnread && (
                          <div className="w-2 h-2 bg-primary rounded-full" />
                        )}
                        <span className="text-xs text-muted-foreground">{notification.time || 'Now'}</span>
                      </div>
                    </div>
                    
                    {(notification.message || notification.subtitle) && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {notification.message || notification.subtitle}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between">
                      {(notification.actionText || notification.action_link) && (
                        <Button 
                          size="sm" 
                          variant={notification.isUnread ? "default" : "outline"}
                          className="text-xs"
                        >
                          {notification.actionText || 'View'}
                          <ChevronRight className="w-3 h-3 ml-1" />
                        </Button>
                      )}
                      
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <Trash2 className="w-4 h-4" />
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
  );
  };

  const unreadCount = [...notifications.today, ...notifications.yesterday].filter(n => n.isUnread).length;

  return (
    <MobileLayout
      title={`Notifications ${unreadCount > 0 ? `(${unreadCount})` : ''}`}
      showBack
      onBack={onBack}
      showBottomNav={false}
    >
      <div className="space-y-6 pb-4">
        {/* Header Actions */}
        <div className="px-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Updates & Activity</h2>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                Mark All Read
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
        
        {/* Notifications */}
        {renderNotificationGroup("Today", notifications.today)}
        {renderNotificationGroup("Yesterday", notifications.yesterday)}
        
        {/* Empty State for older notifications */}
        <div className="px-4">
          <Card className="border-dashed">
            <CardContent className="p-6 text-center">
              <Bell className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-medium text-foreground mb-2">You're all caught up!</h3>
              <p className="text-sm text-muted-foreground">
                No older notifications to show. Keep up with your spiritual journey!
              </p>
            </CardContent>
          </Card>
        </div>
        
        {/* Notification Settings */}
        <div className="px-4">
          <Card className="bg-accent/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-foreground">Notification Settings</h4>
                  <p className="text-sm text-muted-foreground">Customize your alerts and reminders</p>
                </div>
                <Button variant="outline" size="sm">
                  Manage
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MobileLayout>
  );
}