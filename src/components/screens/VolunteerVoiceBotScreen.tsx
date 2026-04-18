import { useState, useRef, useEffect } from "react";
import { MobileLayout } from "../MobileLayout";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Mic, MicOff, Loader2, CheckCircle2, Edit3 } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface VolunteerVoiceBotScreenProps {
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

type RecordingState = 'idle' | 'recording' | 'processing' | 'completed';

export function VolunteerVoiceBotScreen({ 
  onNavigate,
  userProfile 
}: VolunteerVoiceBotScreenProps) {
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [transcription, setTranscription] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (recordingState === 'recording') {
      timerRef.current = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [recordingState]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartRecording = () => {
    setRecordingState('recording');
    setRecordingDuration(0);
    toast.success("Recording started - speak freely!");
  };

  const handleStopRecording = () => {
    setRecordingState('processing');
    
    // Simulate transcription processing
    setTimeout(() => {
      const sampleTranscription = `I'm a marketing professional with 8 years of experience in digital marketing and social media management. I've been studying the Bhagavad Gita for the past 3 years and it has profoundly changed my life. 

I want to volunteer with LearnGita because I believe the Gita's teachings are more relevant today than ever before. I have experience managing social media accounts with over 50,000 followers and I've run successful campaigns for spiritual organizations before.

I can dedicate about 5 hours per week to help with content creation, social media strategy, and community engagement. I'm particularly passionate about making ancient wisdom accessible to younger generations through modern platforms.`;
      
      setTranscription(sampleTranscription);
      setRecordingState('completed');
      toast.success("Transcription complete!");
    }, 2000);
  };

  const handleSubmit = () => {
    if (!transcription.trim()) {
      toast.error("Please record or enter your response");
      return;
    }

    // Save to profile
    localStorage.setItem('volunteer_voice_response', transcription);
    toast.success("Response saved successfully!");
    onNavigate('volunteer-parichay');
  };

  const handleRetry = () => {
    setRecordingState('idle');
    setTranscription('');
    setRecordingDuration(0);
    setIsEditing(false);
  };

  return (
    <MobileLayout
      title="Voice Parichay"
      onBack={() => onNavigate('volunteer-parichay')}
      showBackButton
      hideBottomNav
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-4 py-6 bg-gradient-to-br from-primary/10 to-accent">
          <h2 className="text-foreground mb-2 text-center">Speak Freely — We'll Listen</h2>
          <p className="text-sm text-muted-foreground text-center">
            Tell us about your background and how you can help LearnGita
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          {/* Recording Interface */}
          {(recordingState === 'idle' || recordingState === 'recording') && (
            <div className="flex flex-col items-center justify-center min-h-[300px]">
              {/* Waveform Visualization */}
              <div className="relative mb-8">
                {recordingState === 'recording' && (
                  <div className="flex items-center justify-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-primary rounded-full animate-pulse"
                        style={{
                          height: `${Math.random() * 40 + 20}px`,
                          animationDelay: `${i * 0.1}s`,
                          animationDuration: '0.8s'
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Record Button */}
                <button
                  className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                    recordingState === 'recording'
                      ? 'bg-destructive hover:bg-destructive/90 scale-110'
                      : 'bg-primary hover:bg-primary/90'
                  }`}
                  onClick={recordingState === 'idle' ? handleStartRecording : handleStopRecording}
                >
                  {recordingState === 'recording' ? (
                    <MicOff className="w-10 h-10 text-white" />
                  ) : (
                    <Mic className="w-10 h-10 text-white" />
                  )}

                  {recordingState === 'recording' && (
                    <div className="absolute inset-0 rounded-full border-4 border-destructive animate-ping opacity-75" />
                  )}
                </button>
              </div>

              {/* Instructions */}
              <div className="text-center">
                {recordingState === 'idle' ? (
                  <>
                    <p className="text-foreground mb-2">Tap to start recording</p>
                    <p className="text-xs text-muted-foreground">
                      Share your story in your own words
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-foreground mb-2">Recording...</p>
                    <p className="text-2xl font-mono text-primary mb-2">
                      {formatDuration(recordingDuration)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Tap again to stop recording
                    </p>
                  </>
                )}
              </div>

              {/* Tips */}
              <Card className="mt-8 max-w-sm">
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground mb-2">💡 Tips for a great response:</p>
                  <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Share your background and experience</li>
                    <li>Explain your connection to the Gita</li>
                    <li>Describe how you can contribute</li>
                    <li>Mention your availability and commitment</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Processing State */}
          {recordingState === 'processing' && (
            <div className="flex flex-col items-center justify-center min-h-[300px]">
              <Loader2 className="w-16 h-16 text-primary animate-spin mb-4" />
              <p className="text-foreground mb-2">Transcribing your thoughts...</p>
              <p className="text-sm text-muted-foreground">This may take a moment</p>
            </div>
          )}

          {/* Completed State */}
          {recordingState === 'completed' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <h3 className="text-foreground">Transcription Complete</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>

              {isEditing ? (
                <Textarea
                  value={transcription}
                  onChange={(e) => setTranscription(e.target.value)}
                  className="min-h-[300px] bg-input-background"
                  rows={15}
                />
              ) : (
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                      {transcription}
                    </p>
                  </CardContent>
                </Card>
              )}

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Duration: {formatDuration(recordingDuration)}</span>
                <span>{transcription.split(' ').length} words</span>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="px-4 py-4 bg-background border-t space-y-2">
          {recordingState === 'completed' && (
            <>
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={handleSubmit}
              >
                Submit Response
              </Button>
              <Button 
                variant="outline"
                className="w-full"
                onClick={handleRetry}
              >
                Record Again
              </Button>
            </>
          )}

          {(recordingState === 'idle' || recordingState === 'recording') && (
            <Button 
              variant="outline"
              className="w-full"
              onClick={() => onNavigate('volunteer-parichay')}
            >
              Back to Text Input
            </Button>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}
