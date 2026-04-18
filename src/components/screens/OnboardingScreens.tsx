import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, ChevronRight, Sparkles, Users, BookOpen, Clock3 } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface OnboardingScreensProps {
  onComplete?: () => void;
  onSkip?: () => void;
  onNavigate?: (screen: string) => void;
}

interface IntroSlide {
  title: string;
  subtitle: string;
  visual: string;
}

interface RecommendedBatch {
  title: string;
  timing: string;
  language: string;
  instructor: string;
  note: string;
}

const introSlides: IntroSlide[] = [
  {
    title: "Namaste, welcome to LearnGeeta",
    subtitle: "A calm, guided path for spiritual growth through shloka, meaning, and daily practice.",
    visual: "BG + mentor + daily sadhana",
  },
  {
    title: "Learn with structure and support",
    subtitle: "Join batches, learn progressively, track your growth, and stay connected with community.",
    visual: "Classroom + progress + satsang",
  },
  {
    title: "Personalized for your rhythm",
    subtitle: "We recommend the right batch based on your level, language, and schedule preference.",
    visual: "Batch match + language + timing",
  },
];

const languages = [
  "English",
  "Hindi",
  "Marathi",
  "Gujarati",
  "Tamil",
  "Telugu",
  "Kannada",
  "Malayalam",
  "Bengali",
  "Punjabi",
  "Odia",
  "Sanskrit",
];

const interests = [
  "Shloka learning",
  "Meaning understanding",
  "Meditation",
  "Rituals",
  "Stories",
  "Practice Geeta",
];

const ageGroups = [
  "13-18",
  "19-25",
  "26-35",
  "36-50",
  "51+",
];

const levels = ["Beginner", "Intermediate", "Advanced"];

