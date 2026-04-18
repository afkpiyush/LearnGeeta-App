import { useState } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { 
  Search, 
  Mic, 
  Send,
  BookOpen,
  Heart,
  Compass,
  Users,
  Star,
  ChevronRight,
  MessageCircle,
  Bookmark
} from "lucide-react";

interface AskKrishScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

export function AskKrishScreen({ activeTab, onTabChange, onNavigate, userProfile }: AskKrishScreenProps) {
  const [query, setQuery] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const suggestionChips = [
    "What is dharma?",
    "How to find inner peace?",
    "Meaning of karma",
    "Daily spiritual practices",
    "Overcoming anxiety",
    "Purpose of life",
    "Meditation guidance",
    "Dealing with anger"
  ];

  const recentQuestions = [
    {
      id: 1,
      question: "How can I apply the teachings of the Gita in my daily work?",
      timestamp: "2 hours ago",
      saved: true
    },
    {
      id: 2,
      question: "What does Krishna say about dealing with difficult people?",
      timestamp: "1 day ago",
      saved: false
    },
    {
      id: 3,
      question: "How to practice detachment while being responsible?",
      timestamp: "3 days ago",
      saved: true
    }
  ];

  const popularTopics = [
    {
      icon: Heart,
      title: "Love & Relationships",
      subtitle: "Spiritual guidance for personal relationships",
      questions: 1247
    },
    {
      icon: Compass,
      title: "Life Purpose",
      subtitle: "Finding your dharma and life direction",
      questions: 892
    },
    {
      icon: Users,
      title: "Work & Career",
      subtitle: "Applying Gita wisdom in professional life",
      questions: 634
    },
    {
      icon: BookOpen,
      title: "Understanding Verses",
      subtitle: "Deep dive into specific shlokas",
      questions: 1156
    }
  ];

  const handleAskQuestion = () => {
    if (query.trim()) {
      onNavigate('ask-krish-answer');
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Add voice recording logic here
  };

  return (
    <MobileLayout
      title="Ask Krish"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
    >
      <div className="space-y-6 pb-4 bg-[linear-gradient(180deg,#FFF8F1_0%,#FFFCF8_22%,#FFFFFF_100%)]">
        {/* Hero Section */}
        <div className="px-4 pt-4">
          <Card className="overflow-hidden border-primary/15 shadow-[0_14px_34px_rgba(245,124,0,0.10)] bg-gradient-to-br from-[#FFF1E3] via-white to-[#FFF7EE]">
            <CardContent className="p-6 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg ring-4 ring-white/70">
                <span className="text-white text-2xl">🦚</span>
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2 leading-tight">
                Namaste, I am Krish
              </h2>
              <p className="text-muted-foreground text-sm leading-6">
                Your AI companion for exploring the wisdom of the Bhagavad Gita. 
                Ask me anything about Krishna's teachings, spiritual practices, or life guidance.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search Input */}
        <div className="px-4">
          <div className="relative">
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Ask me about the Gita, life, or spirituality..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10 pr-12 h-12 rounded-2xl bg-white shadow-sm border-border/70"
                  onKeyPress={(e) => e.key === 'Enter' && handleAskQuestion()}
                />
                <button
                  onClick={toggleRecording}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full transition-colors ${
                    isRecording 
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>
              <Button 
                onClick={handleAskQuestion}
                disabled={!query.trim()}
                size="default"
                className="px-4 rounded-2xl shadow-sm"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Suggestion Chips */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-3 tracking-tight">Quick Questions</h3>
          <div className="flex flex-wrap gap-2">
            {suggestionChips.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => setQuery(suggestion)}
                className="px-3 py-2 bg-primary/8 text-foreground border border-primary/10 rounded-full text-sm shadow-sm transition-all duration-200 hover:-translate-y-px hover:bg-primary/12 active:scale-[0.98]"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Popular Topics */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-4 tracking-tight">Popular Topics</h3>
          <div className="grid grid-cols-2 gap-3">
            {popularTopics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <Card key={index} className="cursor-pointer overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(245,124,0,0.10)]">
                  <CardContent className="p-4">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary/15 to-secondary/10 rounded-full flex items-center justify-center mb-3 border border-primary/10">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-semibold text-foreground mb-1 leading-snug">{topic.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2 leading-5">{topic.subtitle}</p>
                      <Badge variant="secondary" className="text-xs rounded-full px-2.5 py-0.5">
                        {topic.questions} questions
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Recent Questions */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground tracking-tight">Recent Questions</h3>
            <Button 
              variant="ghost" 
              size="sm"
              className="rounded-full"
              onClick={() => onNavigate('ask-krish-history')}
            >
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-3">
            {recentQuestions.map((question) => (
              <Card key={question.id} className="cursor-pointer overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(245,124,0,0.10)]">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground mb-2 leading-6">
                        {question.question}
                      </p>
                      <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                        <span>{question.timestamp}</span>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-3 h-3" />
                          <span>Answer</span>
                        </div>
                      </div>
                    </div>
                    <button
                      className={`p-1 rounded ${
                        question.saved 
                          ? 'text-primary' 
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={question.saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Quote */}
        <div className="px-4">
          <Card className="overflow-hidden bg-gradient-to-r from-[#FFF2E4] to-[#FFF8F1] border-primary/10 shadow-sm">
            <CardContent className="p-4">
              <div className="text-center">
                <div className="mb-3">
                  <span className="text-2xl">💫</span>
                </div>
                <p className="text-sm font-medium text-foreground mb-2 leading-6">
                  "Whenever righteousness declines and unrighteousness increases, I manifest myself."
                </p>
                <p className="text-xs text-muted-foreground">
                  Bhagavad Gita 4.7
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MobileLayout>
  );
}