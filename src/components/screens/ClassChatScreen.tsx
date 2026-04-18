import { useState } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { ScrollArea } from "../ui/scroll-area";
import { 
  Send,
  Mic,
  MicOff,
  Paperclip,
  Download,
  Play,
  Pause,
  Users,
  MoreVertical,
  Phone,
  Video,
  FileText,
  Image as ImageIcon
} from "lucide-react";

interface ClassChatScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function ClassChatScreen({ onBack, onNavigate }: ClassChatScreenProps) {
  const [message, setMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const classInfo = {
    title: "Chapter 2 Discussion",
    teacher: "Dr. Ashu Goyal ji",
    participants: 45,
    isLive: true,
    startTime: "6:00 AM",
    endTime: "7:00 AM"
  };

  const messages = [
    {
      id: 1,
      type: "system",
      content: "Class has started. Welcome everyone!",
      timestamp: "6:00 AM",
      sender: null
    },
    {
      id: 2,
      type: "text",
      content: "Namaste everyone! Looking forward to today's discussion on dharma.",
      timestamp: "6:02 AM",
      sender: {
        name: "Dr. Ashu Goyal ji",
        avatar: "https://ui-avatars.com/api/?name=Dr+Ashu+Goyal&background=F57C00&color=fff",
        isTeacher: true
      }
    },
    {
      id: 3,
      type: "text",
      content: "Namaste Swamiji! Thank you for this wonderful session.",
      timestamp: "6:03 AM",
      sender: {
        name: "Priya Sharma",
        avatar: "https://ui-avatars.com/api/?name=Priya+Sharma&background=B71C1C&color=fff",
        isTeacher: false
      }
    },
    {
      id: 4,
      type: "audio",
      content: "Audio message about today's shloka explanation",
      timestamp: "6:05 AM",
      duration: "1:23",
      audioUrl: "/audio/explanation.mp3",
      sender: {
        name: "Dr. Ashu Goyal ji",
        avatar: "https://ui-avatars.com/api/?name=Dr+Ashu+Goyal&background=F57C00&color=fff",
        isTeacher: true
      }
    },
    {
      id: 5,
      type: "text",
      content: "Could you please explain verse 2.47 in more detail? I'm having trouble understanding the concept of detachment.",
      timestamp: "6:08 AM",
      sender: {
        name: "Raj Kumar",
        avatar: "https://ui-avatars.com/api/?name=Raj+Kumar&background=34A853&color=fff",
        isTeacher: false
      }
    },
    {
      id: 6,
      type: "file",
      content: "Chapter 2 Study Guide",
      timestamp: "6:10 AM",
      fileName: "Chapter_2_Study_Guide.pdf",
      fileSize: "2.3 MB",
      sender: {
        name: "Dr. Ashu Goyal ji",
        avatar: "https://ui-avatars.com/api/?name=Dr+Ashu+Goyal&background=F57C00&color=fff",
        isTeacher: true
      }
    },
    {
      id: 7,
      type: "text",
      content: "This is very helpful! The examples make it much clearer.",
      timestamp: "6:12 AM",
      sender: {
        name: "Meera Gupta",
        avatar: "https://ui-avatars.com/api/?name=Meera+Gupta&background=F9A825&color=fff",
        isTeacher: false
      }
    },
    {
      id: 8,
      type: "text",
      content: "Can we discuss how to apply this in our daily work life?",
      timestamp: "6:15 AM",
      sender: {
        name: "Ankit Singh",
        avatar: "https://ui-avatars.com/api/?name=Ankit+Singh&background=E91E63&color=fff",
        isTeacher: false
      }
    }
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Add message logic here
      setMessage("");
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Add voice recording logic here
  };

  const toggleAudioPlayback = (messageId: string) => {
    if (playingAudio === messageId) {
      setPlayingAudio(null);
    } else {
      setPlayingAudio(messageId);
    }
  };

  const renderMessage = (msg: any) => {
    const isOwnMessage = false; // This would be determined by comparing with current user
    const isTeacher = msg.sender?.isTeacher;

    if (msg.type === "system") {
      return (
        <div key={msg.id} className="flex justify-center my-4">
          <div className="bg-muted px-3 py-1 rounded-full">
            <p className="text-xs text-muted-foreground">{msg.content}</p>
          </div>
        </div>
      );
    }

    return (
      <div key={msg.id} className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-4`}>
        <div className={`flex ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'} items-start space-x-2 max-w-[80%]`}>
          {!isOwnMessage && (
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarImage src={msg.sender?.avatar} alt={msg.sender?.name} />
              <AvatarFallback className="text-xs">
                {msg.sender?.name?.split(' ').map((n: string) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          )}
          
          <div className={`${isOwnMessage ? 'mr-2' : 'ml-2'}`}>
            {!isOwnMessage && (
              <div className="flex items-center space-x-2 mb-1">
                <p className="text-xs font-medium text-foreground">{msg.sender?.name}</p>
                {isTeacher && (
                  <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                    Teacher
                  </span>
                )}
              </div>
            )}
            
            <div className={`rounded-lg p-3 ${
              isOwnMessage 
                ? 'bg-primary text-primary-foreground' 
                : isTeacher
                ? 'bg-secondary/10 border border-secondary/20'
                : 'bg-muted'
            }`}>
              {msg.type === "text" && (
                <p className="text-sm">{msg.content}</p>
              )}
              
              {msg.type === "audio" && (
                <div className="flex items-center space-x-3 min-w-[200px]">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="p-2"
                    onClick={() => toggleAudioPlayback(msg.id)}
                  >
                    {playingAudio === msg.id ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </Button>
                  <div className="flex-1">
                    <div className="w-full bg-white/20 rounded-full h-1 mb-1">
                      <div className="bg-white h-1 rounded-full w-1/3"></div>
                    </div>
                    <p className="text-xs opacity-80">{msg.duration}</p>
                  </div>
                </div>
              )}
              
              {msg.type === "file" && (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{msg.fileName}</p>
                    <p className="text-xs opacity-80">{msg.fileSize}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="p-2">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
            
            <p className={`text-xs text-muted-foreground mt-1 ${isOwnMessage ? 'text-right' : 'text-left'}`}>
              {msg.timestamp}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <MobileLayout
      title={classInfo.title}
      showBack
      onBack={onBack}
      showBottomNav={false}
    >
      <div className="flex flex-col h-[calc(100vh-64px)]">
        {/* Class Info Header */}
        <div className="px-4 py-3 border-b bg-accent/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">{classInfo.teacher}</p>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Live</span>
                </div>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <Users className="w-3 h-3" />
                  <span>{classInfo.participants} participants</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={() => onNavigate('class-audio-room')}>
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Video className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 px-4">
          <div className="py-4">
            {messages.map(renderMessage)}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="p-4 border-t bg-background">
          <div className="flex items-center space-x-2">
            <div className="flex-1 flex items-center space-x-2 bg-muted rounded-full px-3 py-2">
              <Button variant="ghost" size="sm" className="p-1">
                <Paperclip className="w-4 h-4" />
              </Button>
              
              <Input
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              
              <Button 
                variant="ghost" 
                size="sm" 
                className={`p-1 ${isRecording ? 'text-red-500' : ''}`}
                onClick={toggleRecording}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </Button>
            </div>
            
            <Button 
              size="sm" 
              className="rounded-full w-10 h-10 p-0"
              onClick={handleSendMessage}
              disabled={!message.trim() && !isRecording}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          {isRecording && (
            <div className="mt-2 flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-muted-foreground">Recording...</span>
            </div>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}