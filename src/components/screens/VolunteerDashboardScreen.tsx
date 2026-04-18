import { MobileLayout } from "../MobileLayout";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  Edit3, 
  Calendar, 
  Award, 
  Clock, 
  Target,
  TrendingUp,
  Users,
  Heart,
  ChevronRight,
  CheckCircle2
} from "lucide-react";

interface VolunteerDashboardScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

export function VolunteerDashboardScreen({ 
  activeTab, 
  onTabChange, 
  onNavigate,
  userProfile 
}: VolunteerDashboardScreenProps) {
  
  const volunteerName = userProfile?.full_name || "Devotee";
  
  // Mock volunteer data - in production, fetch from database
  const volunteerProfile = {
    profileCompletion: 85,
    hoursThisWeek: 3.5,
    totalHoursAvailable: 5,
    skills: ["Content Writing", "Social Media", "Graphic Design"],
    stats: {
      hoursServed: 127,
      projectsCompleted: 8,
      certificatesEarned: 3
    },
    currentProjects: [
      {
        title: "Social Media Content Calendar",
        role: "Content Creator",
        progress: 60,
        deadline: "Dec 15, 2024"
      },
      {
        title: "Gita Verse Graphics Campaign",
        role: "Graphic Designer",
        progress: 30,
        deadline: "Dec 20, 2024"
      }
    ],
    recentActivity: [
      {
        action: "Completed task",
        project: "Instagram Post Series",
        time: "2 hours ago",
        xp: "+50 XP"
      },
      {
        action: "Joined project",
        project: "Newsletter Translation",
        time: "1 day ago",
        xp: ""
      }
    ]
  };

  const profileCompletion = volunteerProfile.profileCompletion;
  const missingItems = [
    profileCompletion < 100 && "Add profile photo",
    profileCompletion < 90 && "Complete bio section",
    profileCompletion < 85 && "Add LinkedIn profile"
  ].filter(Boolean);

  return (
    <MobileLayout
      title="Volunteer Dashboard"
      onBack={() => onNavigate('volunteer-gateway')}
      activeTab={activeTab}
      onTabChange={onTabChange}
      showBackButton
    >
      <div className="flex-1 overflow-y-auto pb-6">
        {/* Welcome Header */}
        <div className="bg-gradient-to-br from-primary/10 to-accent px-4 py-6">
          <h2 className="text-foreground mb-1">Welcome, {volunteerName} 🙏</h2>
          <p className="text-sm text-muted-foreground">
            Your Seva journey continues here
          </p>
        </div>

        <div className="px-4 space-y-4 mt-4">
          {/* Profile Completion */}
          {profileCompletion < 100 && (
            <Card className="border-2 border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-foreground mb-1">Complete Your Profile</h4>
                    <p className="text-xs text-muted-foreground">
                      Unlock more opportunities
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-primary"
                    onClick={() => onNavigate('volunteer-parichay')}
                  >
                    <Edit3 className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                </div>

                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Progress</span>
                    <span className="text-sm font-medium text-primary">{profileCompletion}%</span>
                  </div>
                  <Progress value={profileCompletion} className="h-2" />
                </div>

                {missingItems.length > 0 && (
                  <div className="space-y-1">
                    {missingItems.map((item, index) => (
                      <div key={index} className="flex items-center text-xs text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* This Week's Hours */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-foreground">This Week's Hours</h4>
                <Clock className="w-5 h-5 text-muted-foreground" />
              </div>

              <div className="flex items-end space-x-2 mb-3">
                <span className="text-3xl font-bold text-foreground">
                  {volunteerProfile.hoursThisWeek}
                </span>
                <span className="text-muted-foreground mb-1">
                  / {volunteerProfile.totalHoursAvailable} hours
                </span>
              </div>

              <Progress 
                value={(volunteerProfile.hoursThisWeek / volunteerProfile.totalHoursAvailable) * 100} 
                className="h-2"
              />
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-foreground">Your Skills</h4>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-primary h-auto p-0"
                  onClick={() => onNavigate('volunteer-parichay')}
                >
                  Edit
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {volunteerProfile.skills.map((skill, index) => (
                  <Badge
                    key={index}
                    className="bg-primary text-primary-foreground"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Impact Stats */}
          <div>
            <h3 className="text-foreground mb-3 px-1">Impact Stats</h3>
            <div className="grid grid-cols-3 gap-3">
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">
                    {volunteerProfile.stats.hoursServed}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Hours Served
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Target className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">
                    {volunteerProfile.stats.projectsCompleted}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Projects
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Award className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">
                    {volunteerProfile.stats.certificatesEarned}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Certificates
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Current Projects */}
          <div>
            <h3 className="text-foreground mb-3 px-1">Current Projects</h3>
            <div className="space-y-3">
              {volunteerProfile.currentProjects.map((project, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="text-foreground mb-1">{project.title}</h4>
                        <p className="text-xs text-muted-foreground">{project.role}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {project.progress}%
                      </Badge>
                    </div>

                    <Progress value={project.progress} className="h-1.5 mb-2" />

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        Due: {project.deadline}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-primary h-auto p-0"
                      >
                        View Details
                        <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h3 className="text-foreground mb-3 px-1">Recent Activity</h3>
            <Card>
              <CardContent className="p-4 space-y-3">
                {volunteerProfile.recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-3 ${
                      index !== volunteerProfile.recentActivity.length - 1
                        ? 'pb-3 border-b'
                        : ''
                    }`}
                  >
                    <div className="bg-accent rounded-full p-2 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-foreground">{activity.action}</span>
                        {activity.xp && (
                          <Badge variant="outline" className="text-xs text-success border-success">
                            {activity.xp}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{activity.project}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* CTA to Opportunities */}
          <Card className="bg-gradient-to-br from-primary/10 to-accent border-primary/20">
            <CardContent className="p-6 text-center">
              <Heart className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="text-foreground mb-2">Ready for More Seva?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Explore new volunteer opportunities and make an impact
              </p>
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => onNavigate('volunteer-opportunities')}
              >
                Browse Opportunities
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </MobileLayout>
  );
}
