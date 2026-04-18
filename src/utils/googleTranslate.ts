/**
 * Google Translate Integration Utility
 * 
 * This utility handles the integration with Google Translate for automatic
 * translation of app content. It uses the Google Translate Element API.
 * 
 * For production, consider upgrading to Google Cloud Translation API for:
 * - Better translation quality
 * - More control over translation
 * - No widget watermark
 * - Custom terminology support
 */

declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: () => void;
  }
}

export interface TranslateOptions {
  targetLanguage: string;
  pageLanguage?: string;
  includedLanguages?: string[];
  autoDisplay?: boolean;
  multilanguagePage?: boolean;
}

/**
 * Initialize Google Translate Element
 * This creates the Google Translate widget on the page
 */
export function initGoogleTranslate(options: TranslateOptions) {
  const {
    targetLanguage = 'en',
    pageLanguage = 'en',
    includedLanguages = ['en', 'hi', 'sa', 'ta', 'te', 'bn', 'mr', 'gu', 'kn', 'ml', 'pa', 'or', 'es', 'fr', 'de', 'pt', 'ru', 'ja', 'ko', 'zh-CN', 'ar'],
    autoDisplay = false,
    multilanguagePage = true
  } = options;

  // Load Google Translate script if not already loaded
  if (!document.getElementById('google-translate-script')) {
    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
  }

  // Initialize the widget
  window.googleTranslateElementInit = function() {
    if (window.google && window.google.translate) {
      new window.google.translate.TranslateElement({
        pageLanguage: pageLanguage,
        includedLanguages: includedLanguages.join(','),
        layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: autoDisplay,
        multilanguagePage: multilanguagePage
      }, 'google_translate_element');

      // Apply initial language if different from page language
      if (targetLanguage !== pageLanguage) {
        setTimeout(() => {
          changeLanguage(targetLanguage);
        }, 1000);
      }
    }
  };
}

/**
 * Change the current language
 * This triggers Google Translate to translate the page
 */
export function changeLanguage(languageCode: string) {
  // Method 1: Using Google Translate cookie
  const expires = new Date();
  expires.setTime(expires.getTime() + (365 * 24 * 60 * 60 * 1000)); // 1 year
  document.cookie = `googtrans=/auto/${languageCode};expires=${expires.toUTCString()};path=/`;
  document.cookie = `googtrans=/auto/${languageCode};expires=${expires.toUTCString()};path=/;domain=${window.location.hostname}`;

  // Method 2: Trigger the translate element if available
  const selectElement = document.querySelector('.goog-te-combo') as HTMLSelectElement;
  if (selectElement) {
    selectElement.value = languageCode;
    selectElement.dispatchEvent(new Event('change'));
  }

  // Store preference in localStorage
  localStorage.setItem('learngeeta_language', languageCode);

  // Reload page to apply translation
  setTimeout(() => {
    window.location.reload();
  }, 100);
}

/**
 * Get current language from cookies or localStorage
 */
export function getCurrentLanguage(): string {
  // Check localStorage first
  const storedLang = localStorage.getItem('learngeeta_language');
  if (storedLang) return storedLang;

  // Check Google Translate cookie
  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === 'googtrans') {
      const lang = value.split('/')[2];
      if (lang && lang !== 'auto') return lang;
    }
  }

  // Default to English
  return 'en';
}

/**
 * Remove Google Translate branding (optional - use with caution)
 * Note: Google's terms of service require attribution
 */
export function hideGoogleTranslateBranding() {
  const style = document.createElement('style');
  style.innerHTML = `
    /* Hide Google Translate top bar */
    .goog-te-banner-frame {
      display: none !important;
    }
    
    /* Adjust body top margin */
    body {
      top: 0 !important;
    }
    
    /* Hide Google Translate element */
    #google_translate_element {
      display: none;
    }
    
    /* Hide the powered by text */
    .goog-logo-link {
      display: none !important;
    }
    
    .goog-te-gadget {
      color: transparent !important;
      font-size: 0 !important;
    }
    
    /* Style the select element if visible */
    .goog-te-combo {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
}

/**
 * Initialize with custom styling
 */
export function initTranslateWithCustomStyling(targetLanguage: string = 'en') {
  // Create a hidden container for the Google Translate element
  if (!document.getElementById('google_translate_element')) {
    const container = document.createElement('div');
    container.id = 'google_translate_element';
    container.style.display = 'none';
    document.body.appendChild(container);
  }

  // Initialize translation
  initGoogleTranslate({
    targetLanguage,
    pageLanguage: 'en',
    autoDisplay: false,
    multilanguagePage: true
  });

  // Hide branding (be mindful of Google's TOS)
  setTimeout(() => {
    hideGoogleTranslateBranding();
  }, 500);
}

/**
 * Language helper functions
 */
export const LanguageUtils = {
  /**
   * Get language name from code
   */
  getLanguageName(code: string): string {
    const languages: Record<string, string> = {
      'en': 'English',
      'hi': 'हिंदी',
      'sa': 'संस्कृत',
      'ta': 'தமிழ்',
      'te': 'తెలుగు',
      'bn': 'বাংলা',
      'mr': 'मराठी',
      'gu': 'ગુજરાતી',
      'kn': 'ಕನ್ನಡ',
      'ml': 'മലയാളം',
      'pa': 'ਪੰਜਾਬੀ',
      'or': 'ଓଡ଼ିଆ',
      'es': 'Español',
      'fr': 'Français',
      'de': 'Deutsch',
      'pt': 'Português',
      'ru': 'Русский',
      'ja': '日本語',
      'ko': '한국어',
      'zh-CN': '简体中文',
      'ar': 'العربية'
    };
    return languages[code] || code;
  },

  /**
   * Check if language is RTL (Right-to-Left)
   */
  isRTL(code: string): boolean {
    const rtlLanguages = ['ar', 'he', 'ur', 'fa'];
    return rtlLanguages.includes(code);
  },

  /**
   * Apply RTL styling if needed
   */
  applyRTL(code: string) {
    if (this.isRTL(code)) {
      document.documentElement.setAttribute('dir', 'rtl');
      document.body.classList.add('rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
      document.body.classList.remove('rtl');
    }
  }
};

/**
 * Clean up translation
 * Useful when user wants to reset to original language
 */
export function resetTranslation() {
  // Clear cookies
  document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname}`;
  
  // Clear localStorage
  localStorage.removeItem('learngeeta_language');
  
  // Reload page
  window.location.reload();
}

/**
 * Example usage:
 * 
 * // Initialize on app load
 * initTranslateWithCustomStyling('en');
 * 
 * // Change language when user selects
 * changeLanguage('hi');
 * 
 * // Get current language
 * const currentLang = getCurrentLanguage();
 * 
 * // Reset to original
 * resetTranslation();
 */
