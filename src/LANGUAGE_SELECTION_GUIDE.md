# Language Selection Feature - Implementation Guide 🌍

## Overview

The LearnGeeta app now supports **multilingual content** powered by Google Translate, allowing users to access spiritual learning content in 20+ languages including English, Hindi, Sanskrit, and major Indian and international languages.

## 🎯 Features

✅ **20+ Supported Languages**
- Primary: English, Hindi (हिंदी), Sanskrit (संस्कृत)
- Indian Languages: Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia
- International: Spanish, French, German, Portuguese, Russian, Japanese, Korean, Chinese, Arabic

✅ **Multiple Access Points**
- Settings Screen (primary location)
- TopBar quick access (optional)
- Persistent across sessions

✅ **Automatic Translation**
- Powered by Google Translate API
- Real-time content translation
- Preserves spiritual terminology

## 📁 Files Created

### 1. `/components/LanguageSelector.tsx`
The main language selection component with:
- Full settings page version
- Compact TopBar version
- Beautiful categorized language grid
- Native language names with flags
- Selected language indicator

### 2. `/utils/googleTranslate.ts`
Google Translate integration utility with:
- `initGoogleTranslate()` - Initialize translation
- `changeLanguage()` - Switch languages
- `getCurrentLanguage()` - Get active language
- `resetTranslation()` - Reset to default
- `LanguageUtils` - Helper functions

## 🚀 How to Use

### Step 1: Initialize Google Translate in App.tsx

Add this to your App.tsx (already conceptualized):

```tsx
import { useEffect } from 'react';
import { initTranslateWithCustomStyling, getCurrentLanguage } from './utils/googleTranslate';

export default function App() {
  const [appLanguage, setAppLanguage] = useState('en');

  // Initialize Google Translate on app load
  useEffect(() => {
    const currentLang = getCurrentLanguage();
    setAppLanguage(currentLang);
    initTranslateWithCustomStyling(currentLang);
  }, []);

  // ... rest of your app
}
```

### Step 2: Add Language Selector to Settings

Already integrated! The SettingsScreen now includes:

```tsx
<LanguageSelector 
  currentLanguage={currentLanguage}
  onLanguageChange={handleLanguageChange}
/>
```

### Step 3: (Optional) Add to TopBar

To show language selector in the TopBar:

```tsx
<MobileLayout
  // ... other props
  showLanguageSelector={true}  // Add this prop
>
  {/* Content */}
</MobileLayout>
```

## 🎨 Component Variants

### Full Version (Settings Screen)

```tsx
import { LanguageSelector } from './components/LanguageSelector';

<LanguageSelector 
  currentLanguage="en"
  onLanguageChange={(languageCode) => {
    console.log('Language changed to:', languageCode);
  }}
/>
```

### Compact Version (TopBar)

```tsx
<LanguageSelector 
  currentLanguage="en"
  onLanguageChange={handleLanguageChange}
  compact={true}
  showInTopBar={true}
/>
```

### Simple Dropdown

```tsx
import { LanguageDropdown } from './components/LanguageSelector';

<LanguageDropdown 
  currentLanguage="en"
  onLanguageChange={handleLanguageChange}
/>
```

## 🔧 Implementation Details

### How It Works

1. **User selects language** in Settings or TopBar
2. **Google Translate cookie is set** with selected language
3. **Page reloads** to apply translation
4. **All content is translated** automatically
5. **Preference is saved** in localStorage

### Language Persistence

The selected language is stored in:
- **localStorage**: `learngeeta_language`
- **Google Translate cookie**: `googtrans`

### Special Considerations

**Spiritual Terms**: Some Sanskrit terms are transliterated rather than translated to preserve their spiritual meaning.

**RTL Languages**: Arabic and Hebrew automatically apply right-to-left text direction.

**Performance**: Translation happens client-side, so no server load.

## 🎯 Integration with Supabase

You can store user language preferences in the database:

```sql
-- Add language column to profiles table
ALTER TABLE profiles ADD COLUMN preferred_language TEXT DEFAULT 'en';

-- Update user's language preference
UPDATE profiles 
SET preferred_language = 'hi' 
WHERE profile_id = 'user-id';
```

Then load it on app start:

```tsx
useEffect(() => {
  if (userProfile?.preferred_language) {
    changeLanguage(userProfile.preferred_language);
  }
}, [userProfile]);
```

## 📱 Mobile-First Design

The language selector is optimized for mobile:
- **Touch-friendly** buttons (minimum 44px touch targets)
- **Bottom sheet** for selection (easier one-handed use)
- **Large, clear flags** and native names
- **Categorized** by region for easy scanning

## 🌐 Supported Languages

