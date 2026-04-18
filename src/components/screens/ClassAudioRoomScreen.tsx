import { useState } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { 
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Hand,
  Settings,
  Users,
  MessageCircle,
  Volume2,
  VolumeX,
  MoreVertical,
  Crown
} from "lucide-react";

interface ClassAudioRoomScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function ClassAudioRoomScreen({ onBack, onNavigate }: ClassAudioRoomScreenProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);

  const roomInfo = {
    title: "Chapter 4 Discussion",
    teacher: "Dr. Ashu Goyal ji",
    participants: 47,
    duration: "00:25:30",
    status: "live"
  };

  const speakers = [
    {
      id: 1,
      name: "Dr. Ashu Goyal ji",
      avatar: "https://ui-avatars.com/api/?name=Dr+Ashu+Goyal&background=F57C00&color=fff",
      role: "teacher",
      isSpeaking: true,
      isMuted: false
    },
    {
      id: 2,
      name: "Priya Sharma",
      avatar: "https://ui-avatars.com/api/?name=Priya+Sharma&background=B71C1C&color=fff",
      role: "student",
      isSpeaking: false,
      isMuted: false
    }
  ];

  const listeners = [
    {
      id: 3,
      name: "Raj Kumar",
      avatar: "https://ui-avatars.com/api/?name=Raj+Kumar&background=34A853&color=fff",
      handRaised: true,
      isMuted: true
    },
    {
      id: 4,
      name: "Meera Gupta",
      avatar: "https://ui-avatars.com/api/?name=Meera+Gupta&background=F9A825&color=fff",
      handRaised: false,
      isMuted: true
    },
    {
      id: 5,
      name: "Ankit Singh",
      avatar: "https://ui-avatars.com/api/?name=Ankit+Singh&background=E91E63&color=fff",
      handRaised: false,
      isMuted: true
    },
    {
      id: 6,
      name: "Kavya Iyer",
      avatar: "https://ui-avatars.com/api/?name=Kavya+Iyer&background=9C27B0&color=fff",
      handRaised: true,
      isMuted: true
    },
    {
      id: 7,
      name: "Rohit Jain",
      avatar: "https://ui-avatars.com/api/?name=Rohit+Jain&background=607D8B&color=fff",
      handRaised: false,
      isMuted: true
    },
    {
      id: 8,
      name: "You",
      avatar: "https://ui-avatars.com/api/?name=You&background=FF5722&color=fff",
      handRaised: isHandRaised,
      isMuted: isMuted,
      isCurrentUser: true
    }
  ];

  const raisedHands = listeners.filter(listener => listener.handRaised).length;

  return (
    <MobileLayout
      title="Live Audio Room"
      showBack
      onBack={onBack}
      showBottomNav={false}
    >
      <div className="space-y-6 pb-4">
        {/* Room Header */}
        <div className="px-4 pt-4">
          <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <Badge className="bg-red-500 text-white">LIVE</Badge>
                </div>
                <span className="text-sm font-mono text-muted-foreground">{roomInfo.duration}</span>
              </div>
              
              <h2 className="text-xl font-bold text-foreground mb-2">{roomInfo.title}</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Hosted by {roomInfo.teacher}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{roomInfo.participants} listening</span>
                  </div>
                  {raisedHands > 0 && (
                    <div className="flex items-center space-x-1">
                      <Hand className="w-4 h-4 text-orange-500" />
                      <span>{raisedHands} hands raised</span>
                    </div>
                  )}
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onNavigate('class-chat')}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Current Speakers */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-4">Speaking Now</h3>
          <div className="grid grid-cols-2 gap-4">
            {speakers.map((speaker) => (
              <Card key={speaker.id} className={`${speaker.isSpeaking ? 'ring-2 ring-green-500' : ''}`}>
                <CardContent className="p-4 text-center">
                  <div className="relative">
                    <Avatar className="w-16 h-16 mx-auto mb-3">
                      <AvatarImage src={speaker.avatar} alt={speaker.name} />
                      <AvatarFallback>{speaker.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    
                    {speaker.role === 'teacher' && (
                      <div className="absolute -top-1 -right-1">
                        <Crown className="w-5 h-5 text-yellow-500" />
                      </div>
                    )}
                    
                    <div className="absolute -bottom-1 -right-1">
                      {speaker.isMuted ? (
                        <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                          <MicOff className="w-3 h-3 text-white" />
                        </div>
                      ) : (
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          speaker.isSpeaking ? 'bg-green-500' : 'bg-gray-500'
                        }`}>
                          <Mic className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <h4 className="font-medium text-foreground text-sm mb-1">{speaker.name}</h4>
                  <p className="text-xs text-muted-foreground capitalize">{speaker.role}</p>
                  
                  {speaker.isSpeaking && (
                    <div className="mt-2">
                      <div className="flex justify-center space-x-1">
                        {[1, 2, 3].map((i) => (
                          <div 
                            key={i}
                            className="w-1 h-4 bg-green-500 rounded-full animate-pulse"
                            style={{ animationDelay: `${i * 0.2}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Listeners */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-4">
            Listeners ({listeners.length})
          </h3>
          <div className="grid grid-cols-4 gap-3">
            {listeners.map((listener) => (
              <div key={listener.id} className="text-center">
                <div className="relative">
                  <Avatar className={`w-12 h-12 mx-auto mb-2 ${
                    listener.isCurrentUser ? 'ring-2 ring-primary' : ''
                  }`}>
                    <AvatarImage src={listener.avatar} alt={listener.name} />
                    <AvatarFallback className="text-xs">
                      {listener.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  {listener.handRaised && (
                    <div className="absolute -top-1 -right-1">
                      <Hand className="w-4 h-4 text-orange-500" />
                    </div>
                  )}
                  
                  <div className="absolute -bottom-1 -right-1">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      listener.isMuted ? 'bg-red-500' : 'bg-green-500'
                    }`}>
                      {listener.isMuted ? (
                        <MicOff className="w-2 h-2 text-white" />
                      ) : (
                        <Mic className="w-2 h-2 text-white" />
                      )}
                    </div>
                  </div>
                </div>
                
                <p className="text-xs font-medium text-foreground truncate">
                  {listener.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Control Panel */}
        <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[390px] bg-white border-t p-4">
          <div className="flex items-center justify-between">
            {/* Leave Room */}
            <Button 
              variant="destructive" 
              size="lg"
              className="rounded-full w-12 h-12 p-0"
              onClick={onBack}
            >
              <PhoneOff className="w-5 h-5" />
            </Button>
            
            {/* Center Controls */}
            <div className="flex items-center space-x-4">
              {/* Mute/Unmute */}
              <Button 
                variant={isMuted ? "destructive" : "default"}
                size="lg"
                className="rounded-full w-12 h-12 p-0"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? (
                  <MicOff className="w-5 h-5" />
                ) : (
                  <Mic className="w-5 h-5" />
                )}
              </Button>
              
              {/* Raise Hand */}
              <Button 
                variant={isHandRaised ? "default" : "outline"}
                size="lg"
                className="rounded-full w-12 h-12 p-0"
                onClick={() => setIsHandRaised(!isHandRaised)}
              >
                <Hand className={`w-5 h-5 ${isHandRaised ? 'text-orange-500' : ''}`} />
              </Button>
              
              {/* Speaker */}
              <Button 
                variant={isSpeakerOn ? "default" : "outline"}
                size="lg"
                className="rounded-full w-12 h-12 p-0"
                onClick={() => setIsSpeakerOn(!isSpeakerOn)}
              >
                {isSpeakerOn ? (
                  <Volume2 className="w-5 h-5" />
                ) : (
                  <VolumeX className="w-5 h-5" />
                )}
              </Button>
            </div>
            
            {/* Settings */}
            <Button 
              variant="outline" 
              size="lg"
              className="rounded-full w-12 h-12 p-0"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Status Messages */}
          <div className="mt-3 text-center">
            {isMuted && (
              <p className="text-xs text-red-600">You are muted</p>
            )}
            {isHandRaised && (
              <p className="text-xs text-orange-600">Hand raised - waiting to speak</p>
            )}
            {!isMuted && !isHandRaised && (
              <p className="text-xs text-green-600">Ready to speak</p>
            )}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}