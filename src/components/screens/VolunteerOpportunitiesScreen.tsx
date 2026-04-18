import { useState } from "react";
import { MobileLayout } from "../MobileLayout";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { 
  Search, 
  Filter, 
  Clock, 
  Users, 
  Target,
  Award,
  TrendingUp,
  CheckCircle2,
  ChevronDown
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { toast } from "sonner@2.0.3";

interface VolunteerOpportunitiesScreenProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (screen: string) => void;
  userProfile?: any;
}

interface Opportunity {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  commitment: string;
  skillsNeeded: string[];
  recognition: 'Certificate' | 'Points' | 'Recognition' | 'Featured';
  matchPercentage: number;
  status: 'available' | 'applied' | 'in-progress';
  spotsLeft: number;
  totalSpots: number;
}

export function VolunteerOpportunitiesScreen({ 
  activeTab, 
  onTabChange, 
  onNavigate,
  userProfile 
}: VolunteerOpportunitiesScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'match' | 'duration'>('latest');
  const [filterSkill, setFilterSkill] = useState<string>('all');
  const [filterDuration, setFilterDuration] = useState<string>('all');
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [showApplyDialog, setShowApplyDialog] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const opportunities: Opportunity[] = [
    {
      id: '1',
      title: 'Social Media Content Creator',
      subtitle: 'Create engaging posts about Gita teachings',
      duration: '4 hrs/week',
      commitment: '3 months',
      skillsNeeded: ['Content Writing', 'Social Media'],
      recognition: 'Certificate',
      matchPercentage: 95,
      status: 'available',
      spotsLeft: 2,
      totalSpots: 3
    },
    {
      id: '2',
      title: 'Graphic Designer for Verse Cards',
      subtitle: 'Design beautiful quote cards for Instagram',
      duration: '6 hrs/week',
      commitment: '2 months',
      skillsNeeded: ['Graphic Design', 'Social Media'],
      recognition: 'Points',
      matchPercentage: 88,
      status: 'available',
      spotsLeft: 1,
      totalSpots: 2
    },
    {
      id: '3',
      title: 'Hindi Translator',
      subtitle: 'Translate Gita content to Hindi',
      duration: '3 hrs/week',
      commitment: 'Ongoing',
      skillsNeeded: ['Translation', 'Content Writing'],
      recognition: 'Certificate',
      matchPercentage: 75,
      status: 'available',
      spotsLeft: 5,
      totalSpots: 5
    },
    {
      id: '4',
      title: 'Video Editor',
      subtitle: 'Edit short reels from Satsang recordings',
      duration: '8 hrs/week',
      commitment: '1 month',
      skillsNeeded: ['Video Editing'],
      recognition: 'Featured',
      matchPercentage: 65,
      status: 'available',
      spotsLeft: 1,
      totalSpots: 1
    },
    {
      id: '5',
      title: 'Community Moderator',
      subtitle: 'Moderate discussions and foster engagement',
      duration: '5 hrs/week',
      commitment: '6 months',
      skillsNeeded: ['Community Management', 'Content Writing'],
      recognition: 'Recognition',
      matchPercentage: 82,
      status: 'applied',
      spotsLeft: 3,
      totalSpots: 5
    },
    {
      id: '6',
      title: 'Event Coordinator',
      subtitle: 'Help organize virtual Satsangs',
      duration: '10 hrs/week',
      commitment: '3 months',
      skillsNeeded: ['Event Planning', 'Community Management'],
      recognition: 'Certificate',
      matchPercentage: 70,
      status: 'available',
      spotsLeft: 2,
      totalSpots: 3
    }
  ];

  const recognitionColors = {
    'Certificate': 'bg-primary text-primary-foreground',
    'Points': 'bg-success text-white',
    'Recognition': 'bg-secondary text-secondary-foreground',
    'Featured': 'bg-gradient-to-r from-primary to-secondary text-white'
  };

  const handleApply = (opportunity: Opportunity) => {
    setSelectedOpportunity(opportunity);
    setShowApplyDialog(true);
  };

  const confirmApply = () => {
    if (selectedOpportunity) {
      toast.success(
        "Application submitted! 🙏",
        {
          description: "The team will review your profile and get back to you soon"
        }
      );
      setShowApplyDialog(false);
      setSelectedOpportunity(null);
    }
  };

  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         opp.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSkill = filterSkill === 'all' || opp.skillsNeeded.includes(filterSkill);
    const matchesDuration = filterDuration === 'all' || opp.duration.includes(filterDuration);
    
    return matchesSearch && matchesSkill && matchesDuration;
  });

  const sortedOpportunities = [...filteredOpportunities].sort((a, b) => {
    if (sortBy === 'match') return b.matchPercentage - a.matchPercentage;
    if (sortBy === 'duration') return parseInt(a.duration) - parseInt(b.duration);
    return 0; // latest (default order)
  });

  return (
    <MobileLayout
      title="Opportunities"
      onBack={() => onNavigate('volunteer-dashboard')}
      activeTab={activeTab}
      onTabChange={onTabChange}
      showBackButton
    >
      <div className="flex flex-col h-full">
        {/* Header with Search and Filter */}
        <div className="px-4 py-4 bg-background border-b space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search opportunities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input-background"
            />
          </div>

          {/* Sort and Filter */}
          <div className="flex items-center space-x-2">
            {/* Sort Dropdown */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="flex-1">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  {sortBy === 'latest' && 'Latest'}
                  {sortBy === 'match' && 'Best Match'}
                  {sortBy === 'duration' && 'Duration'}
                  <ChevronDown className="w-4 h-4 ml-auto" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="max-w-md mx-auto">
                <SheetHeader>
                  <SheetTitle>Sort By</SheetTitle>
                </SheetHeader>
                <div className="space-y-2 mt-4">
                  {[
                    { value: 'latest', label: 'Latest Opportunities' },
                    { value: 'match', label: 'Skill Match %' },
                    { value: 'duration', label: 'Duration (Low to High)' }
                  ].map((option) => (
                    <Button
                      key={option.value}
                      variant={sortBy === option.value ? 'default' : 'outline'}
                      className="w-full justify-start"
                      onClick={() => setSortBy(option.value as any)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>

            {/* Filter */}
            <Sheet open={showFilters} onOpenChange={setShowFilters}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] max-w-md">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                  <SheetDescription>
                    Refine your opportunity search
                  </SheetDescription>
                </SheetHeader>

                <div className="space-y-6 mt-6">
                  {/* Skill Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Skill</label>
                    <div className="space-y-2">
                      {['all', 'Content Writing', 'Social Media', 'Graphic Design', 'Video Editing', 'Translation'].map((skill) => (
                        <Button
                          key={skill}
                          variant={filterSkill === skill ? 'default' : 'outline'}
                          className="w-full justify-start"
                          onClick={() => setFilterSkill(skill)}
                        >
                          {skill === 'all' ? 'All Skills' : skill}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Duration Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Duration</label>
                    <div className="space-y-2">
                      {['all', '1-3 hrs', '4-6 hrs', '7+ hrs'].map((duration) => (
                        <Button
                          key={duration}
                          variant={filterDuration === duration ? 'default' : 'outline'}
                          className="w-full justify-start"
                          onClick={() => setFilterDuration(duration)}
                        >
                          {duration === 'all' ? 'Any Duration' : duration + '/week'}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Clear Filters */}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setFilterSkill('all');
                      setFilterDuration('all');
                      setShowFilters(false);
                    }}
                  >
                    Clear All Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Opportunities List */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {sortedOpportunities.length === 0 ? (
            <div className="text-center py-12">
              <Target className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-foreground mb-2">No opportunities found</h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your filters or search query
              </p>
            </div>
          ) : (
            sortedOpportunities.map((opportunity) => (
              <Card 
                key={opportunity.id}
                className={opportunity.status === 'applied' ? 'border-2 border-success' : ''}
              >
                <CardContent className="p-4">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="text-foreground">{opportunity.title}</h4>
                        {opportunity.matchPercentage >= 80 && (
                          <Badge variant="outline" className="text-xs border-success text-success">
                            {opportunity.matchPercentage}% match
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{opportunity.subtitle}</p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex items-center space-x-4 mb-3 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {opportunity.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {opportunity.spotsLeft}/{opportunity.totalSpots} spots
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {opportunity.skillsNeeded.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  {/* Recognition & CTA */}
                  <div className="flex items-center justify-between">
                    <Badge className={recognitionColors[opportunity.recognition]}>
                      <Award className="w-3 h-3 mr-1" />
                      {opportunity.recognition}
                    </Badge>

                    {opportunity.status === 'applied' ? (
                      <div className="flex items-center text-success text-sm">
                        <CheckCircle2 className="w-4 h-4 mr-1" />
                        Applied
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        onClick={() => handleApply(opportunity)}
                      >
                        Apply Now
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}

          {/* View All Footer */}
          {sortedOpportunities.length > 0 && sortedOpportunities.length < opportunities.length && (
            <div className="text-center py-4">
              <Button variant="outline">
                View All Opportunities ({opportunities.length})
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Apply Confirmation Dialog */}
      <AlertDialog open={showApplyDialog} onOpenChange={setShowApplyDialog}>
        <AlertDialogContent className="max-w-sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Apply for Opportunity?</AlertDialogTitle>
            <AlertDialogDescription>
              {selectedOpportunity && (
                <>
                  <div className="my-4">
                    <h4 className="font-medium text-foreground mb-2">
                      {selectedOpportunity.title}
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time commitment:</span>
                        <span className="text-foreground">{selectedOpportunity.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="text-foreground">{selectedOpportunity.commitment}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Recognition:</span>
                        <Badge className={recognitionColors[selectedOpportunity.recognition]}>
                          {selectedOpportunity.recognition}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm">
                    By applying, you commit to fulfilling the time and skill requirements. 
                    The team will review your profile and contact you within 2-3 days.
                  </p>
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-primary hover:bg-primary/90"
              onClick={confirmApply}
            >
              Confirm Application
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </MobileLayout>
  );
}
