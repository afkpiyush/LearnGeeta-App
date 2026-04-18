import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { X, User, Zap, FlameIcon, Trophy, ChevronDown, ChevronUp } from "lucide-react";

interface Profile {
  email: string;
  prn: string;
  name: string;
  stage: string;
  xp: string;
  streak: string;
  color: string;
}

const TEST_PROFILES: Profile[] = [
  // Beginners
  { email: "beginner1@test.com", prn: "LG2024001", name: "Arjun (New)", stage: "Beginner", xp: "50-150", streak: "0-3", color: "bg-gray-100" },
  { email: "beginner5@test.com", prn: "LG2024005", name: "Amit (New)", stage: "Beginner", xp: "50-150", streak: "0-3", color: "bg-gray-100" },
  
  // Regular
  { email: "regular1@test.com", prn: "LG2024011", name: "Meera (Active)", stage: "Regular", xp: "300-600", streak: "3-15", color: "bg-blue-100" },
  { email: "regular5@test.com", prn: "LG2024015", name: "Pooja (Active)", stage: "Regular", xp: "300-600", streak: "3-15", color: "bg-blue-100" },
  
  // Dedicated
  { email: "dedicated1@test.com", prn: "LG2024021", name: "Lakshmi (Dedicated)", stage: "Dedicated", xp: "800-1800", streak: "15-30", color: "bg-purple-100" },
  { email: "dedicated5@test.com", prn: "LG2024025", name: "Aarav (Dedicated)", stage: "Dedicated", xp: "800-1800", streak: "15-30", color: "bg-purple-100" },
  
  // Advanced
  { email: "advanced1@test.com", prn: "LG2024031", name: "Krishna Das (Master)", stage: "Advanced", xp: "2000-4000", streak: "30-90", color: "bg-orange-100" },
  { email: "advanced5@test.com", prn: "LG2024035", name: "Gopal (Master)", stage: "Advanced", xp: "2000-4000", streak: "30-90", color: "bg-orange-100" },
];

interface ProfileSwitcherProps {
  onClose?: () => void;
  onProfileSelect?: (email: string) => void;
}

export function ProfileSwitcher({ onClose, onProfileSelect }: ProfileSwitcherProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  const handleProfileClick = (email: string) => {
    if (onProfileSelect) {
      onProfileSelect(email);
    } else {
      // Copy email to clipboard
      navigator.clipboard.writeText(email);
      alert(`Email copied: ${email}\nPassword: Test123!\n\nGo to login screen and paste.`);
    }
  };

  const stages = ["Beginner", "Regular", "Dedicated", "Advanced"];
  
  const filteredProfiles = selectedStage 
    ? TEST_PROFILES.filter(p => p.stage === selectedStage)
    : TEST_PROFILES;

  if (!isExpanded) {
    return (
      <div className="fixed top-4 left-4 z-50">
        <Button
          onClick={() => setIsExpanded(true)}
          className="shadow-lg"
          size="sm"
        >
          <User className="w-3 h-3 mr-1" />
          <span className="text-xs">Test</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed top-4 left-4 z-50 w-80 max-w-[calc(100vw-2rem)]">
      <Card className="shadow-2xl border-2 border-primary max-h-[calc(100vh-2rem)] flex flex-col">
        <CardHeader className="pb-2 flex-shrink-0">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm">🧪 Test Profiles</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(false)}
              className="h-7 w-7 p-0"
            >
              <ChevronDown className="w-3 h-3" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 flex-1 overflow-hidden flex flex-col">
          {/* Stage Filter */}
          <div className="flex gap-1.5 flex-wrap flex-shrink-0">
            <Button
              variant={selectedStage === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedStage(null)}
              className="text-xs h-7 px-2"
            >
              All
            </Button>
            {stages.map(stage => (
              <Button
                key={stage}
                variant={selectedStage === stage ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedStage(stage)}
                className="text-xs h-7 px-2"
              >
                {stage}
              </Button>
            ))}
          </div>

          {/* Profile List */}
          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
            {filteredProfiles.map((profile) => (
              <button
                key={profile.email}
                onClick={() => handleProfileClick(profile.email)}
                className={`w-full text-left p-2 rounded-md border hover:border-primary transition-all ${profile.color}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-xs text-foreground truncate">{profile.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{profile.email}</p>
                  </div>
                  <Badge variant="outline" className="text-[10px] h-5 px-1 flex-shrink-0">
                    {profile.stage}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2 mt-1 text-[10px]">
                  <div className="flex items-center gap-0.5">
                    <Zap className="w-2.5 h-2.5 text-yellow-600" />
                    <span className="text-muted-foreground">{profile.xp}</span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    <FlameIcon className="w-2.5 h-2.5 text-orange-600" />
                    <span className="text-muted-foreground">{profile.streak}d</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Instructions */}
          <div className="bg-accent/50 rounded-md p-2 text-[10px] space-y-1 flex-shrink-0">
            <p className="font-medium text-foreground">📋 Click profile → Copy email</p>
            <p className="text-muted-foreground">Password: <code className="bg-white px-1 rounded text-[9px]">Test123!</code></p>
          </div>

          {/* Quick Stats */}
          <div className="flex justify-between text-[10px] text-muted-foreground border-t pt-1.5 flex-shrink-0">
            <span>40 profiles</span>
            <span>4 stages</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
