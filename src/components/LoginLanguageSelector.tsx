import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from './ui/dropdown-menu';
import { Check, ChevronDown } from 'lucide-react';
import { useLoginTranslation, availableLanguages, type LoginLanguage } from '../utils/loginTranslations';

export function LoginLanguageSelector() {
  const { language, setLanguage } = useLoginTranslation();
  
  // Get current language info
  const currentLang = availableLanguages.find(lang => lang.code === language) || availableLanguages[0];
  
  // Group languages - first 12 are Indian, rest are international
  const indianLanguages = availableLanguages.slice(0, 12);
  const internationalLanguages = availableLanguages.slice(12);
  
  const handleLanguageChange = (langCode: LoginLanguage) => {
    console.log('[LoginLanguageSelector] Changing language to:', langCode);
    setLanguage(langCode);
  };
  
  console.log('[LoginLanguageSelector] Current language:', language);
  console.log('[LoginLanguageSelector] Total languages:', availableLanguages.length);
  console.log('[LoginLanguageSelector] Indian languages:', indianLanguages.length);
  console.log('[LoginLanguageSelector] International languages:', internationalLanguages.length);
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 h-10 px-3 bg-white/80 hover:bg-white border border-gray-200 shadow-sm rounded-md transition-colors cursor-pointer outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
        <span className="text-lg">{currentLang.flag}</span>
        <span className="text-sm hidden sm:inline-block">{currentLang.nativeName}</span>
        <ChevronDown className="h-3 w-3 opacity-50" />
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align="end" 
        className="w-64 max-h-[420px] overflow-y-auto bg-white border border-gray-200 shadow-lg"
        sideOffset={8}
      >
        {/* Header */}
        <div className="px-2 py-2 border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-600">
            Select Language / भाषा चुनें
          </p>
        </div>
        
        {/* Indian Languages Section */}
        <DropdownMenuLabel className="text-xs font-semibold text-gray-500 mt-1">
          🇮🇳 Indian Languages ({indianLanguages.length})
        </DropdownMenuLabel>
        {indianLanguages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className="flex items-center gap-3 cursor-pointer px-3 py-2 hover:bg-orange-50"
          >
            <span className="text-lg">{lang.flag}</span>
            <span className="flex-1 text-sm">{lang.nativeName}</span>
            {language === lang.code && (
              <Check className="h-4 w-4 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
        
        <DropdownMenuSeparator className="my-1" />
        
        {/* International Languages Section */}
        <DropdownMenuLabel className="text-xs font-semibold text-gray-500">
          🌎 International Languages ({internationalLanguages.length})
        </DropdownMenuLabel>
        {internationalLanguages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className="flex items-center gap-3 cursor-pointer px-3 py-2 hover:bg-orange-50"
          >
            <span className="text-lg">{lang.flag}</span>
            <span className="flex-1 text-sm">{lang.nativeName}</span>
            {language === lang.code && (
              <Check className="h-4 w-4 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
