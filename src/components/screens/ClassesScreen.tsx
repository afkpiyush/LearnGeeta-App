import { useState, useEffect } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Checkbox } from "../ui/checkbox";
import { 
  Clock, 
  Users, 
  Calendar,
  MapPin,
  Star,
  Play,
  Book,
  Mic,
  ChevronRight,
  Filter,
  X
} from "lucide-react";
import { getUserClasses } from "../../utils/database";

interface ClassesScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

// Category definitions
export const CLASS_CATEGORIES = {
  ENROLL_COURSES: {
    label: "Enroll Courses",
    items: [
      { id: "bgita-l1", name: "Srimad Bhagwad Gita (L1)", shortName: "BG L1" },
      { id: "bgita-l2", name: "Srimad Bhagwad Gita (L2)", shortName: "BG L2" },
      { id: "bgita-l3", name: "Srimad Bhagwad Gita (L3)", shortName: "BG L3" },
      { id: "bgita-l4", name: "Srimad Bhagwad Gita (L4)", shortName: "BG L4" },
      { id: "kk", name: "Kanthastikaran (KK)", shortName: "KK" },
      { id: "svsn", name: "Shri VishnuSahastranam (SVSN)", shortName: "SVSN" },
      { id: "rrs", name: "Shri RamRaksha Stotram", shortName: "RRS" }
    ]
  },
  OPEN_COURSES: {
    label: "Open Courses",
    items: [
      { id: "extra", name: "Extra Classes", shortName: "Extra" },
      { id: "grammar", name: "Grammar Classes", shortName: "Grammar" }
    ]
  }
};

