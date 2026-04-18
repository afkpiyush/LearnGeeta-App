import { useState } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Users,
  Video,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Bell,
  ExternalLink
} from "lucide-react";
import type { UserProfile } from "../../utils/auth";

interface CalendarScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile: UserProfile | null;
}

export function CalendarScreen({ activeTab, onTabChange, onNavigate, userProfile }: CalendarScreenProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [filterType, setFilterType] = useState("all");

  const events = [
    {
      id: 1,
      title: "Chapter 4 Discussion",
      time: "6:00 AM - 7:00 AM",
      type: "class",
      format: "online",
      teacher: "Dr. Ashu Goyal ji",
      participants: 45,
      date: new Date(2024, 10, 15),
      status: "confirmed",
      description: "Deep dive into the Yoga of Wisdom"
    },
    {
      id: 2,
      title: "Morning Meditation",
      time: "6:30 AM - 7:00 AM",
      type: "practice",
      format: "online",
      teacher: "Guided Session",
      participants: 78,
      date: new Date(2024, 10, 15),
      status: "confirmed",
      description: "Guided meditation with Om chanting"
    },
    {
      id: 3,
      title: "Weekend Workshop: Dharma in Daily Life",
      time: "10:00 AM - 4:00 PM",
      type: "workshop",
      format: "hybrid",
      teacher: "Prof. Anjali Gupta",
      participants: 120,
      date: new Date(2024, 10, 16),
      status: "registration-open",
      location: "Mumbai Community Center",
      description: "Practical application of Gita teachings in modern life"
    },
    {
      id: 4,
      title: "Sanskrit Pronunciation Class",
      time: "7:30 PM - 8:30 PM",
      type: "class",
      format: "online",
      teacher: "Dr. Sanjay Malpani ji",
      participants: 32,
      date: new Date(2024, 10, 17),
      status: "confirmed",
      description: "Learn proper Sanskrit pronunciation"
    },
    {
      id: 5,
      title: "Community Volunteer Day",
      time: "9:00 AM - 2:00 PM",
      type: "community",
      format: "in-person",
      participants: 56,
      date: new Date(2024, 10, 18),
      status: "registration-open",
      location: "Local Orphanage",
      description: "Service project: Teaching kids basic values"
    }
  ];

  // Get events for selected date
  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      event.date.toDateString() === date.toDateString() &&
      (filterType === "all" || event.format === filterType)
    );
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "class": return "bg-blue-500";
      case "practice": return "bg-green-500";
      case "workshop": return "bg-purple-500";
      case "community": return "bg-orange-500";
      default: return "bg-gray-500";
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "class": return CalendarIcon;
      case "practice": return Clock;
      case "workshop": return Users;
      case "community": return Users;
      default: return CalendarIcon;
    }
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const calendarDays = generateCalendarDays();
  const todaysEvents = getEventsForDate(selectedDate);

  return (
    <MobileLayout
      title="Calendar"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
    >
      <div className="space-y-6 pb-4">
        {/* Calendar Header */}
        <div className="px-4 pt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  const prev = new Date(currentMonth);
                  prev.setMonth(prev.getMonth() - 1);
                  setCurrentMonth(prev);
                }}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              
              <h2 className="text-lg font-semibold">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h2>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  const next = new Date(currentMonth);
                  next.setMonth(next.getMonth() + 1);
                  setCurrentMonth(next);
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            
            <Button size="sm" onClick={() => onNavigate('event-create')}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {/* Filter */}
          <div className="flex items-center space-x-3 mb-4">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Filter events" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Events</SelectItem>
                <SelectItem value="online">Online Only</SelectItem>
                <SelectItem value="in-person">In-Person Only</SelectItem>
                <SelectItem value="hybrid">Hybrid Events</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="px-4">
          <Card>
            <CardContent className="p-4">
              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map(day => (
                  <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((date, index) => {
                  const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
                  const isToday = date.toDateString() === new Date().toDateString();
                  const isSelected = date.toDateString() === selectedDate.toDateString();
                  const dayEvents = getEventsForDate(date);
                  
                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedDate(date)}
                      className={`
                        aspect-square p-1 text-xs rounded-lg relative transition-colors
                        ${isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'}
                        ${isToday ? 'bg-primary text-primary-foreground font-bold' : ''}
                        ${isSelected && !isToday ? 'bg-accent' : ''}
                        ${!isSelected && !isToday ? 'hover:bg-accent/50' : ''}
                      `}
                    >
                      <span>{date.getDate()}</span>
                      {dayEvents.length > 0 && (
                        <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 flex space-x-0.5">
                          {dayEvents.slice(0, 3).map((event, i) => (
                            <div 
                              key={i} 
                              className={`w-1 h-1 rounded-full ${getEventTypeColor(event.type)}`}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Selected Date Events */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">
              {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
            <Badge variant="secondary">
              {todaysEvents.length} events
            </Badge>
          </div>
          
          {todaysEvents.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="p-6 text-center">
                <CalendarIcon className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                <h4 className="font-medium text-foreground mb-2">No events today</h4>
                <p className="text-sm text-muted-foreground">
                  Enjoy your free time or practice self-study
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {todaysEvents.map((event) => {
                const Icon = getEventTypeIcon(event.type);
                return (
                  <Card key={event.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getEventTypeColor(event.type)}`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-medium text-foreground">{event.title}</h4>
                              <p className="text-sm text-muted-foreground">{event.description}</p>
                            </div>
                            <div className="flex space-x-1">
                              <Badge 
                                variant={event.status === 'confirmed' ? 'default' : 'outline'}
                                className="text-xs"
                              >
                                {event.status === 'confirmed' ? 'Confirmed' : 'Open'}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Clock className="w-4 h-4 mr-2" />
                              {event.time}
                            </div>
                            
                            {event.teacher && (
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Users className="w-4 h-4 mr-2" />
                                {event.teacher} • {event.participants} participants
                              </div>
                            )}
                            
                            <div className="flex items-center text-sm text-muted-foreground">
                              {event.format === 'online' ? (
                                <Video className="w-4 h-4 mr-2" />
                              ) : (
                                <MapPin className="w-4 h-4 mr-2" />
                              )}
                              {event.format === 'online' ? 'Online Event' : event.location}
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between mt-4">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => onNavigate('event-detail')}
                            >
                              View Details
                            </Button>
                            
                            <div className="flex space-x-2">
                              {event.status === 'confirmed' ? (
                                <Button size="sm">
                                  {event.format === 'online' ? 'Join Online' : 'Check In'}
                                  <ExternalLink className="w-3 h-3 ml-1" />
                                </Button>
                              ) : (
                                <Button size="sm">
                                  Register
                                </Button>
                              )}
                              
                              <Button variant="outline" size="sm">
                                <Bell className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}