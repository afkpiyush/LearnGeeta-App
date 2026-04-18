import { useState } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  Search,
  Clock,
  Share2,
  Bookmark,
  MessageCircle,
  Heart,
  Filter,
  TrendingUp,
  Globe,
  MapPin,
  Calendar,
  Users,
  Play
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface NewsScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
}

export function NewsScreen({ activeTab, onTabChange, onNavigate }: NewsScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBy, setFilterBy] = useState("all");
  const [savedArticles, setSavedArticles] = useState<string[]>([]);
  const [likedArticles, setLikedArticles] = useState<string[]>([]);

  const categories = [
    { id: "all", name: "All", count: 156 },
    { id: "festivals", name: "Festivals", count: 23 },
    { id: "teachings", name: "Teachings", count: 45 },
    { id: "events", name: "Events", count: 34 },
    { id: "community", name: "Community", count: 28 },
    { id: "wellness", name: "Wellness", count: 26 }
  ];

  const newsArticles = [
    {
      id: 1,
      title: "Global Gita Jayanti Celebrations Set Records Worldwide",
      subtitle: "Millions participate in simultaneous Bhagavad Gita recitations across 150 countries",
      content: "This year's Gita Jayanti celebration saw unprecedented participation with over 2 million people joining synchronized recitations...",
      image: "https://images.unsplash.com/photo-1735130404737-79dd6e4b7c5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjBuZXdzJTIwdGVtcGxlJTIwZmVzdGl2YWwlMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NTk1Mjc3Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "festivals",
      author: "Spiritual News Team",
      publishedAt: "2 hours ago",
      readTime: "3 min read",
      likes: 1247,
      comments: 89,
      location: "Global",
      featured: true,
      trending: true
    },
    {
      id: 2,
      title: "New Research Shows Meditation's Impact on Brain Health",
      subtitle: "Harvard study reveals significant changes in brain structure after 8 weeks of practice",
      content: "A groundbreaking study from Harvard Medical School has demonstrated measurable changes in brain regions associated with learning and memory...",
      image: "https://images.unsplash.com/photo-1647796853261-a4112c2ba315?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx5b2dhJTIwbWVkaXRhdGlvbiUyMHNwaXJpdHVhbCUyMHByYWN0aWNlJTIwbmV3c3xlbnwxfHx8fDE3NTk1Mjc3MzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "wellness",
      author: "Dr. Sarah Chen",
      publishedAt: "5 hours ago",
      readTime: "5 min read",
      likes: 892,
      comments: 156,
      location: "Boston, USA",
      featured: false,
      trending: true
    },
    {
      id: 3,
      title: "Ancient Manuscripts Discovered in Himalayan Monastery",
      subtitle: "Rare Sanskrit texts dating back 1,000 years found in Tibetan monastery",
      content: "Archaeologists have uncovered a treasure trove of ancient Sanskrit manuscripts in a remote Himalayan monastery...",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop",
      category: "teachings",
      author: "Dr. Rajesh Sharma",
      publishedAt: "1 day ago",
      readTime: "4 min read",
      likes: 567,
      comments: 78,
      location: "Tibet",
      featured: false,
      trending: false
    },
    {
      id: 4,
      title: "LearnGeeta Community Reaches 1 Million Members",
      subtitle: "Platform celebrates milestone with special courses and events",
      content: "The LearnGeeta spiritual learning platform has officially reached one million registered members worldwide...",
      image: "https://images.unsplash.com/photo-1542315099045-93937d70c67a?w=400&h=250&fit=crop",
      category: "community",
      author: "Community Team",
      publishedAt: "2 days ago",
      readTime: "2 min read",
      likes: 2134,
      comments: 445,
      location: "Global",
      featured: false,
      trending: false
    },
    {
      id: 5,
      title: "International Yoga Day: 200 Cities Join Virtual Event",
      subtitle: "Largest online yoga session brings together practitioners globally",
      content: "This year's International Yoga Day celebration featured the largest virtual yoga session in history...",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
      category: "events",
      author: "Yoga Alliance",
      publishedAt: "3 days ago",
      readTime: "3 min read",
      likes: 1456,
      comments: 234,
      location: "Global",
      featured: false,
      trending: false
    }
  ];

  const toggleSave = (articleId: string) => {
    setSavedArticles(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  };

  const toggleLike = (articleId: string) => {
    setLikedArticles(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "festivals": return "bg-orange-100 text-orange-800";
      case "teachings": return "bg-blue-100 text-blue-800";
      case "events": return "bg-green-100 text-green-800";
      case "community": return "bg-purple-100 text-purple-800";
      case "wellness": return "bg-pink-100 text-pink-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const featuredArticle = newsArticles.find(article => article.featured);
  const regularArticles = newsArticles.filter(article => !article.featured);

  return (
    <MobileLayout
      title="News & Updates"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
    >
      <div className="space-y-6 pb-4">
        {/* Search and Filter */}
        <div className="px-4 pt-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search news and updates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center justify-between">
            <Select value={filterBy} onValueChange={setFilterBy}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="px-4">
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={filterBy === category.id ? "default" : "outline"}
                size="sm"
                className="flex-shrink-0"
                onClick={() => setFilterBy(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Trending Section */}
        <div className="px-4">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Trending Now</h3>
          </div>
          
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {newsArticles.filter(article => article.trending).slice(0, 3).map((article) => (
              <Card key={article.id} className="flex-shrink-0 w-64 cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-3">
                  <div className="flex space-x-3">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-16 h-12 object-cover rounded flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-foreground line-clamp-2 mb-1">
                        {article.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{article.publishedAt}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <div className="px-4">
            <h3 className="font-semibold text-foreground mb-4">Featured Story</h3>
            
            <Card className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
              <div className="relative">
                <ImageWithFallback
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge className={getCategoryColor(featuredArticle.category)}>
                      {featuredArticle.category}
                    </Badge>
                    {featuredArticle.trending && (
                      <Badge className="bg-red-500 text-white text-xs">
                        Trending
                      </Badge>
                    )}
                  </div>
                  
                  <h2 className="text-lg font-bold mb-2">{featuredArticle.title}</h2>
                  <p className="text-sm opacity-90 mb-3">{featuredArticle.subtitle}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{featuredArticle.publishedAt}</span>
                      </div>
                      <span>•</span>
                      <span>{featuredArticle.readTime}</span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span>{featuredArticle.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Regular Articles */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-4">Latest News</h3>
          
          <div className="space-y-4">
            {regularArticles.map((article) => {
              const isSaved = savedArticles.includes(article.id.toString());
              const isLiked = likedArticles.includes(article.id.toString());
              
              return (
                <Card key={article.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex space-x-3">
                      <ImageWithFallback
                        src={article.image}
                        alt={article.title}
                        className="w-24 h-18 object-cover rounded flex-shrink-0"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <Badge variant="outline" className={`text-xs ${getCategoryColor(article.category)}`}>
                                {article.category}
                              </Badge>
                              {article.trending && (
                                <TrendingUp className="w-3 h-3 text-red-500" />
                              )}
                            </div>
                            
                            <h4 className="font-medium text-foreground line-clamp-2 mb-1">
                              {article.title}
                            </h4>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                              {article.subtitle}
                            </p>
                          </div>
                          
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="p-1"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSave(article.id.toString());
                            }}
                          >
                            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current text-primary' : ''}`} />
                          </Button>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                          <div className="flex items-center space-x-3">
                            <span>{article.author}</span>
                            <span>•</span>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{article.publishedAt}</span>
                            </div>
                            <span>•</span>
                            <span>{article.readTime}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleLike(article.id.toString());
                              }}
                              className="flex items-center space-x-1 hover:text-red-500"
                            >
                              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current text-red-500' : ''}`} />
                              <span>{article.likes}</span>
                            </button>
                            
                            <div className="flex items-center space-x-1">
                              <MessageCircle className="w-4 h-4" />
                              <span>{article.comments}</span>
                            </div>
                          </div>
                          
                          <Button variant="ghost" size="sm" className="p-1">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Load More */}
        <div className="px-4">
          <Button variant="outline" className="w-full">
            Load More Articles
          </Button>
        </div>
      </div>
    </MobileLayout>
  );
}