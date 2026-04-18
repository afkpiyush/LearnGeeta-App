import { useState, useEffect } from "react";
import { MobileLayout } from "../MobileLayout";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { ChevronRight, Mic, CheckCircle2, Upload } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface VolunteerParichayScreenProps {
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

type Step = 1 | 2 | 3 | 4 | 5;

interface ProfileData {
  aboutYou: string;
  hoursPerWeek: string;
  skills: string[];
  hasInfluence: string;
  linkedInResume: string;
}

export function VolunteerParichayScreen({ 
  onNavigate,
  userProfile 
}: VolunteerParichayScreenProps) {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [profileData, setProfileData] = useState<ProfileData>({
    aboutYou: '',
    hoursPerWeek: '',
    skills: [],
    hasInfluence: '',
    linkedInResume: ''
  });

  const totalSteps = 5;
  const progress = (currentStep / totalSteps) * 100;

  // Auto-save to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('volunteer_profile_draft');
    if (saved) {
      setProfileData(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('volunteer_profile_draft', JSON.stringify(profileData));
  }, [profileData]);

  const availableSkills = [
    "Content Writing",
    "Social Media",
    "Graphic Design",
    "Video Editing",
    "Translation",
    "Event Planning",
    "Teaching",
    "Public Speaking",
    "Community Management",
    "Web Development",
    "Marketing",
    "Photography"
  ];

  const handleNext = () => {
    // Validation
    if (currentStep === 1 && !profileData.aboutYou.trim()) {
      toast.error("Please tell us about yourself");
      return;
    }
    if (currentStep === 2 && !profileData.hoursPerWeek) {
      toast.error("Please select your availability");
      return;
    }
    if (currentStep === 3 && profileData.skills.length === 0) {
      toast.error("Please select at least one skill");
      return;
    }
    if (currentStep === 4 && !profileData.hasInfluence) {
      toast.error("Please select an option");
      return;
    }

    if (currentStep < 5) {
      setCurrentStep((prev) => (prev + 1) as Step);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step);
    } else {
      onNavigate('volunteer-gateway');
    }
  };

  const handleComplete = () => {
    toast.success("Profile saved successfully! 🎉");
    localStorage.removeItem('volunteer_profile_draft');
    // In production, save to database here
    onNavigate('volunteer-dashboard');
  };

  const toggleSkill = (skill: string) => {
    if (profileData.skills.includes(skill)) {
      setProfileData({
        ...profileData,
        skills: profileData.skills.filter(s => s !== skill)
      });
    } else {
      if (profileData.skills.length < 3) {
        setProfileData({
          ...profileData,
          skills: [...profileData.skills, skill]
        });
      } else {
        toast.info("You can select up to 3 skills");
      }
    }
  };

  const handleVoiceInput = () => {
    toast.info("Opening voice parichay...");
    onNavigate('volunteer-voice-bot');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-foreground mb-2">Tell us about yourself</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Share your background, interests, and why you want to volunteer with LearnGita
              </p>
            </div>

            <Textarea
              placeholder="Example: I'm a marketing professional passionate about the Gita's teachings. I want to help spread this wisdom to more people..."
              value={profileData.aboutYou}
              onChange={(e) => setProfileData({ ...profileData, aboutYou: e.target.value })}
              className="min-h-[160px] bg-input-background"
              rows={8}
            />

            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <span>Or</span>
              <Button
                variant="outline"
                size="sm"
                className="text-primary border-primary"
                onClick={handleVoiceInput}
              >
                <Mic className="w-4 h-4 mr-2" />
                Use Voice Input
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-foreground mb-2">Weekly Availability</h2>
              <p className="text-sm text-muted-foreground mb-4">
                How many hours per week can you dedicate to volunteering?
              </p>
            </div>

            <div className="space-y-3">
              {[
                { value: '1-2', label: '1-2 hours', sublabel: 'Perfect for occasional tasks' },
                { value: '3-5', label: '3-5 hours', sublabel: 'Ideal for regular contribution' },
                { value: '6-10', label: '6-10 hours', sublabel: 'For committed volunteers' },
                { value: 'full-time', label: 'Full-time (20+ hours)', sublabel: 'Deep engagement opportunity' }
              ].map((option) => (
                <Card
                  key={option.value}
                  className={`cursor-pointer transition-all ${
                    profileData.hoursPerWeek === option.value
                      ? 'border-2 border-primary bg-accent'
                      : 'border hover:border-primary/50'
                  }`}
                  onClick={() => setProfileData({ ...profileData, hoursPerWeek: option.value })}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-foreground">{option.label}</div>
                      <div className="text-sm text-muted-foreground">{option.sublabel}</div>
                    </div>
                    {profileData.hoursPerWeek === option.value && (
                      <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-foreground mb-2">Your Skills</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Select up to 3 skills that you can contribute
              </p>
            </div>

            {profileData.skills.length > 0 && (
              <div className="bg-accent rounded-lg p-3 mb-2">
                <div className="text-sm text-muted-foreground mb-2">
                  Selected ({profileData.skills.length}/3):
                </div>
                <div className="flex flex-wrap gap-2">
                  {profileData.skills.map((skill) => (
                    <Badge
                      key={skill}
                      className="bg-primary text-primary-foreground"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {availableSkills.map((skill) => (
                <Badge
                  key={skill}
                  variant={profileData.skills.includes(skill) ? "default" : "outline"}
                  className={`cursor-pointer transition-all ${
                    profileData.skills.includes(skill)
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'hover:border-primary hover:text-primary'
                  }`}
                  onClick={() => toggleSkill(skill)}
                >
                  {skill}
                  {profileData.skills.includes(skill) && (
                    <CheckCircle2 className="w-3 h-3 ml-1" />
                  )}
                </Badge>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-foreground mb-2">Community Influence</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Do you have any social media following or organizational influence that could help spread the Gita's message?
              </p>
            </div>

            <div className="space-y-3">
              {[
                { 
                  value: 'yes-high', 
                  label: 'Yes, significant reach', 
                  sublabel: '10K+ followers or leadership role' 
                },
                { 
                  value: 'yes-moderate', 
                  label: 'Yes, moderate reach', 
                  sublabel: '1K-10K followers or active community member' 
                },
                { 
                  value: 'yes-small', 
                  label: 'Yes, small reach', 
                  sublabel: 'Under 1K followers but engaged audience' 
                },
                { 
                  value: 'no', 
                  label: 'No, but willing to learn', 
                  sublabel: 'Ready to build presence for the cause' 
                }
              ].map((option) => (
                <Card
                  key={option.value}
                  className={`cursor-pointer transition-all ${
                    profileData.hasInfluence === option.value
                      ? 'border-2 border-primary bg-accent'
                      : 'border hover:border-primary/50'
                  }`}
                  onClick={() => setProfileData({ ...profileData, hasInfluence: option.value })}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-foreground">{option.label}</div>
                      <div className="text-sm text-muted-foreground">{option.sublabel}</div>
                    </div>
                    {profileData.hasInfluence === option.value && (
                      <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-foreground mb-2">Professional Profile</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Add your LinkedIn profile or resume (optional but recommended)
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  LinkedIn Profile URL
                </label>
                <Input
                  type="url"
                  placeholder="https://linkedin.com/in/yourprofile"
                  value={profileData.linkedInResume}
                  onChange={(e) => setProfileData({ ...profileData, linkedInResume: e.target.value })}
                  className="bg-input-background"
                />
              </div>

              <div className="relative">
                <div className="text-center py-8 border-2 border-dashed rounded-lg hover:border-primary/50 cursor-pointer transition-colors">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <div className="text-sm text-foreground">Upload Resume (PDF)</div>
                  <div className="text-xs text-muted-foreground mt-1">Max 5MB</div>
                </div>
              </div>

              <div className="bg-accent rounded-lg p-4">
                <p className="text-xs text-muted-foreground">
                  💡 Adding your professional profile helps us match you with the most suitable volunteer opportunities
                </p>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gradient-to-br from-primary/10 to-accent rounded-lg p-4 mt-6">
              <h4 className="text-foreground mb-3">Profile Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Availability:</span>
                  <span className="text-foreground font-medium">{profileData.hoursPerWeek} hours/week</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Skills:</span>
                  <span className="text-foreground font-medium">{profileData.skills.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Community Reach:</span>
                  <span className="text-foreground font-medium">
                    {profileData.hasInfluence ? 'Yes' : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <MobileLayout
      title={`Volunteer Profile (${currentStep}/${totalSteps})`}
      onBack={handleBack}
      showBackButton
      hideBottomNav
    >
      <div className="flex flex-col h-full">
        {/* Progress Bar */}
        <div className="px-4 py-4 bg-background border-b">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Profile Completion</span>
            <span className="text-xs font-medium text-primary">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="px-4 py-4 bg-background border-t space-y-3">
          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={handleNext}
          >
            {currentStep === 5 ? 'Complete Profile' : 'Continue'}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
          
          {currentStep === 5 && (
            <Button 
              variant="outline"
              className="w-full"
              onClick={() => setProfileData({ ...profileData, linkedInResume: '' })}
            >
              Skip for Now
            </Button>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}
