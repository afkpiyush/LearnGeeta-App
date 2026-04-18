import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "./ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Globe, Check } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  category: 'primary' | 'indian' | 'international';
}

const LANGUAGES: Language[] = [
  // Primary Languages
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', category: 'primary' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳', category: 'primary' },
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृत', flag: '🕉️', category: 'primary' },
  
  // Indian Languages
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', category: 'indian' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', category: 'indian' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳', category: 'indian' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳', category: 'indian' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳', category: 'indian' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳', category: 'indian' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳', category: 'indian' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳', category: 'indian' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳', category: 'indian' },
  
  // International Languages
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', category: 'international' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', category: 'international' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', category: 'international' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹', category: 'international' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', category: 'international' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', category: 'international' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', category: 'international' },
  { code: 'zh-CN', name: 'Chinese (Simplified)', nativeName: '简体中文', flag: '🇨🇳', category: 'international' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', category: 'international' },
];

interface LanguageSelectorProps {
  currentLanguage?: string;
  onLanguageChange?: (languageCode: string) => void;
  compact?: boolean;
  showInTopBar?: boolean;
}

export function LanguageSelector({ 
  currentLanguage = 'en', 
  onLanguageChange,
  compact = false,
  showInTopBar = false 
}: LanguageSelectorProps) {
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setSelectedLanguage(currentLanguage);
  }, [currentLanguage]);

  const handleLanguageSelect = (languageCode: string) => {
    setSelectedLanguage(languageCode);
    if (onLanguageChange) {
      onLanguageChange(languageCode);
    }
    setIsOpen(false);
  };

  const currentLang = LANGUAGES.find(lang => lang.code === selectedLanguage) || LANGUAGES[0];

  // Compact version for TopBar
  if (compact) {
    return (
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-2">
            <span className="text-base">{currentLang.flag}</span>
            <span className="text-xs hidden sm:inline">{currentLang.code.toUpperCase()}</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="max-h-[80vh]">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Select Language
            </SheetTitle>
            <SheetDescription>
              Choose your preferred language for the app
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <LanguageGrid 
              selectedLanguage={selectedLanguage} 
              onSelect={handleLanguageSelect} 
            />
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  // Full version for Settings
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Globe className="w-4 h-4" />
              App Language
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Content will be translated automatically
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            Powered by Google Translate
          </Badge>
        </div>

        {/* Current Selection */}
        <div className="mb-4 p-3 bg-accent rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{currentLang.flag}</span>
              <div>
                <p className="font-medium text-foreground">{currentLang.nativeName}</p>
                <p className="text-xs text-muted-foreground">{currentLang.name}</p>
              </div>
            </div>
            <Check className="w-5 h-5 text-primary" />
          </div>
        </div>

        {/* Language Selection */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              Change Language
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Select Language
              </SheetTitle>
              <SheetDescription>
                Choose your preferred language for the app content
              </SheetDescription>
            </SheetHeader>
            <div className="mt-6 space-y-6 pb-6">
              <LanguageGrid 
                selectedLanguage={selectedLanguage} 
                onSelect={handleLanguageSelect} 
              />
            </div>
          </SheetContent>
        </Sheet>

        {/* Info */}
        <div className="mt-4 p-3 bg-muted/50 rounded-lg">
          <p className="text-xs text-muted-foreground">
            ℹ️ Translation is powered by Google Translate. Some spiritual terms may be transliterated rather than translated to preserve their meaning.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function LanguageGrid({ 
  selectedLanguage, 
  onSelect 
}: { 
  selectedLanguage: string; 
  onSelect: (code: string) => void;
}) {
  const primaryLanguages = LANGUAGES.filter(lang => lang.category === 'primary');
  const indianLanguages = LANGUAGES.filter(lang => lang.category === 'indian');
  const internationalLanguages = LANGUAGES.filter(lang => lang.category === 'international');

  const LanguageButton = ({ lang }: { lang: Language }) => (
    <button
      onClick={() => onSelect(lang.code)}
      className={`
        p-3 rounded-lg border-2 transition-all
        ${selectedLanguage === lang.code 
          ? 'border-primary bg-primary/10' 
          : 'border-border bg-card hover:border-primary/50'
        }
      `}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl flex-shrink-0">{lang.flag}</span>
        <div className="text-left flex-1 min-w-0">
          <p className="font-medium text-sm text-foreground truncate">
            {lang.nativeName}
          </p>
          <p className="text-xs text-muted-foreground truncate">{lang.name}</p>
        </div>
        {selectedLanguage === lang.code && (
          <Check className="w-4 h-4 text-primary flex-shrink-0" />
        )}
      </div>
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Primary Languages */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3">
          Primary Languages
        </h4>
        <div className="space-y-2">
          {primaryLanguages.map(lang => (
            <LanguageButton key={lang.code} lang={lang} />
          ))}
        </div>
      </div>

      {/* Indian Languages */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3">
          Indian Languages
        </h4>
        <div className="grid grid-cols-1 gap-2">
          {indianLanguages.map(lang => (
            <LanguageButton key={lang.code} lang={lang} />
          ))}
        </div>
      </div>

      {/* International Languages */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3">
          International Languages
        </h4>
        <div className="grid grid-cols-1 gap-2">
          {internationalLanguages.map(lang => (
            <LanguageButton key={lang.code} lang={lang} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Simple dropdown version (alternative)
export function LanguageDropdown({ 
  currentLanguage = 'en', 
  onLanguageChange 
}: LanguageSelectorProps) {
  return (
    <Select value={currentLanguage} onValueChange={onLanguageChange}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select language" />
      </SelectTrigger>
      <SelectContent>
        {LANGUAGES.map(lang => (
          <SelectItem key={lang.code} value={lang.code}>
            <div className="flex items-center gap-2">
              <span>{lang.flag}</span>
              <span>{lang.nativeName}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
