import { useState } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Play, 
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  BookOpen,
  MessageCircle,
  Plus,
  Heart,
  Share2,
  RotateCcw,
  Settings
} from "lucide-react";

interface ShlokaReaderScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function ShlokaReaderScreen({ onBack, onNavigate }: ShlokaReaderScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentVerse, setCurrentVerse] = useState(1);
  const [audioProgress, setAudioProgress] = useState(23);
  const [isLiked, setIsLiked] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const currentShloka = {
    chapter: 2,
    verse: 47,
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    transliteration: "karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo 'stv akarmaṇi",
    translation: "You have the right to perform your prescribed duty, but not to the fruits of action. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty.",
    meaning: "This verse teaches the fundamental principle of Karma Yoga - performing one's duty without attachment to results. Krishna explains that while we must act according to our dharma, we should not be driven by desire for specific outcomes, nor should we avoid action altogether.",
    audioUrl: "/audio/chapter2-verse47.mp3",
    duration: "2:45"
  };

  const relatedVerses = [
    { chapter: 2, verse: 46, title: "As a reservoir contains water..." },
    { chapter: 2, verse: 48, title: "Be steadfast in yoga, O Arjuna..." },
    { chapter: 3, verse: 8, title: "Perform your prescribed duty..." },
    { chapter: 18, verse: 66, title: "Abandon all varieties of religion..." }
  ];

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const nextVerse = () => {
    setCurrentVerse(prev => prev + 1);
  };

  const previousVerse = () => {
    setCurrentVerse(prev => Math.max(1, prev - 1));
  };

  return (
    <MobileLayout
      title={`Chapter ${currentShloka.chapter}, Verse ${currentShloka.verse}`}
      showBack
      onBack={onBack}
      showBottomNav={false}
    >
      <div className="space-y-6 pb-4">
        {/* Main Shloka Card */}
        <div className="px-4 pt-4">
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">श्लोक {currentShloka.verse}</CardTitle>
                  <p className="text-sm text-muted-foreground">अध्याय {currentShloka.chapter}</p>
                </div>
                <Badge className="bg-primary text-primary-foreground">
                  Karma Yoga
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Sanskrit Text */}
              <div className="text-center p-6 bg-white/50 rounded-lg">
                <p className="text-lg leading-relaxed font-medium text-foreground mb-4" style={{ fontFamily: 'serif' }}>
                  {currentShloka.sanskrit}
                </p>
                <div className="w-12 h-1 bg-primary mx-auto rounded-full"></div>
              </div>
              
              {/* Audio Controls */}
              <div className="bg-white/70 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Audio Chant</span>
                  <span className="text-sm text-muted-foreground">{currentShloka.duration}</span>
                </div>
                
                <Progress value={audioProgress} className="mb-4" />
                
                <div className="flex items-center justify-center space-x-6">
                  <Button variant="outline" size="sm" onClick={previousVerse}>
                    <SkipBack className="w-4 h-4" />
                  </Button>
                  
                  <Button 
                    size="lg" 
                    className="w-12 h-12 rounded-full bg-primary hover:bg-primary/90"
                    onClick={togglePlayback}
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 text-white ml-1" />
                    )}
                  </Button>
                  
                  <Button variant="outline" size="sm" onClick={nextVerse}>
                    <SkipForward className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex items-center justify-between mt-4 text-sm">
                  <Button variant="ghost" size="sm">
                    <RotateCcw className="w-4 h-4 mr-1" />
                    {playbackSpeed}x
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Volume2 className="w-4 h-4 mr-1" />
                    Volume
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Settings className="w-4 h-4 mr-1" />
                    Settings
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Translation Tabs */}
        <div className="px-4">
          <Tabs defaultValue="translation" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="transliteration">Transliteration</TabsTrigger>
              <TabsTrigger value="translation">Translation</TabsTrigger>
              <TabsTrigger value="meaning">Meaning</TabsTrigger>
            </TabsList>
            
            <TabsContent value="transliteration" className="mt-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm leading-relaxed italic text-muted-foreground">
                    {currentShloka.transliteration}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="translation" className="mt-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm leading-relaxed text-foreground">
                    {currentShloka.translation}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="meaning" className="mt-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm leading-relaxed text-foreground">
                    {currentShloka.meaning}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Action Buttons */}
        <div className="px-4">
          <div className="grid grid-cols-4 gap-3">
            <Button 
              variant="outline" 
              className="flex flex-col h-auto py-3 space-y-1"
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              <span className="text-xs">Like</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="flex flex-col h-auto py-3 space-y-1"
              onClick={() => onNavigate('library-playlist')}
            >
              <Plus className="w-5 h-5" />
              <span className="text-xs">Playlist</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="flex flex-col h-auto py-3 space-y-1"
              onClick={() => onNavigate('share-progress')}
            >
              <Share2 className="w-5 h-5" />
              <span className="text-xs">Share</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="flex flex-col h-auto py-3 space-y-1"
              onClick={() => onNavigate('class-chat')}
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-xs">Discuss</span>
            </Button>
          </div>
        </div>

        {/* Related Verses */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-4">Related Verses</h3>
          <div className="space-y-3">
            {relatedVerses.map((verse, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">
                        Chapter {verse.chapter}, Verse {verse.verse}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {verse.title}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <BookOpen className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="px-4">
          <Card className="bg-accent/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <Button variant="outline" onClick={previousVerse}>
                  <SkipBack className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                
                <div className="text-center">
                  <p className="text-sm font-medium">Chapter 2</p>
                  <p className="text-xs text-muted-foreground">47 of 72 verses</p>
                </div>
                
                <Button onClick={nextVerse}>
                  Next
                  <SkipForward className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MobileLayout>
  );
}