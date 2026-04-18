import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  Play, 
  Book, 
  Headphones,
  Lock,
  Grid3X3,
  List,
  Filter,
  Download,
  Plus,
  Clock,
  Eye,
  Heart
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface LibraryScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

export function LibraryScreen({ activeTab, onTabChange, onNavigate, userProfile }: LibraryScreenProps) {
  console.log('[LibraryScreen] 📚 Rendering with userProfile:', userProfile?.full_name);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterBy, setFilterBy] = useState('all');
  const { completedVideos, completeVideo } = useAuth();

  const mediaItems = [
    {
      id: 1,
      title: "Chapter 1: The Yoga of Arjuna's Despondency",
      type: "video",
      duration: "45:23",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop",
      isLocked: false,
      views: 2547,
      rating: 4.8,
      teacher: "Dr. Ashu Goyal ji"
    },
    {
      id: 2,
      title: "Understanding Karma Yoga",
      type: "audio",
      duration: "32:15",
      thumbnail: "https://images.unsplash.com/photo-1544077960-604201fe74bc?w=300&h=200&fit=crop",
      isLocked: false,
      views: 1834,
      rating: 4.9,
      teacher: "Dr. Rajesh Kumar"
    },
    {
      id: 3,
      title: "Sanskrit Pronunciation Guide",
      type: "pdf",
      duration: "PDF",
      thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
      isLocked: false,
      views: 956,
      rating: 4.7,
      teacher: "Jyoti Shukla ji"
    },
    {
      id: 4,
      title: "Advanced Meditation Techniques",
      type: "video",
      duration: "1:12:45",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
      isLocked: true,
      views: 3421,
      rating: 5.0,
      teacher: "Rupal Shukla ji"
    },
    {
      id: 5,
      title: "Bhakti Yoga Chants Collection",
      type: "audio",
      duration: "2:34:12",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop",
      isLocked: false,
      views: 1267,
      rating: 4.6,
      teacher: "Kavita Verma ji"
    },
    {
      id: 6,
      title: "Gita Study Workbook",
      type: "pdf",
      duration: "PDF",
      thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&h=200&fit=crop",
      isLocked: false,
      views: 2891,
      rating: 4.8,
      teacher: "Multiple Authors"
    }
  ];

  const playlists = [
    {
      id: 1,
      title: "My Learning Journey",
      count: 12,
      duration: "8h 45m",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      isCustom: true
    },
    {
      id: 2,
      title: "Meditation Collection",
      count: 8,
      duration: "3h 20m",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=150&h=150&fit=crop",
      isCustom: true
    },
    {
      id: 3,
      title: "Chapter 2: Complete Series",
      count: 15,
      duration: "12h 15m",
      thumbnail: "https://images.unsplash.com/photo-1544077960-604201fe74bc?w=150&h=150&fit=crop",
      isCustom: false
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Play;
      case 'audio': return Headphones;
      case 'pdf': return Book;
      default: return Play;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'text-red-500';
      case 'audio': return 'text-green-500';
      case 'pdf': return 'text-blue-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <MobileLayout
      title="Library"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
    >
      <div className="pb-4">
        <Tabs defaultValue="media" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mx-4 mb-6">
            <TabsTrigger value="media">Media</TabsTrigger>
            <TabsTrigger value="playlists">Playlists</TabsTrigger>
          </TabsList>
          
          <TabsContent value="media" className="space-y-4">
            {/* Controls */}
            <div className="px-4">
              <div className="flex items-center justify-between space-x-3">
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Content</SelectItem>
                    <SelectItem value="video">Videos</SelectItem>
                    <SelectItem value="audio">Audio</SelectItem>
                    <SelectItem value="pdf">Documents</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="flex space-x-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Media Grid/List */}
            <div className="px-4">
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-2 gap-3">
                  {mediaItems.map((item) => {
                    const TypeIcon = getTypeIcon(item.type);
                    return (
                      <Card 
                        key={item.id} 
                        className={`overflow-hidden cursor-pointer hover:shadow-md transition-shadow relative ${completedVideos.includes(item.id) ? 'ring-2 ring-primary ring-offset-1' : ''}`}
                        onClick={() => {
                          if (item.type === 'video' && !item.isLocked) {
                            completeVideo(item.id);
                            // Also mock "navigating" by dispatching a global mock if needed, but completeVideo handles progress
                          }
                        }}
                      >
                        <div className="relative">
                          <ImageWithFallback
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-full h-24 object-cover"
                          />
                          <div className="absolute inset-0 bg-black/20" />
                          
                          {/* Duration and Type / Completed Badge */}
                          <div className="absolute bottom-2 left-2">
                            {completedVideos.includes(item.id) ? (
                              <Badge className="bg-green-500 text-white border-green-600 text-xs shadow-sm">
                                ✓ Completed
                              </Badge>
                            ) : (
                              <Badge className={`${getTypeColor(item.type)} bg-black/70 text-white text-xs`}>
                                {item.duration}
                              </Badge>
                            )}
                          </div>
                          
                          {/* Lock Icon */}
                          {item.isLocked && (
                            <div className="absolute top-2 right-2">
                              <Lock className="w-4 h-4 text-white" />
                            </div>
                          )}
                          
                          {/* Play/Type Icon */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                              <TypeIcon className="w-4 h-4 text-white" />
                            </div>
                          </div>
                        </div>
                        
                        <CardContent className="p-3">
                          <h4 className="font-medium text-sm text-foreground line-clamp-2 mb-1">
                            {item.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mb-2">
                            {item.teacher}
                          </p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center">
                              <Eye className="w-3 h-3 mr-1" />
                              {item.views}
                            </div>
                            <div className="flex items-center">
                              <Heart className="w-3 h-3 mr-1" />
                              {item.rating}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  {mediaItems.map((item) => {
                    const TypeIcon = getTypeIcon(item.type);
                    return (
                      <Card 
                        key={item.id} 
                        className={`cursor-pointer hover:shadow-md transition-shadow ${completedVideos.includes(item.id) ? 'border-primary/50 bg-primary/5' : ''}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className="relative">
                              <ImageWithFallback
                                src={item.thumbnail}
                                alt={item.title}
                                className="w-16 h-12 object-cover rounded"
                              />
                              <div className="absolute inset-0 bg-black/20 rounded flex items-center justify-center">
                                <TypeIcon className={`w-4 h-4 ${getTypeColor(item.type)}`} />
                              </div>
                              {item.isLocked && (
                                <div className="absolute -top-1 -right-1">
                                  <Lock className="w-3 h-3 text-muted-foreground" />
                                </div>
                              )}
                            </div>
                            
                            <div className="flex-1">
                              <h4 className="font-medium text-foreground mb-1">{item.title}</h4>
                              <p className="text-sm text-muted-foreground mb-1">{item.teacher}</p>
                              <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                                <span>{item.duration}</span>
                                <span>{item.views} views</span>
                                <span>★ {item.rating}</span>
                              </div>
                            </div>
                            
                            <div className="flex space-x-2">
                              {completedVideos.includes(item.id) && (
                                <Badge variant="secondary" className="mr-2 text-green-600 bg-green-50">✓ Done</Badge>
                              )}
                              <Button size="sm" variant="outline">
                                <Plus className="w-4 h-4" />
                              </Button>
                              <Button 
                                size="sm"
                                onClick={() => {
                                  if (item.type === 'video' && !item.isLocked) {
                                    completeVideo(item.id);
                                  }
                                }}
                              >
                                <Play className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="playlists" className="space-y-4">
            <div className="px-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">My Playlists</h3>
                <Button size="sm" variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Create
                </Button>
              </div>
              
              <div className="space-y-3">
                {playlists.map((playlist) => (
                  <Card key={playlist.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <ImageWithFallback
                          src={playlist.thumbnail}
                          alt={playlist.title}
                          className="w-16 h-16 object-cover rounded"
                        />
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-foreground">{playlist.title}</h4>
                            {playlist.isCustom && (
                              <Badge variant="secondary" className="text-xs">Custom</Badge>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {playlist.count} items • {playlist.duration}
                          </div>
                        </div>
                        
                        <Button size="sm" variant="outline">
                          <Play className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MobileLayout>
  );
}