import { MobileLayout } from "../MobileLayout";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Heart, Users, BookOpen, Sparkles, ChevronRight, Phone, Video, Mic, FileText, Clock, ExternalLink, Calendar } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";

interface VolunteerGatewayScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

export function VolunteerGatewayScreen({ 
  activeTab, 
  onTabChange, 
  onNavigate,
  userProfile 
}: VolunteerGatewayScreenProps) {
  
  const handleStartParichay = () => {
    onNavigate('volunteer-parichay');
  };

  const handleVoiceParichay = () => {
    onNavigate('volunteer-voice-bot');
  };

  const handlePhoneRequest = () => {
    toast.success("Phone call request submitted! 📞", {
      description: "Our team will contact you within 24-48 hours"
    });
  };

  const handleZoomLink = () => {
    // In production, this would open the actual Zoom link
    toast.info("Opening Zoom registration...", {
      description: "You'll be redirected to the registration page"
    });
    // window.open('https://zoom.us/meeting/register/...', '_blank');
  };

  const stats = [
    { icon: Users, label: "Active Volunteers", value: "2,450+" },
    { icon: Heart, label: "Hours Contributed", value: "15,000+" },
    { icon: BookOpen, label: "Projects Completed", value: "180+" },
  ];

  const impactStories = [
    {
      name: "Priya Sharma",
      role: "Content Translator",
      hours: "120 hrs",
      impact: "Translated 50+ Gita verses into regional languages",
      avatar: "PS"
    },
    {
      name: "Arjun Mehta",
      role: "Social Media Manager",
      hours: "80 hrs",
      impact: "Grew Instagram following by 5,000+ devotees",
      avatar: "AM"
    },
    {
      name: "Lakshmi Reddy",
      role: "Event Coordinator",
      hours: "200 hrs",
      impact: "Organized 12 virtual Satsangs with 1000+ attendees",
      avatar: "LR"
    }
  ];

  return (
    <MobileLayout
      title="Volunteer"
      onBack={() => onNavigate('menu')}
      activeTab={activeTab}
      onTabChange={onTabChange}
      showBackButton
    >
      <div className="flex-1 overflow-y-auto pb-6">
        {/* Hero Section */}
        <div 
          className="relative h-64 bg-gradient-to-br from-[#FF7B00] via-[#FF9B2D] to-[#FFB347] overflow-hidden"
          style={{ marginTop: '-1px' }}
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full bg-white blur-3xl" />
          </div>
          
          {/* Content */}
          <div className="relative h-full flex flex-col items-center justify-center text-center px-6 z-10">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 mb-4">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-white mb-2">Seva through Wisdom</h1>
            <p className="text-white/90 text-sm max-w-xs">
              Serve the world through your devotion and skills
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 -mt-8 relative z-20">
          {/* CTA Card */}
          <Card className="mb-6 shadow-lg border-0">
            <CardContent className="p-6">
              <p className="text-foreground mb-6 leading-relaxed">
                Join thousands of Gita learners offering their time, skills, and seva to spread the timeless wisdom of the Bhagavad Gita. Every contribution makes a difference.
              </p>
              
              <h4 className="text-foreground mb-4">Choose Your Parichay Method:</h4>
              
              <div className="space-y-3">
                {/* Method 1: Self-Service Form */}
                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all cursor-pointer">
                  <CardContent className="p-4" onClick={handleStartParichay}>
                    <div className="flex items-start space-x-3">
                      <div className="bg-primary/10 rounded-full p-2 mt-1">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-foreground">Fill Out Profile Form</h4>
                          <Badge variant="secondary" className="text-xs">5 min</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Complete a simple 5-step form at your own pace
                        </p>
                        <Button 
                          size="sm"
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          Start Form
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Method 2: Voice Bot */}
                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all cursor-pointer">
                  <CardContent className="p-4" onClick={handleVoiceParichay}>
                    <div className="flex items-start space-x-3">
                      <div className="bg-primary/10 rounded-full p-2 mt-1">
                        <Mic className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-foreground">Voice Bot Interview</h4>
                          <Badge variant="secondary" className="text-xs">3 min</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Quick AI-powered voice conversation to build your profile
                        </p>
                        <Button 
                          size="sm"
                          variant="outline"
                          className="w-full border-primary text-primary hover:bg-primary/5"
                        >
                          Start Voice Chat
                          <Mic className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Method 3: Phone Call Request - NEW */}
                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all cursor-pointer">
                  <CardContent className="p-4" onClick={handlePhoneRequest}>
                    <div className="flex items-start space-x-3">
                      <div className="bg-primary/10 rounded-full p-2 mt-1">
                        <Phone className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-foreground">Request a Phone Call</h4>
                          <Badge variant="outline" className="text-xs border-primary text-primary">Personal</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Get a personalized call from our team to discuss opportunities
                        </p>
                        <Button 
                          size="sm"
                          variant="outline"
                          className="w-full border-primary text-primary hover:bg-primary/5"
                        >
                          Request Callback
                          <Phone className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Method 4: Zoom Call - NEW */}
                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="bg-primary/10 rounded-full p-2 mt-1">
                        <Video className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-foreground">Join Next Parichay Satra</h4>
                          <Badge variant="outline" className="text-xs border-primary text-primary">Group</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Weekly group parichay satra with Q&A
                        </p>
                        
                        {/* Zoom Schedule Info */}
                        <div className="bg-accent rounded-lg p-3 mb-3">
                          <div className="flex items-start space-x-2 mb-2">
                            <Calendar className="w-4 h-4 text-primary mt-0.5" />
                            <div className="text-sm">
                              <div className="text-foreground font-medium">Next Session</div>
                              <div className="text-muted-foreground">Every Saturday, 10:00 AM IST</div>
                            </div>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Clock className="w-4 h-4 text-primary mt-0.5" />
                            <div className="text-sm">
                              <div className="text-foreground font-medium">Duration</div>
                              <div className="text-muted-foreground">45 minutes (Group session)</div>
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          size="sm"
                          variant="outline"
                          className="w-full border-primary text-primary hover:bg-primary/5"
                          onClick={handleZoomLink}
                        >
                          Join Parichay Satra
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-card px-2 text-muted-foreground">or</span>
                </div>
              </div>
              
              <Button 
                variant="outline"
                className="w-full border-2 border-primary/30 text-primary hover:bg-primary/5"
                onClick={() => {/* Scroll to learn more section */}}
              >
                Learn More About Volunteering
              </Button>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {stats.map((stat, index) => (
              <Card key={index} className="border-0 bg-accent">
                <CardContent className="p-4 text-center">
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-xs text-muted-foreground mb-1">{stat.label}</div>
                  <div className="font-semibold text-foreground">{stat.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Why Volunteer */}
          <div className="mb-6">
            <h3 className="text-foreground mb-4">Why Volunteer with LearnGita?</h3>
            
            <div className="space-y-3">
              {[
                {
                  icon: Heart,
                  title: "Practice Karma Yoga",
                  description: "Serve selflessly, as taught in the Gita"
                },
                {
                  icon: Users,
                  title: "Build Community",
                  description: "Connect with like-minded devotees globally"
                },
                {
                  icon: BookOpen,
                  title: "Deepen Your Learning",
                  description: "Teaching is the best way to learn"
                },
                {
                  icon: Sparkles,
                  title: "Earn Recognition",
                  description: "Certificates, badges, and leaderboard status"
                }
              ].map((item, index) => (
                <Card key={index} className="border-l-4 border-l-primary">
                  <CardContent className="p-4 flex items-start space-x-3">
                    <div className="bg-accent rounded-full p-2 mt-1">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-foreground mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Impact Stories */}
          <div className="mb-6">
            <h3 className="text-foreground mb-4">Volunteer Impact Stories</h3>
            
            <div className="space-y-3">
              {impactStories.map((story, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                        {story.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-foreground">{story.name}</h4>
                        <div className="flex items-center space-x-2 text-sm">
                          <span className="text-muted-foreground">{story.role}</span>
                          <span className="text-primary">• {story.hours}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground italic">
                      "{story.impact}"
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <Card className="bg-gradient-to-br from-primary/10 to-accent border-primary/20">
            <CardContent className="p-6 text-center">
              <Sparkles className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="text-foreground mb-2">Ready to Begin Your Seva?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                It only takes 5 minutes to create your volunteer profile
              </p>
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={handleStartParichay}
              >
                Start Your Volunteer Journey 🙏
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </MobileLayout>
  );
}