| Code | Language | Native Name | Category |
|------|----------|-------------|----------|
| en | English | English | Primary |
| hi | Hindi | हिंदी | Primary |
| sa | Sanskrit | संस्कृत | Primary |
| ta | Tamil | தமிழ் | Indian |
| te | Telugu | తెలుగు | Indian |
| bn | Bengali | বাংলা | Indian |
| mr | Marathi | मराठी | Indian |
| gu | Gujarati | ગુજરાતી | Indian |
| kn | Kannada | ಕನ್ನಡ | Indian |
| ml | Malayalam | മലയാളം | Indian |
| pa | Punjabi | ਪੰਜਾਬੀ | Indian |
| or | Odia | ଓଡ଼ିଆ | Indian |
| es | Spanish | Español | International |
| fr | French | Français | International |
| de | German | Deutsch | International |
| pt | Portuguese | Português | International |
| ru | Russian | Русский | International |
| ja | Japanese | 日本語 | International |
| ko | Korean | 한국어 | International |
| zh-CN | Chinese | 简体中文 | International |
| ar | Arabic | العربية | International |

## ⚙️ Advanced Configuration

### Custom Language List

To customize the available languages, edit `/components/LanguageSelector.tsx`:

```tsx
const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', category: 'primary' },
  // Add or remove languages here
];
```

### Google Translate Settings

Configure translation behavior in `/utils/googleTranslate.ts`:

```tsx
initGoogleTranslate({
  targetLanguage: 'en',
  pageLanguage: 'en',
  includedLanguages: ['en', 'hi', 'sa'], // Limit languages
  autoDisplay: false,
  multilanguagePage: true
});
```

### Hide Google Branding

**Note**: Be mindful of Google's Terms of Service

```tsx
import { hideGoogleTranslateBranding } from './utils/googleTranslate';

useEffect(() => {
  hideGoogleTranslateBranding();
}, []);
```

## 🚨 Important Notes

### Google Translate Terms

- Free tier includes the widget with branding
- For production apps, consider Google Cloud Translation API
- Always provide attribution if using free tier

### Translation Quality

- General content translates well
- Spiritual/technical terms may need review
- Sanskrit text is transliterated, not translated
- Consider manual translations for critical content

### Performance

- Initial translation adds ~1-2 seconds load time
- Subsequent page loads are faster (cached)
- No impact on server performance (client-side)

## 🔄 Upgrading to Cloud Translation API

For production, upgrade to Google Cloud Translation API:

1. **Get API Key** from Google Cloud Console
2. **Update utility** to use REST API
3. **Store translations** in database for faster loading
4. **Custom terminology** support

Example:

```tsx
async function translateText(text: string, targetLang: string) {
  const response = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`,
    {
      method: 'POST',
      body: JSON.stringify({
        q: text,
        target: targetLang,
        source: 'en'
      })
    }
  );
  const data = await response.json();
  return data.data.translations[0].translatedText;
}
```

## 🎨 Styling

The language selector uses LearnGeeta's design system:
- **Primary color** for selected state
- **Flags** for visual recognition
- **Native names** for accessibility
- **Categories** for organization

Custom styling in `globals.css`:

```css
/* RTL support */
.rtl {
  direction: rtl;
  text-align: right;
}

/* Language selector specific styles */
.language-button {
  /* Add custom styles */
}
```

## 📊 Analytics

Track language usage:

```tsx
const handleLanguageChange = (languageCode: string) => {
  // Track language selection
  analytics.track('Language Changed', {
    from: currentLanguage,
    to: languageCode,
    timestamp: new Date()
  });
  
  changeLanguage(languageCode);
};
```

## 🐛 Troubleshooting

### Translation not working
- Check browser console for errors
- Verify Google Translate script loaded
- Clear cookies and try again

### Language not persisting
- Check localStorage permissions
- Verify cookie settings
- Ensure `changeLanguage()` is called

### Content not translating
- Some elements may be dynamically loaded
- Add `notranslate` class to exempt elements
- Reload page after language change

## ✅ Testing Checklist

- [ ] Language selector appears in Settings
- [ ] All 20+ languages are listed
- [ ] Selected language is highlighted
- [ ] Language change triggers translation
- [ ] Preference persists after reload
- [ ] RTL languages work correctly
- [ ] Mobile UI is touch-friendly
- [ ] Compact version works in TopBar

## 🎯 Next Steps

1. **Test translation quality** for each language
2. **Add language selector to onboarding** for early selection
3. **Store preference in database** for logged-in users
4. **Create translation cache** for common phrases
5. **Consider Cloud Translation API** for production

---

**Created**: January 2025  
**Status**: Ready for Integration  
**Powered by**: Google Translate Element API

🙏 **नमस्ते** | **வணக்கம்** | **مرحبا** | **Hello**