export function OnboardingScreens({ onComplete, onSkip, onNavigate }: OnboardingScreensProps) {
  const [stage, setStage] = useState<"intro" | "basic" | "preferences" | "profile" | "recommendation" | "confirmation">("intro");
  const [slideIndex, setSlideIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [language, setLanguage] = useState("English");
  const [city, setCity] = useState("");
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [level, setLevel] = useState("Beginner");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const recommendedBatch = useMemo<RecommendedBatch>(() => {
    const timezoneType = timezone.includes("Asia") ? "India" : timezone.includes("Europe") ? "Europe" : "Global";
    const languageLabel = language || "English";

    if (level === "Advanced") {
      return {
        title: "Gita Depth Circle",
        timing: timezoneType === "India" ? "7:30 PM - 9:00 PM" : "7:00 PM Local Time",
        language: languageLabel,
        instructor: "Swami Vidyananda",
        note: "Advanced verse interpretation and practical application.",
      };
    }

    if (selectedInterests.includes("Meditation")) {
      return {
        title: "Morning Sadhana Batch",
        timing: timezoneType === "India" ? "6:00 AM - 7:00 AM" : "6:30 AM Local Time",
        language: languageLabel,
        instructor: "Acharya Devika",
        note: "Balanced path of chanting, meaning, and meditation.",
      };
    }

    if (level === "Intermediate") {
      return {
        title: "Gita Pathik Batch",
        timing: timezoneType === "India" ? "8:00 PM - 9:15 PM" : "8:00 PM Local Time",
        language: languageLabel,
        instructor: "Dr. Harish Kulkarni",
        note: "Structured progression into deeper chapters.",
      };
    }

    return {
      title: "Gita Beginner Batch",
      timing: timezoneType === "India" ? "7:00 AM - 8:00 AM" : "7:30 AM Local Time",
      language: languageLabel,
      instructor: "Smt. Kavita Sharma",
      note: "Perfect for your first consistent spiritual routine.",
    };
  }, [language, level, selectedInterests, timezone]);

  const navigateToDashboard = () => {
    localStorage.setItem("learngeeta_onboarding_done", "true");
    localStorage.setItem(
      "learngeeta_onboarding_profile",
      JSON.stringify({
        name,
        ageGroup,
        language,
        city,
        timezone,
        level,
        interests: selectedInterests,
        recommendedBatch,
      }),
    );

    if (onComplete) onComplete();
    if (onNavigate) onNavigate("home");
    if (!onComplete && !onNavigate) window.location.href = "/";
  };

  const handleIntroNext = () => {
    if (slideIndex === introSlides.length - 1) {
      setStage("basic");
      return;
    }
    setSlideIndex((prev) => prev + 1);
  };

  const handleTouchEnd = (endX: number) => {
    if (touchStartX === null) return;
    const delta = touchStartX - endX;
    if (Math.abs(delta) < 40) return;

    if (delta > 0 && slideIndex < introSlides.length - 1) {
      setSlideIndex((prev) => prev + 1);
    } else if (delta < 0 && slideIndex > 0) {
      setSlideIndex((prev) => prev - 1);
    }
  };

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((item) => item !== interest) : [...prev, interest],
    );
  };

  const canMoveFromBasic = name.trim().length >= 2 && ageGroup.length > 0;
  const canMoveFromPreferences = language.length > 0 && city.trim().length > 0 && timezone.length > 0;
  const canMoveFromProfile = level.length > 0 && selectedInterests.length > 0;

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#FFF7EE_0%,#FFFCF7_35%,#FFFFFF_100%)] px-4 pt-6 pb-8">
      <div className="max-w-sm mx-auto">
        {stage === "intro" && (
          <>
            <div className="flex items-center justify-between mb-5">
              <div className="text-xs uppercase tracking-[0.14em] font-semibold text-primary">Onboarding</div>
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full"
                onClick={() => {
                  if (onSkip) onSkip();
                  setStage("basic");
                }}
              >
                Skip
              </Button>
            </div>

            <Card
              className="overflow-hidden border-primary/10 shadow-[0_16px_34px_rgba(245,124,0,0.12)]"
              onTouchStart={(e) => setTouchStartX(e.changedTouches[0].clientX)}
              onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0].clientX)}
            >
              <CardContent className="p-0">
                <div className="h-52 bg-gradient-to-br from-[#F9E3C4] via-[#FFF3E2] to-[#FFE4C5] border-b border-primary/10 px-5 py-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/80 border border-primary/10 flex items-center justify-center shadow-sm">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <p className="mt-5 text-xs uppercase tracking-[0.14em] font-semibold text-primary">Slide {slideIndex + 1} of {introSlides.length}</p>
                  <p className="mt-2 text-sm text-foreground/75">{introSlides[slideIndex].visual}</p>
                </div>
                <div className="p-5">
                  <h1 className="text-xl font-bold text-foreground leading-snug">{introSlides[slideIndex].title}</h1>
                  <p className="text-sm text-muted-foreground leading-6 mt-3">{introSlides[slideIndex].subtitle}</p>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-center gap-2 my-5">
              {introSlides.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2 rounded-full transition-all ${idx === slideIndex ? "w-6 bg-primary" : "w-2 bg-primary/25"}`}
                />
              ))}
            </div>

            <Button className="w-full h-12 text-base font-semibold" onClick={handleIntroNext}>
              {slideIndex === introSlides.length - 1 ? "Start Setup" : "Next"}
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </>
        )}

        {stage !== "intro" && (
          <>
            <div className="mb-5">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    if (stage === "basic") setStage("intro");
                    if (stage === "preferences") setStage("basic");
                    if (stage === "profile") setStage("preferences");
                    if (stage === "recommendation") setStage("profile");
                    if (stage === "confirmation") setStage("recommendation");
                  }}
                  className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <span className="text-xs tracking-[0.12em] uppercase font-semibold text-primary">Guided setup</span>
              </div>
              <div className="w-full h-2 rounded-full bg-primary/10 mt-3 overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{
                    width:
                      stage === "basic"
                        ? "20%"
                        : stage === "preferences"
                        ? "40%"
                        : stage === "profile"
                        ? "60%"
                        : stage === "recommendation"
                        ? "80%"
                        : "100%",
                  }}
                />
              </div>
            </div>

            {stage === "basic" && (
              <Card className="border-primary/10 shadow-[0_14px_30px_rgba(245,124,0,0.10)]">
                <CardContent className="p-5 space-y-4">
                  <div>
                    <h2 className="text-xl font-bold">Step 1: Basic Info</h2>
                    <p className="text-sm text-muted-foreground mt-1">This helps us greet you personally and place you with age-friendly peers.</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Name</label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="h-12 text-base rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Age Group</label>
                    <Select value={ageGroup} onValueChange={setAgeGroup}>
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Select age group" />
                      </SelectTrigger>
                      <SelectContent>
                        {ageGroups.map((group) => (
                          <SelectItem key={group} value={group}>
                            {group}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full h-12 text-base font-semibold" disabled={!canMoveFromBasic} onClick={() => setStage("preferences")}>
                    Continue
                  </Button>
                </CardContent>
              </Card>
            )}

            {stage === "preferences" && (
              <Card className="border-primary/10 shadow-[0_14px_30px_rgba(245,124,0,0.10)]">
                <CardContent className="p-5 space-y-4">
                  <div>
                    <h2 className="text-xl font-bold">Step 2: Preferences</h2>
                    <p className="text-sm text-muted-foreground mt-1">Language and city help us assign the right mentor and class timing.</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Preferred Language</label>
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold">City</label>
                    <Input
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Enter your city"
                      className="h-12 text-base rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Timezone</label>
                    <Select value={timezone} onValueChange={setTimezone}>
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Kolkata">Asia/Kolkata</SelectItem>
                        <SelectItem value="Asia/Dubai">Asia/Dubai</SelectItem>
                        <SelectItem value="Europe/London">Europe/London</SelectItem>
                        <SelectItem value="America/New_York">America/New_York</SelectItem>
                        <SelectItem value="America/Los_Angeles">America/Los_Angeles</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full h-12 text-base font-semibold" disabled={!canMoveFromPreferences} onClick={() => setStage("profile")}>
                    Continue
                  </Button>
                </CardContent>
              </Card>
            )}

            {stage === "profile" && (
              <Card className="border-primary/10 shadow-[0_14px_30px_rgba(245,124,0,0.10)]">
                <CardContent className="p-5 space-y-4">
                  <div>
                    <h2 className="text-xl font-bold">Step 3: Learning Profile</h2>
                    <p className="text-sm text-muted-foreground mt-1">We use this to recommend your first batch and personalized content feed.</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Your Level</label>
                    <Select value={level} onValueChange={setLevel}>
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {levels.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Interests</label>
                    <div className="grid grid-cols-1 gap-2">
                      {interests.map((interest) => (
                        <label
                          key={interest}
                          className="flex items-center gap-2 rounded-xl border border-border/70 bg-white/80 px-3 py-2.5 text-sm"
                        >
                          <Checkbox
                            checked={selectedInterests.includes(interest)}
                            onCheckedChange={() => toggleInterest(interest)}
                          />
                          {interest}
                        </label>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full h-12 text-base font-semibold" disabled={!canMoveFromProfile} onClick={() => setStage("recommendation")}>
                    See My Recommended Batch
                  </Button>
                </CardContent>
              </Card>
            )}

            {stage === "recommendation" && (
              <Card className="border-primary/10 shadow-[0_16px_34px_rgba(245,124,0,0.12)] overflow-hidden">
                <CardContent className="p-0">
                  <div className="p-5 bg-gradient-to-r from-primary/10 via-[#FFE7CC] to-secondary/10 border-b border-primary/10">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-primary">Recommended for you</p>
                    <h2 className="text-xl font-bold mt-1">{recommendedBatch.title}</h2>
                    <p className="text-sm text-muted-foreground mt-1">{recommendedBatch.note}</p>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock3 className="w-4 h-4 text-primary" />
                      <span className="font-medium">Timing:</span>
                      <span>{recommendedBatch.timing}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span className="font-medium">Language:</span>
                      <span>{recommendedBatch.language}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="font-medium">Instructor:</span>
                      <span>{recommendedBatch.instructor}</span>
                    </div>

                    <div className="pt-2 space-y-2">
                      <Button className="w-full h-12 text-base font-semibold" onClick={() => setStage("confirmation")}>
                        Join This Batch
                      </Button>
                      <Button variant="outline" className="w-full h-12 text-base" onClick={() => setStage("preferences")}>
                        Change Preferences
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {stage === "confirmation" && (
              <Card className="border-primary/10 shadow-[0_16px_34px_rgba(245,124,0,0.12)]">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold mt-4">You are successfully enrolled</h2>
                  <p className="text-sm text-muted-foreground mt-2 leading-6">
                    {name ? `${name}, ` : ""}your batch is ready. Your dashboard is now personalized with the right classes and guided content.
                  </p>

                  <div className="rounded-xl bg-[#FFF4E5] border border-primary/10 p-3 mt-4 text-left">
                    <p className="text-xs text-muted-foreground">Batch: <span className="font-semibold text-foreground">{recommendedBatch.title}</span></p>
                    <p className="text-xs text-muted-foreground mt-1">Timing: <span className="font-semibold text-foreground">{recommendedBatch.timing}</span></p>
                  </div>

                  <Button className="w-full h-12 text-base font-semibold mt-5" onClick={navigateToDashboard}>
                    Go to Dashboard
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}
