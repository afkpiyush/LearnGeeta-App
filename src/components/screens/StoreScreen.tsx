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
  ShoppingCart,
  Star,
  Filter,
  Heart,
  Share2,
  Play,
  Book,
  Headphones,
  Grid3X3,
  List,
  Plus,
  Minus,
  Download,
  Check
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface StoreScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

export function StoreScreen({ activeTab, onTabChange, onNavigate, userProfile }: StoreScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState("popular");
  const [cartItems, setCartItems] = useState<string[]>([]);

  const categories = [
    { id: "books", name: "Books", count: 234 },
    { id: "courses", name: "Courses", count: 45 },
    { id: "audio", name: "Audio", count: 128 },
    { id: "accessories", name: "Accessories", count: 67 },
    { id: "gifts", name: "Gifts", count: 89 }
  ];

  const featuredProducts = [
    {
      id: 1,
      title: "Bhagavad Gita As It Is",
      subtitle: "Complete commentary by A.C. Bhaktivedanta Swami",
      price: "Free",
      originalPrice: "",
      rating: 4.9,
      reviews: 1247,
      image: "https://images.unsplash.com/photo-1709639288004-843810cd937b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjBib29rcyUyMG1lZGl0YXRpb24lMjBpdGVtcyUyMHN0b3JlfGVufDF8fHx8MTc1OTUyNzY2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      type: "book",
      category: "books",
      discount: "",
      bestseller: true
    },
    {
      id: 2,
      title: "Complete Gita Audio Course",
      subtitle: "18 chapters with Sanskrit pronunciation",
      price: "Free",
      originalPrice: "",
      rating: 4.8,
      reviews: 589,
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=200&fit=crop",
      type: "course",
      category: "courses",
      discount: "",
      duration: "24 hours"
    },
    {
      id: 3,
      title: "Meditation Cushion Set",
      subtitle: "Organic cotton with traditional patterns",
      price: "Free",
      originalPrice: "",
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=300&h=200&fit=crop",
      type: "accessory",
      category: "accessories",
      discount: ""
    },
    {
      id: 4,
      title: "Krishna Flute Music Collection",
      subtitle: "Peaceful instrumental for meditation",
      price: "Free",
      originalPrice: "",
      rating: 4.6,
      reviews: 892,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop",
      type: "audio",
      category: "audio",
      discount: "",
      duration: "3 hours"
    },
    {
      id: 5,
      title: "Spiritual Diary 2024",
      subtitle: "Daily verses and reflection space",
      price: "Free",
      originalPrice: "",
      rating: 4.5,
      reviews: 267,
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
      type: "accessory",
      category: "gifts",
      discount: ""
    },
    {
      id: 6,
      title: "Advanced Meditation Course",
      subtitle: "12-week guided program",
      price: "Free",
      originalPrice: "",
      rating: 4.9,
      reviews: 445,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
      type: "course",
      category: "courses",
      discount: "",
      duration: "12 weeks"
    }
  ];

  const toggleCart = (productId: string) => {
    setCartItems(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "book": return Book;
      case "course": return Play;
      case "audio": return Headphones;
      default: return Book;
    }
  };

  return (
    <MobileLayout
      title="Store"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
    >
      <div className="space-y-6 pb-4">
        {/* Header with Library */}
        <div className="px-4 pt-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Free Library</h2>
            <Button variant="outline" size="sm" className="relative">
              <Book className="w-4 h-4" />
              {cartItems.length > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs">
                  {cartItems.length}
                </Badge>
              )}
            </Button>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search books, courses, accessories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4" />
              </Button>
              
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

        {/* Categories */}
        <div className="px-4">
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="outline"
                size="sm"
                className="flex-shrink-0"
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="px-4">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 gap-4">
              {featuredProducts.map((product) => {
                const TypeIcon = getTypeIcon(product.type);
                const isInCart = cartItems.includes(product.id.toString());
                
                return (
                  <Card key={product.id} className="overflow-hidden">
                    <div className="relative">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.title}
                        className="w-full h-32 object-cover"
                      />
                      
                      {/* Badges */}
                      <div className="absolute top-2 left-2 space-y-1">
                        {product.discount && (
                          <Badge className="bg-red-500 text-white text-xs">
                            {product.discount}
                          </Badge>
                        )}
                        {product.bestseller && (
                          <Badge className="bg-yellow-500 text-black text-xs">
                            Bestseller
                          </Badge>
                        )}
                      </div>
                      
                      {/* Type Icon */}
                      <div className="absolute top-2 right-2">
                        <div className="w-6 h-6 bg-black/50 rounded-full flex items-center justify-center">
                          <TypeIcon className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      
                      {/* Wishlist */}
                      <div className="absolute bottom-2 right-2">
                        <Button variant="ghost" size="sm" className="w-8 h-8 p-0 bg-white/80 hover:bg-white">
                          <Heart className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <CardContent className="p-3">
                      <h4 className="font-medium text-foreground text-sm mb-1 line-clamp-2">
                        {product.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                        {product.subtitle}
                      </p>
                      
                      {/* Rating */}
                      <div className="flex items-center space-x-1 mb-2">
                        <Star className="w-3 h-3 text-yellow-500 fill-current" />
                        <span className="text-xs text-foreground">{product.rating}</span>
                        <span className="text-xs text-muted-foreground">({product.reviews})</span>
                      </div>
                      
                      {/* Duration for courses/audio */}
                      {product.duration && (
                        <p className="text-xs text-muted-foreground mb-2">{product.duration}</p>
                      )}
                      
                      {/* Price */}
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="font-bold text-foreground">{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-xs text-muted-foreground line-through">
                            {product.originalPrice}
                          </span>
                        )}
                      </div>
                      
                      {/* Access Button */}
                      <Button 
                        size="sm" 
                        className="w-full"
                        variant={isInCart ? "outline" : "default"}
                        onClick={() => toggleCart(product.id.toString())}
                      >
                        {isInCart ? (
                          <>
                            <Check className="w-3 h-3 mr-1" />
                            Accessed
                          </>
                        ) : (
                          <>
                            <Download className="w-3 h-3 mr-1" />
                            Access Free
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              {featuredProducts.map((product) => {
                const TypeIcon = getTypeIcon(product.type);
                const isInCart = cartItems.includes(product.id.toString());
                
                return (
                  <Card key={product.id}>
                    <CardContent className="p-4">
                      <div className="flex space-x-3">
                        <div className="relative flex-shrink-0">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.title}
                            className="w-20 h-16 object-cover rounded"
                          />
                          <div className="absolute top-1 right-1">
                            <TypeIcon className="w-3 h-3 text-white bg-black/50 rounded-full p-0.5" />
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="font-medium text-foreground">{product.title}</h4>
                            <Button variant="ghost" size="sm" className="p-1">
                              <Heart className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-2">{product.subtitle}</p>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="flex items-center space-x-1 mb-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                <span className="text-sm">{product.rating}</span>
                                <span className="text-xs text-muted-foreground">({product.reviews})</span>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                <span className="font-bold text-foreground">{product.price}</span>
                                {product.originalPrice && (
                                  <span className="text-sm text-muted-foreground line-through">
                                    {product.originalPrice}
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            <Button 
                              size="sm"
                              variant={isInCart ? "outline" : "default"}
                              onClick={() => toggleCart(product.id.toString())}
                            >
                              {isInCart ? "Accessed" : "Access"}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Floating Library Summary */}
        {cartItems.length > 0 && (
          <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 w-full max-w-[390px] px-4">
            <Card className="bg-primary text-primary-foreground shadow-lg">
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{cartItems.length} items accessed</p>
                    <p className="text-sm opacity-90">All content is free!</p>
                  </div>
                  <Button variant="secondary" size="sm">
                    My Library
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </MobileLayout>
  );
}