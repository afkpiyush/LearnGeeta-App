import { useState, useEffect } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { 
  Play, 
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Settings,
  Heart,
  Award,
  Target
} from "lucide-react";

interface MeditationTimerScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function MeditationTimerScreen({ onBack, onNavigate }: MeditationTimerScreenProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes in seconds
  const [selectedDuration, setSelectedDuration] = useState("15");
  const [backgroundChant, setBackgroundChant] = useState(true);
  const [breathingGuide, setBreathingGuide] = useState(true);
  const [volume, setVolume] = useState(true);
  const [sessionType, setSessionType] = useState("mindfulness");

  // Convert seconds to MM:SS format
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate progress percentage
  const totalDuration = parseInt(selectedDuration) * 60;
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;

  // Breathing animation state
  const [isInhaling, setIsInhaling] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      // Handle session completion
      onSessionComplete();
    }
    
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  // Breathing guide animation
  useEffect(() => {
    if (isRunning && breathingGuide) {
      const breathingInterval = setInterval(() => {
        setIsInhaling(prev => !prev);
      }, 4000); // 4 second breath cycle
      
      return () => clearInterval(breathingInterval);
    }
  }, [isRunning, breathingGuide]);

  const onSessionComplete = () => {
    // Add XP, update streak, show completion
    alert("Meditation session completed! +50 XP earned");
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(parseInt(selectedDuration) * 60);
  };

  const handleDurationChange = (value: string) => {
    setSelectedDuration(value);
    setTimeLeft(parseInt(value) * 60);
    setIsRunning(false);
  };

  const meditationTypes = [
    { id: "mindfulness", name: "Mindfulness", description: "Present moment awareness" },
    { id: "breathing", name: "Breath Focus", description: "Focused breathing practice" },
    { id: "mantra", name: "Mantra Meditation", description: "With Om chanting" },
    { id: "loving-kindness", name: "Loving Kindness", description: "Compassion meditation" }
  ];

  const durations = [
    { value: "5", label: "5 minutes" },
    { value: "10", label: "10 minutes" },
    { value: "15", label: "15 minutes" },
    { value: "20", label: "20 minutes" },
    { value: "30", label: "30 minutes" },
    { value: "45", label: "45 minutes" },
    { value: "60", label: "1 hour" }
  ];

  return (
    <MobileLayout
      title="Meditation Timer"
      showBack
      onBack={onBack}
      showBottomNav={false}
    >
      <div className="space-y-6 pb-4">
        {/* Session Stats */}
        <div className="px-4 pt-4">
          <div className="grid grid-cols-3 gap-3">
            <Card className="text-center">
              <CardContent className="p-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full mx-auto mb-1 flex items-center justify-center">
                  <Target className="w-4 h-4 text-primary" />
                </div>
                <p className="text-sm font-medium">12</p>
                <p className="text-xs text-muted-foreground">Day Streak</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-3">
                <div className="w-8 h-8 bg-secondary/10 rounded-full mx-auto mb-1 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-secondary" />
                </div>
                <p className="text-sm font-medium">180</p>
                <p className="text-xs text-muted-foreground">Total Min</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-3">
                <div className="w-8 h-8 bg-yellow-100 rounded-full mx-auto mb-1 flex items-center justify-center">
                  <Award className="w-4 h-4 text-yellow-600" />
                </div>
                <p className="text-sm font-medium">7</p>
                <p className="text-xs text-muted-foreground">Badges</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Meditation Type Selection */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-3">Choose Practice</h3>
          <div className="grid grid-cols-2 gap-3">
            {meditationTypes.map((type) => (
              <Card 
                key={type.id} 
                className={`cursor-pointer transition-all ${
                  sessionType === type.id 
                    ? 'border-primary bg-primary/5' 
                    : 'hover:shadow-md'
                }`}
                onClick={() => setSessionType(type.id)}
              >
                <CardContent className="p-3 text-center">
                  <h4 className="font-medium text-sm mb-1">{type.name}</h4>
                  <p className="text-xs text-muted-foreground">{type.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Timer Circle */}
        <div className="px-4">
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <div className="relative w-64 h-64 mx-auto">
                {/* Progress Ring */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="rgb(226, 232, 240)"
                    strokeWidth="2"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="rgb(245, 124, 0)"
                    strokeWidth="3"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 45}`}
                    strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                
                {/* Breathing Animation Circle */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    className={`w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center transition-all duration-4000 ${
                      isRunning && breathingGuide 
                        ? (isInhaling ? 'scale-110' : 'scale-90') 
                        : 'scale-100'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground mb-1">
                        {formatTime(timeLeft)}
                      </div>
                      {isRunning && breathingGuide && (
                        <div className="text-sm text-muted-foreground">
                          {isInhaling ? 'Inhale' : 'Exhale'}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Controls */}
        <div className="px-4">
          <div className="flex items-center justify-center space-x-6 mb-6">
            <Button 
              variant="outline" 
              size="lg"
              onClick={resetTimer}
              disabled={isRunning}
            >
              <RotateCcw className="w-5 h-5" />
            </Button>
            
            <Button 
              size="lg" 
              className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90"
              onClick={toggleTimer}
            >
              {isRunning ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white ml-1" />
              )}
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => setVolume(!volume)}
            >
              {volume ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Settings */}
        <div className="px-4">
          <Card>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Duration</label>
                <Select value={selectedDuration} onValueChange={handleDurationChange}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((duration) => (
                      <SelectItem key={duration.value} value={duration.value}>
                        {duration.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">Background Chant</label>
                  <p className="text-xs text-muted-foreground">Om meditation chanting</p>
                </div>
                <Switch 
                  checked={backgroundChant}
                  onCheckedChange={setBackgroundChant}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">Breathing Guide</label>
                  <p className="text-xs text-muted-foreground">Visual breathing prompts</p>
                </div>
                <Switch 
                  checked={breathingGuide}
                  onCheckedChange={setBreathingGuide}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="px-4">
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              onClick={() => onNavigate('progress-dashboard')}
            >
              View Progress
            </Button>
            <Button 
              variant="outline"
              onClick={() => onNavigate('goal-setting')}
            >
              Set Goals
            </Button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}