export function ClassesScreen({ activeTab, onTabChange, onNavigate, userProfile }: ClassesScreenProps) {
  console.log('[ClassesScreen] 🎓 Rendering with userProfile:', userProfile?.full_name);
  
  const [sortBy, setSortBy] = useState("upcoming");
  const [showEnrollSheet, setShowEnrollSheet] = useState(false);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [myClasses, setMyClasses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Filter states
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);

  // Fetch user's enrolled classes from database
  useEffect(() => {
    const fetchClasses = async () => {
      if (!userProfile?.profile_id) {
        console.log('[ClassesScreen] ⚠️ No profile_id, using fallback data');
        setMyClasses(getFallbackClasses());
        setIsLoading(false);
        return;
      }

      console.log('[ClassesScreen] 📡 Fetching classes for profile:', userProfile.profile_id);
      setIsLoading(true);
      
      try {
        const classes = await getUserClasses(userProfile.profile_id);
        console.log('[ClassesScreen] ✅ Fetched classes:', classes.length);
        
        // Transform database data to match UI expectations
        const transformedClasses = classes.map((enrollment: any) => ({
          id: enrollment.batch_id,
          title: enrollment.class_batches?.level_name || 'Class',
          teacher: enrollment.class_batches?.users?.full_name || 'Teacher',
          avatar: enrollment.class_batches?.users?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(enrollment.class_batches?.users?.full_name || 'Teacher')}&background=F57C00&color=fff`,
          batch: enrollment.class_batches?.group_name || 'Batch',
          time: formatTime(enrollment.class_batches?.start_time, enrollment.class_batches?.end_time),
          nextClass: 'Check schedule',
          progress: enrollment.progress_percent || 0,
          rating: 4.8,
          students: enrollment.class_batches?.capacity || 0,
          category: 'bgita-l1', // Default, should come from database
          categoryName: 'BG L1'
        }));
        
        setMyClasses(transformedClasses);
      } catch (error) {
        console.error('[ClassesScreen] ❌ Error fetching classes:', error);
        setMyClasses(getFallbackClasses());
      } finally {
        setIsLoading(false);
      }
    };

    fetchClasses();
  }, [userProfile]);

  const formatTime = (startTime?: string, endTime?: string) => {
    if (!startTime || !endTime) return 'TBD';
    const start = new Date(startTime);
    const end = new Date(endTime);
    return `${start.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })} - ${end.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
  };

  const getFallbackClasses = () => {
    return [
      {
        id: 1,
        title: "Level-1 (GITA GUNJAN)",
        levelNumber: 1,
        category: "bgita-l1",
        categoryName: "BG L1"
      },
      {
        id: 2,
        title: "Level-2 (GITA PATHAK)",
        levelNumber: 2,
        category: "bgita-l2",
        categoryName: "BG L2"
      },
      {
        id: 3,
        title: "Level-3 (GITA PATHIK)",
        levelNumber: 3,
        category: "bgita-l3",
        categoryName: "BG L3"
      },
      {
        id: 4,
        title: "Level-4 (GITA VRATI)",
        levelNumber: 4,
        category: "bgita-l4",
        categoryName: "BG L4"
      }
    ];
  };

  const allDiscoverClasses = [
    {
      id: 3,
      title: "Bhagavad Gita - Level 1",
      teacher: "Rupal Shukla ji",
      avatar: "https://ui-avatars.com/api/?name=Rupal+Shukla&background=34A853&color=fff",
      description: "Foundation course for beginners learning the Gita",
      duration: "12 weeks",
      level: "Beginner",
      price: "Free",
      rating: 4.9,
      students: 234,
      startDate: "Nov 15, 2024",
      language: "English/Hindi",
      schedule: "Mon, Wed, Fri - 6:00 AM",
      category: "bgita-l1",
      categoryName: "BG L1"
    },
    {
      id: 4,
      title: "Bhagavad Gita - Level 2",
      teacher: "Prof. Anjali Gupta",
      avatar: "https://ui-avatars.com/api/?name=Prof+Anjali+Gupta&background=F9A825&color=fff",
      description: "Deep dive into Karma Yoga and its practical applications",
      duration: "12 weeks",
      level: "Intermediate",
      price: "Free",
      rating: 4.7,
      students: 156,
      startDate: "Nov 20, 2024",
      language: "English",
      schedule: "Tue, Thu - 8:00 PM",
      category: "bgita-l2",
      categoryName: "BG L2"
    },
    {
      id: 5,
      title: "Bhagavad Gita - Level 3",
      teacher: "Mata Lakshmi Devi",
      avatar: "https://ui-avatars.com/api/?name=Mata+Lakshmi+Devi&background=E91E63&color=fff",
      description: "Advanced study of Bhakti Yoga and devotion",
      duration: "12 weeks",
      level: "Advanced",
      price: "Free",
      rating: 5.0,
      students: 89,
      startDate: "Nov 18, 2024",
      language: "Hindi/Sanskrit",
      schedule: "Daily - 5:30 AM",
      category: "bgita-l3",
      categoryName: "BG L3"
    },
    {
      id: 6,
      title: "Bhagavad Gita - Level 4",
      teacher: "Swami Prakashananda ji",
      avatar: "https://ui-avatars.com/api/?name=Swami+Prakashananda&background=9C27B0&color=fff",
      description: "Mastery level - Jnana Yoga and self-realization",
      duration: "12 weeks",
      level: "Advanced",
      price: "Free",
      rating: 4.9,
      students: 67,
      startDate: "Dec 1, 2024",
      language: "Sanskrit/Hindi",
      schedule: "Mon, Wed, Fri - 7:00 PM",
      category: "bgita-l4",
      categoryName: "BG L4"
    },
    {
      id: 7,
      title: "Kanthastikaran (Memorization)",
      teacher: "Pt. Ramesh Sharma ji",
      avatar: "https://ui-avatars.com/api/?name=Pt+Ramesh+Sharma&background=FF5722&color=fff",
      description: "Memorize shlokas with proper pronunciation",
      duration: "8 weeks",
      level: "All Levels",
      price: "Free",
      rating: 4.8,
      students: 145,
      startDate: "Nov 25, 2024",
      language: "Sanskrit/Hindi",
      schedule: "Daily - 6:00 AM",
      category: "kk",
      categoryName: "KK"
    },
    {
      id: 8,
      title: "Vishnu Sahasranam Study",
      teacher: "Dr. Krishna Murthy",
      avatar: "https://ui-avatars.com/api/?name=Dr+Krishna+Murthy&background=2196F3&color=fff",
      description: "Learn the 1000 names of Lord Vishnu",
      duration: "6 weeks",
      level: "Intermediate",
      price: "Free",
      rating: 4.9,
      students: 112,
      startDate: "Dec 5, 2024",
      language: "Sanskrit/Telugu",
      schedule: "Sat, Sun - 8:00 AM",
      category: "svsn",
      categoryName: "SVSN"
    },
    {
      id: 9,
      title: "Ram Raksha Stotram",
      teacher: "Pandit Anil Joshi ji",
      avatar: "https://ui-avatars.com/api/?name=Pandit+Anil+Joshi&background=FF9800&color=fff",
      description: "Protective hymn dedicated to Lord Rama",
      duration: "4 weeks",
      level: "Beginner",
      price: "Free",
      rating: 4.7,
      students: 98,
      startDate: "Nov 22, 2024",
      language: "Hindi/Sanskrit",
      schedule: "Tue, Thu - 6:30 AM",
      category: "rrs",
      categoryName: "RRS"
    },
    {
      id: 10,
      title: "Sanskrit Grammar Basics",
      teacher: "Prof. Vidya Sharma",
      avatar: "https://ui-avatars.com/api/?name=Prof+Vidya+Sharma&background=4CAF50&color=fff",
      description: "Foundation of Sanskrit grammar for scripture study",
      duration: "10 weeks",
      level: "Beginner",
      price: "Free",
      rating: 4.6,
      students: 203,
      startDate: "Dec 10, 2024",
      language: "English/Hindi",
      schedule: "Mon, Wed, Fri - 7:30 PM",
      category: "grammar",
      categoryName: "Grammar"
    },
    {
      id: 11,
      title: "Special Gita Discourse Series",
      teacher: "Guruji Ramanand",
      avatar: "https://ui-avatars.com/api/?name=Guruji+Ramanand&background=795548&color=fff",
      description: "Weekend special classes on various Gita topics",
      duration: "Ongoing",
      level: "All Levels",
      price: "Free",
      rating: 5.0,
      students: 456,
      startDate: "Every Weekend",
      language: "Hindi/English",
      schedule: "Sat, Sun - 5:00 PM",
      category: "extra",
      categoryName: "Extra"
    }
  ];

  // Filter and sort discover classes
  const getFilteredClasses = () => {
    let filtered = [...allDiscoverClasses];

    // Apply category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(cls => selectedCategories.includes(cls.category));
    }

    // Apply level filter
    if (selectedLevels.length > 0) {
      filtered = filtered.filter(cls => selectedLevels.includes(cls.level));
    }

    // Apply sort
    switch (sortBy) {
      case "popular":
        filtered.sort((a, b) => b.students - a.students);
        break;
      case "newest":
        filtered.sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "upcoming":
      default:
        filtered.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
        break;
    }

    return filtered;
  };

  // Filter my classes
  const getFilteredMyClasses = () => {
    let filtered = [...myClasses];

    // Apply category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(cls => selectedCategories.includes(cls.category));
    }

    return filtered;
  };

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleLevelToggle = (level: string) => {
    setSelectedLevels(prev => 
      prev.includes(level)
        ? prev.filter(l => l !== level)
        : [...prev, level]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedLevels([]);
  };

  const activeFilterCount = selectedCategories.length + selectedLevels.length;

  const handleEnroll = (classItem: any) => {
    setSelectedClass(classItem);
    setShowEnrollSheet(true);
  };

  const filteredDiscoverClasses = getFilteredClasses();
  const filteredMyClasses = getFilteredMyClasses();

  return (
    <MobileLayout
      title="My Classes"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate('notifications')}
      onProfile={() => onNavigate('profile')}
      onLogoClick={() => onNavigate('home')}
      userProfile={userProfile}
    >
      <div className="pb-4 bg-[linear-gradient(180deg,#FFF8F0_0%,#FFFFFF_24%,#FFFFFF_100%)]">
        <Tabs defaultValue="my-classes" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mx-4 mb-6 rounded-2xl bg-[#F7EFE6] p-1 shadow-sm border border-[#F0DDC7]">
            <TabsTrigger value="my-classes" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary">
              My Classes
            </TabsTrigger>
            <TabsTrigger value="discover" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary">
              Discover
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="my-classes" className="space-y-4">
            {/* Filter Bar for My Classes */}
            <div className="px-4">
              <div className="flex items-center space-x-3">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="flex-1 rounded-2xl bg-white shadow-sm border border-border/70">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upcoming">Upcoming</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowFilterSheet(true)}
                  className="relative rounded-2xl"
                >
                  <Filter className="w-4 h-4" />
                  {activeFilterCount > 0 && (
                    <Badge 
                      className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                      style={{ backgroundColor: "#F57C00", color: "white" }}
                    >
                      {activeFilterCount}
                    </Badge>
                  )}
                </Button>
              </div>

              {/* Active Filters Display */}
              {activeFilterCount > 0 && (
                <div className="mt-3 flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-muted-foreground">Filters:</span>
                  {selectedCategories.map(catId => {
                    const category = [...CLASS_CATEGORIES.ENROLL_COURSES.items, ...CLASS_CATEGORIES.OPEN_COURSES.items]
                      .find(c => c.id === catId);
                    return (
                      <Badge 
                        key={catId} 
                        variant="secondary"
                        className="text-xs gap-1"
                      >
                        {category?.shortName}
                        <X 
                          className="w-3 h-3 cursor-pointer" 
                          onClick={() => handleCategoryToggle(catId)}
                        />
                      </Badge>
                    );
                  })}
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-xs h-6 rounded-full"
                    onClick={clearFilters}
                  >
                    Clear all
                  </Button>
                </div>
              )}
            </div>

            {/* My Classes */}
            <div className="px-4">
              <div className="space-y-3">
                {filteredMyClasses.length === 0 ? (
                  <Card className="overflow-hidden">
                    <CardContent className="p-8 text-center">
                      <p className="text-muted-foreground">
                        {activeFilterCount > 0 
                          ? "No classes match your filters" 
                          : "No enrolled classes yet"}
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  filteredMyClasses.map((cls) => (
                    <Card key={cls.id} className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="flex items-center justify-between gap-3 p-4">
                          <div 
                            className="flex-1 cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => onNavigate('class-details')}
                          >
                            <h3 
                              className="font-semibold text-base leading-snug text-foreground"
                            >
                              {cls.title}
                            </h3>
                          </div>
                          <Button 
                            size="sm"
                            className="text-xs px-3 py-1.5 h-auto font-medium ml-3 rounded-full shadow-sm"
                            onClick={() => onNavigate('shloka-reader')}
                          >
                            Repeat Level {cls.levelNumber}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="discover" className="space-y-4">
            {/* Filters */}
            <div className="px-4">
              <div className="flex items-center space-x-3">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="flex-1 rounded-2xl bg-white shadow-sm border border-border/70">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upcoming">Upcoming</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowFilterSheet(true)}
                  className="relative rounded-2xl"
                >
                  <Filter className="w-4 h-4" />
                  {activeFilterCount > 0 && (
                    <Badge 
                      className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                      style={{ backgroundColor: "#F57C00", color: "white" }}
                    >
                      {activeFilterCount}
                    </Badge>
                  )}
                </Button>
              </div>

              {/* Active Filters Display */}
              {activeFilterCount > 0 && (
                <div className="mt-3 flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-muted-foreground">Filters:</span>
                  {selectedCategories.map(catId => {
                    const category = [...CLASS_CATEGORIES.ENROLL_COURSES.items, ...CLASS_CATEGORIES.OPEN_COURSES.items]
                      .find(c => c.id === catId);
                    return (
                      <Badge 
                        key={catId} 
                        variant="secondary"
                        className="text-xs gap-1"
                      >
                        {category?.shortName}
                        <X 
                          className="w-3 h-3 cursor-pointer" 
                          onClick={() => handleCategoryToggle(catId)}
                        />
                      </Badge>
                    );
                  })}
                  {selectedLevels.map(level => (
                    <Badge 
                      key={level} 
                      variant="secondary"
                      className="text-xs gap-1"
                    >
                      {level}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => handleLevelToggle(level)}
                      />
                    </Badge>
                  ))}
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-xs h-6 rounded-full"
                    onClick={clearFilters}
                  >
                    Clear all
                  </Button>
                </div>
              )}
            </div>
            
            {/* Upcoming Classes */}
            <div className="px-4">
              <div className="space-y-4">
                {filteredDiscoverClasses.length === 0 ? (
                  <Card className="overflow-hidden">
                    <CardContent className="p-8 text-center">
                      <p className="text-muted-foreground">No classes match your filters</p>
                    </CardContent>
                  </Card>
                ) : (
                  filteredDiscoverClasses.map((cls) => (
                    <Card key={cls.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={cls.avatar} alt={cls.teacher} />
                            <AvatarFallback>{cls.teacher.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-semibold text-foreground">{cls.title}</h3>
                                  <Badge 
                                      variant="outline" 
                                      className="text-xs rounded-full border-primary/30 text-primary bg-primary/5"
                                    >
                                    {cls.categoryName}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">{cls.teacher}</p>
                              </div>
                              <Badge 
                                variant={cls.price === "Free" ? "secondary" : "outline"}
                                className="text-xs"
                              >
                                {cls.price}
                              </Badge>
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-3 leading-6">{cls.description}</p>
                            
                            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-3">
                              <div className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {cls.duration}
                              </div>
                              <div className="flex items-center">
                                <Badge variant="outline" className="text-xs">
                                  {cls.level}
                                </Badge>
                              </div>
                              <div className="flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                {cls.startDate}
                              </div>
                              <div className="flex items-center">
                                <Users className="w-3 h-3 mr-1" />
                                {cls.students} enrolled
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                                <Star className="w-3 h-3 text-yellow-500" />
                                <span>{cls.rating}</span>
                                <span>•</span>
                                <span>{cls.language}</span>
                              </div>
                              <Button 
                                size="sm"
                                className="rounded-full shadow-sm"
                                onClick={() => handleEnroll(cls)}
                              >
                                Enroll Now
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
        
        {/* Filter Sheet */}
        <Sheet open={showFilterSheet} onOpenChange={setShowFilterSheet}>
          <SheetContent side="bottom" className="h-[500px] overflow-y-auto rounded-t-3xl">
            <SheetHeader>
              <SheetTitle className="flex items-center justify-between">
                <span>Filter Classes</span>
                {activeFilterCount > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={clearFilters}
                  >
                    Clear all
                  </Button>
                )}
              </SheetTitle>
            </SheetHeader>
            
            <div className="space-y-6 mt-6">
              {/* Categories */}
              <div>
                <h4 className="font-semibold mb-3">Categories</h4>
                
                {/* Enroll Courses */}
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2">{CLASS_CATEGORIES.ENROLL_COURSES.label}</p>
                  <div className="space-y-2">
                    {CLASS_CATEGORIES.ENROLL_COURSES.items.map(category => (
                      <div key={category.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={category.id}
                          checked={selectedCategories.includes(category.id)}
                          onCheckedChange={() => handleCategoryToggle(category.id)}
                        />
                        <label
                          htmlFor={category.id}
                          className="text-sm cursor-pointer"
                        >
                          {category.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Open Courses */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{CLASS_CATEGORIES.OPEN_COURSES.label}</p>
                  <div className="space-y-2">
                    {CLASS_CATEGORIES.OPEN_COURSES.items.map(category => (
                      <div key={category.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={category.id}
                          checked={selectedCategories.includes(category.id)}
                          onCheckedChange={() => handleCategoryToggle(category.id)}
                        />
                        <label
                          htmlFor={category.id}
                          className="text-sm cursor-pointer"
                        >
                          {category.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Levels */}
              <div>
                <h4 className="font-semibold mb-3">Level</h4>
                <div className="space-y-2">
                  {["Beginner", "Intermediate", "Advanced", "All Levels"].map(level => (
                    <div key={level} className="flex items-center space-x-2">
                      <Checkbox
                        id={`level-${level}`}
                        checked={selectedLevels.includes(level)}
                        onCheckedChange={() => handleLevelToggle(level)}
                      />
                      <label
                        htmlFor={`level-${level}`}
                        className="text-sm cursor-pointer"
                      >
                        {level}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Apply Button */}
              <Button 
                className="w-full rounded-2xl shadow-sm"
                onClick={() => setShowFilterSheet(false)}
              >
                Apply Filters ({activeFilterCount})
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        {/* Enrollment Sheet */}
        <Sheet open={showEnrollSheet} onOpenChange={setShowEnrollSheet}>
          <SheetContent side="bottom" className="h-[400px] rounded-t-3xl">
            <SheetHeader>
              <SheetTitle>Enroll in {selectedClass?.title}</SheetTitle>
            </SheetHeader>
            
            {selectedClass && (
              <div className="space-y-4 mt-6">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={selectedClass.avatar} alt={selectedClass.teacher} />
                    <AvatarFallback>{selectedClass.teacher.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{selectedClass.title}</h3>
                      <Badge 
                        variant="outline" 
                        className="text-xs"
                        style={{ borderColor: "#F57C00", color: "#F57C00" }}
                      >
                        {selectedClass.categoryName}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedClass.teacher}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium">Language Preference</label>
                    <Select defaultValue="english">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi</SelectItem>
                        <SelectItem value="sanskrit">Sanskrit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="bg-muted p-4 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{selectedClass.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Schedule</span>
                      <span className="font-medium">{selectedClass.schedule}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Start Date</span>
                      <span className="font-medium">{selectedClass.startDate}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Price</span>
                      <span className="font-semibold text-primary">{selectedClass.price}</span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full"
                    onClick={() => {
                      setShowEnrollSheet(false);
                      // Handle enrollment logic
                      console.log('[ClassesScreen] 📝 Enrolling in:', selectedClass.title);
                    }}
                  >
                    Confirm Enrollment
                  </Button>
                </div>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </MobileLayout>
  );
}