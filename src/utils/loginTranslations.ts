/**
 * Multi-Language Translation System for PreLogin Screen
 * Supports 20+ languages including 11 Indian languages and 9 international languages
 */

export type LoginLanguage = 
  // Indian Languages (11)
  | 'en'      // English
  | 'hi'      // Hindi
  | 'bn'      // Bengali
  | 'ta'      // Tamil
  | 'te'      // Telugu
  | 'mr'      // Marathi
  | 'gu'      // Gujarati
  | 'kn'      // Kannada
  | 'ml'      // Malayalam
  | 'pa'      // Punjabi
  | 'or'      // Odia
  | 'ur'      // Urdu
  // International Languages (9)
  | 'es'      // Spanish
  | 'fr'      // French
  | 'de'      // German
  | 'pt'      // Portuguese
  | 'ru'      // Russian
  | 'ja'      // Japanese
  | 'zh'      // Chinese Simplified
  | 'ar';     // Arabic

export interface LanguageOption {
  code: LoginLanguage;
  name: string;
  nativeName: string;
  flag: string;
}

// Available languages with native names
export const availableLanguages: LanguageOption[] = [
  // Indian Languages
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇮🇳' },
  
  // International Languages
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: 'Chinese', nativeName: '简体中文', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
];

interface LoginTranslations {
  [key: string]: {
    [key in LoginLanguage]: string;
  };
}

// Complete translations for PreLogin screen
export const loginTranslations: LoginTranslations = {
  // Main Title
  'login.title': {
    en: 'Welcome to LearnGeeta',
    hi: 'लर्नगीता में आपका स्वागत है',
    bn: 'লার্নগীতায় স্বাগতম',
    ta: 'லர்ன்கீதாவிற்கு வரவேற்கிறோம்',
    te: 'లర్న్‌గీతాకు స్వాగతం',
    mr: 'लर्नगीतामध्ये आपले स्वागत आहे',
    gu: 'લર્નગીતામાં આપનું સ્વાગત છે',
    kn: 'ಲರ್ನ್‌ಗೀತಾಗೆ ಸುಸ್ವಾಗತ',
    ml: 'ലേൺഗീതയിലേക്ക് സ്വാഗതം',
    pa: 'ਲਰਨਗੀਤਾ ਵਿੱਚ ਸੁਆਗਤ ਹੈ',
    or: 'ଲର୍ଣଗୀତାକୁ ସ୍ୱାଗତ',
    ur: 'لرن گیتا میں خوش آمدید',
    es: 'Bienvenido a LearnGeeta',
    fr: 'Bienvenue sur LearnGeeta',
    de: 'Willkommen bei LearnGeeta',
    pt: 'Bem-vindo ao LearnGeeta',
    ru: 'Добро пожаловать в LearnGeeta',
    ja: 'LearnGeetaへようこそ',
    zh: '欢迎来到LearnGeeta',
    ar: 'مرحباً بك في LearnGeeta',
  },
  
  // Subtitle
  'login.subtitle': {
    en: 'Begin your spiritual journey',
    hi: 'अपनी आध्यात्मिक यात्रा शुरू करें',
    bn: 'আপনার আধ্যাত্মিক যাত্রা শুরু করুন',
    ta: 'உங்கள் ஆன்மீக பயணத்தைத் தொடங்குங்கள்',
    te: 'మీ ఆధ్యాత్మిక ప్రయాణాన్ని ప్రారంభించండి',
    mr: 'आपला आध्यात्मिक प्रवास सुरू करा',
    gu: 'તમારી આધ્યાત્મિક યાત્રા શરૂ કરો',
    kn: 'ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ',
    ml: 'നിങ്ങളുടെ ആത്മീയ യാത്ര ആരംഭിക്കുക',
    pa: 'ਆਪਣੀ ਅਧਿਆਤਮਿਕ ਯਾਤਰਾ ਸ਼ੁਰੂ ਕਰੋ',
    or: 'ଆପଣଙ୍କର ଆଧ୍ୟାତ୍ମିକ ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ',
    ur: 'اپنا روحانی سفر شروع کریں',
    es: 'Comience su viaje espiritual',
    fr: 'Commencez votre voyage spirituel',
    de: 'Beginnen Sie Ihre spirituelle Reise',
    pt: 'Comece sua jornada espiritual',
    ru: 'Начните свой духовный путь',
    ja: 'スピリチュアルな旅を始めましょう',
    zh: '开始您的精神之旅',
    ar: 'ابدأ رحلتك الروحية',
  },
  
  // Login Button
  'login.loginButton': {
    en: 'Login with Phone/Email',
    hi: 'फोन/ईमेल से लॉगिन करें',
    bn: 'ফোন/ইমেল দিয়ে লগইন করুন',
    ta: 'தொலைபேசி/மின்னஞ்சல் மூலம் உள்நுழைக',
    te: 'ఫోన్/ఇమెయిల్‌తో లాగిన్ చేయండి',
    mr: 'फोन/ईमेलसह लॉगिन करा',
    gu: 'ફોન/ઈમેલ સાથે લૉગિન કરો',
    kn: 'ಫೋನ್/ಇಮೇಲ್ ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ',
    ml: 'ഫോൺ/ഇമെയിൽ ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക',
    pa: 'ਫੋਨ/ਈਮੇਲ ਨਾਲ ਲੌਗਿਨ ਕਰੋ',
    or: 'ଫୋନ/ଇମେଲ ସହିତ ଲଗଇନ୍ କରନ୍ତୁ',
    ur: 'فون/ای میل سے لاگ ان کریں',
    es: 'Iniciar sesión con teléfono/correo',
    fr: 'Se connecter avec téléphone/email',
    de: 'Mit Telefon/E-Mail anmelden',
    pt: 'Entrar com telefone/e-mail',
    ru: 'Войти с телефоном/email',
    ja: '電話/メールでログイン',
    zh: '使用手机/邮箱登录',
    ar: 'تسجيل الدخول بالهاتف/البريد الإلكتروني',
  },
  
  // Continue as Guest
  'login.guest': {
    en: 'Continue as Guest',
    hi: 'अतिथि के रूप में जारी रखें',
    bn: 'অতিথি হিসাবে চালিয়ে যান',
    ta: 'விருந்தினராகத் தொடரவும்',
    te: 'అతిథిగా కొనసాగించండి',
    mr: 'अतिथी म्हणून सुरू ठेवा',
    gu: 'મહેમાન તરીકે ચાલુ રાખો',
    kn: 'ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಸಿ',
    ml: 'അതിഥിയായി തുടരുക',
    pa: 'ਮਹਿਮਾਨ ਵਜੋਂ ਜਾਰੀ ਰੱਖੋ',
    or: 'ଅତିଥି ଭାବରେ ଜାରି ରଖନ୍ତୁ',
    ur: 'مہمان کے طور پر جاری رکھیں',
    es: 'Continuar como invitado',
    fr: 'Continuer en tant qu\'invité',
    de: 'Als Gast fortfahren',
    pt: 'Continuar como convidado',
    ru: 'Продолжить как гость',
    ja: 'ゲストとして続ける',
    zh: '以访客身份继续',
    ar: 'المتابعة كضيف',
  },
  
  // Select Country
  'login.selectCountry': {
    en: 'Select Your Country',
    hi: 'अपना देश चुनें',
    bn: '��পনার দেশ নির্বাচন করুন',
    ta: 'உங்கள் நாட்டைத் தேர்ந்தெடுக்கவும்',
    te: 'మీ దేశాన్ని ఎంచుకోండి',
    mr: 'तुमचा देश निवडा',
    gu: 'તમારો દેશ પસંદ કરો',
    kn: 'ನಿಮ್ಮ ದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    ml: 'നിങ്ങളുടെ രാജ്യം തിരഞ്ഞെടുക്കുക',
    pa: 'ਆਪਣਾ ਦੇਸ਼ ਚੁਣੋ',
    or: 'ଆପଣଙ୍କର ଦେଶ ଚୟନ କରନ୍ତୁ',
    ur: 'اپنا ملک منتخب کریں',
    es: 'Seleccione su país',
    fr: 'Sélectionnez votre pays',
    de: 'Wählen Sie Ihr Land',
    pt: 'Selecione seu país',
    ru: 'Выберите свою страну',
    ja: '国を選択してください',
    zh: '选择您的国家',
    ar: 'اختر بلدك',
  },
  
  // Phone Number
  'login.phoneNumber': {
    en: 'Phone Number',
    hi: 'फ़ोन नंबर',
    bn: 'ফোন নম্বর',
    ta: 'தொலைபேசி எண்',
    te: 'ఫోన్ నంబర్',
    mr: 'फोन नंबर',
    gu: 'ફોન નંબર',
    kn: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    ml: 'ഫോൺ നമ്പർ',
    pa: 'ਫੋਨ ਨੰ��ਰ',
    or: 'ଫୋନ୍ ନମ୍ବର',
    ur: 'فون نمبر',
    es: 'Número de teléfono',
    fr: 'Numéro de téléphone',
    de: 'Telefonnummer',
    pt: 'Número de telefone',
    ru: 'Номер телефона',
    ja: '電話番号',
    zh: '电话号码',
    ar: 'رقم الهاتف',
  },
  
  // Email Address
  'login.emailAddress': {
    en: 'Email Address',
    hi: 'ईमेल पता',
    bn: 'ইমেল ঠিকানা',
    ta: 'மின்னஞ்சல் முகவரி',
    te: 'ఇమెయిల్ చిరునామా',
    mr: 'ईमेल पत्ता',
    gu: 'ઈમેલ સરનામું',
    kn: 'ಇಮೇಲ್ ವಿಳಾಸ',
    ml: 'ഇമെയിൽ വിലാസം',
    pa: 'ਈਮੇਲ ਪਤਾ',
    or: 'ଇମେଲ ଠିକଣା',
    ur: 'ای میل ایڈریس',
    es: 'Dirección de correo electrónico',
    fr: 'Adresse e-mail',
    de: 'E-Mail-Adresse',
    pt: 'Endereço de e-mail',
    ru: 'Адрес электронной почты',
    ja: 'メールアドレス',
    zh: '电子邮件地址',
    ar: 'عنوان البريد الإلكتروني',
  },
  
  // Password
  'login.password': {
    en: 'Password',
    hi: 'पासवर्ड',
    bn: 'পাসওয়ার্ড',
    ta: 'கடவுச்சொல்',
    te: 'పాస్‌వర్డ్',
    mr: 'पासवर्ड',
    gu: 'પાસવર્ડ',
    kn: 'ಪಾಸ್‌ವರ್ಡ್',
    ml: 'പാസ്‌വേഡ്',
    pa: 'ਪਾਸਵਰਡ',
    or: 'ପାସୱାର୍ଡ',
    ur: 'پاس ورڈ',
    es: 'Contraseña',
    fr: 'Mot de passe',
    de: 'Passwort',
    pt: 'Senha',
    ru: 'Пароль',
    ja: 'パスワード',
    zh: '密码',
    ar: 'كلمة المرور',
  },
  
  // Enter OTP
  'login.enterOTP': {
    en: 'Enter OTP',
    hi: 'OTP दर्ज करें',
    bn: 'OTP লিখুন',
    ta: 'OTP உள்ளிடவும்',
    te: 'OTP నమోదు చేయండి',
    mr: 'OTP प्रविष्ट करा',
    gu: 'OTP દાખલ કરો',
    kn: 'OTP ನಮೂದಿಸಿ',
    ml: 'OTP നൽകുക',
    pa: 'OTP ਦਾਖਲ ਕਰੋ',
    or: 'OTP ପ୍ରବେଶ କରନ୍ତୁ',
    ur: 'OTP درج کریں',
    es: 'Ingrese OTP',
    fr: 'Entrez OTP',
    de: 'OTP eingeben',
    pt: 'Digite OTP',
    ru: 'Введите OTP',
    ja: 'OTPを入力',
    zh: '输入OTP',
    ar: 'أدخل OTP',
  },
  
  // Send OTP
  'login.sendOTP': {
    en: 'Send OTP',
    hi: 'OTP भेजें',
    bn: 'OTP পাঠান',
    ta: 'OTP அனுப்பவும்',
    te: 'OTP పంపండి',
    mr: 'OTP पाठवा',
    gu: 'OTP મોકલો',
    kn: 'OTP ಕಳುಹಿಸಿ',
    ml: 'OTP അയയ്ക്കുക',
    pa: 'OTP ਭੇਜੋ',
    or: 'OTP ପଠାନ୍ତୁ',
    ur: 'OTP بھیجیں',
    es: 'Enviar OTP',
    fr: 'Envoyer OTP',
    de: 'OTP senden',
    pt: 'Enviar OTP',
    ru: 'Отправить OTP',
    ja: 'OTPを送信',
    zh: '发送OTP',
    ar: 'إرسال OTP',
  },
  
  // Verify OTP
  'login.verifyOTP': {
    en: 'Verify OTP',
    hi: 'OTP सत्यापित करें',
    bn: 'OTP যাচাই করুন',
    ta: 'OTP சரிபார்க்கவும்',
    te: 'OTP ధృవీకరించండి',
    mr: 'OTP सत्यापित करा',
    gu: 'OTP ચકાસો',
    kn: 'OTP ಪರಿಶೀಲಿಸಿ',
    ml: 'OTP പരിശോധിക്കുക',
    pa: 'OTP ਪ੍ਰਮਾਣਿਤ ਕਰੋ',
    or: 'OTP ଯାଞ୍ଚ କରନ୍ତୁ',
    ur: 'OTP تصدیق کریں',
    es: 'Verificar OTP',
    fr: 'Vérifier OTP',
    de: 'OTP überprüfen',
    pt: 'Verificar OTP',
    ru: 'Проверить OTP',
    ja: 'OTPを確認',
    zh: '验证OTP',
    ar: 'تحقق من OTP',
  },
  
  // Login Action
  'login.loginAction': {
    en: 'Login',
    hi: 'लॉगिन करें',
    bn: 'লগইন করুন',
    ta: 'உள்நுழைக',
    te: 'లాగిన్ చేయండి',
    mr: 'लॉगिन करा',
    gu: 'લૉગિન કરો',
    kn: 'ಲಾಗಿನ್ ಮಾಡಿ',
    ml: 'ലോഗിൻ ചെയ്യുക',
    pa: 'ਲੌਗਿਨ ਕਰੋ',
    or: 'ଲଗଇନ୍ କରନ୍ତୁ',
    ur: 'لاگ ان کریں',
    es: 'Iniciar sesión',
    fr: 'Se connecter',
    de: 'Anmelden',
    pt: 'Entrar',
    ru: 'Войти',
    ja: 'ログイン',
    zh: '登录',
    ar: 'تسجيل الدخول',
  },
  
  // New User
  'login.newUser': {
    en: 'New User?',
    hi: 'नए उपयोगकर्ता?',
    bn: 'নতুন ব্যবহারকারী?',
    ta: 'புதிய பயனர்?',
    te: 'కొత్త వినియోగదారు?',
    mr: 'नवीन वापरकर्ता?',
    gu: 'નવા વપરાશકર્તા?',
    kn: 'ಹೊಸ ಬಳಕೆದಾರ?',
    ml: 'പുതിയ ഉപയോക്താവ്?',
    pa: 'ਨਵਾਂ ਉਪਭੋਗਤਾ?',
    or: 'ନୂତନ ବ୍ୟବହାରକାରୀ?',
    ur: 'نیا صارف؟',
    es: '¿Nuevo usuario?',
    fr: 'Nouvel utilisateur?',
    de: 'Neuer Benutzer?',
    pt: 'Novo usuário?',
    ru: 'Новый пользователь?',
    ja: '新規ユーザー？',
    zh: '新用户？',
    ar: 'مستخدم جديد��',
  },
  
  // Create Account
  'login.createAccount': {
    en: 'Create Account',
    hi: 'खाता बनाएं',
    bn: 'অ্যাকাউন্ট তৈরি করুন',
    ta: 'கணக்கை உருவாக்கவும்',
    te: 'ఖాతాను సృష్టించండి',
    mr: 'खाते तयार करा',
    gu: 'એકાઉન્ટ બનાવો',
    kn: 'ಖಾತೆ ರಚಿಸಿ',
    ml: 'അക്കൗണ്ട് സൃഷ്ടിക്കുക',
    pa: 'ਖਾਤਾ ਬਣਾਓ',
    or: 'ଖାତା ସୃଷ୍ଟି କରନ୍ତୁ',
    ur: 'اکاؤنٹ بنائیں',
    es: 'Crear cuenta',
    fr: 'Créer un compte',
    de: 'Konto erstellen',
    pt: 'Criar conta',
    ru: 'Создать аккаунт',
    ja: 'アカウントを作成',
    zh: '创建账户',
    ar: 'إنشاء حساب',
  },
  
  // Or divider
  'login.or': {
    en: 'OR',
    hi: 'या',
    bn: 'অথবা',
    ta: 'அல்லது',
    te: 'లేదా',
    mr: 'किंवा',
    gu: 'અથવા',
    kn: 'ಅಥವಾ',
    ml: 'അല്ലെങ്കിൽ',
    pa: 'ਜਾਂ',
    or: 'କିମ୍ବା',
    ur: 'یا',
    es: 'O',
    fr: 'OU',
    de: 'ODER',
    pt: 'OU',
    ru: 'ИЛИ',
    ja: 'または',
    zh: '或',
    ar: 'أو',
  },
};

/**
 * Get current login language from localStorage
 */
export function getLoginLanguage(): LoginLanguage {
  if (typeof window === 'undefined') return 'en';
  const saved = localStorage.getItem('learngeeta_login_language');
  return (saved as LoginLanguage) || 'en';
}

/**
 * Set login language preference
 */
export function setLoginLanguage(lang: LoginLanguage): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('learngeeta_login_language', lang);
  
  // Dispatch custom event for components to react
  window.dispatchEvent(new CustomEvent('loginlanguagechange', { detail: { language: lang } }));
}

/**
 * Get translated text for login screen
 */
export function tLogin(key: string, lang?: LoginLanguage): string {
  const currentLang = lang || getLoginLanguage();
  const translation = loginTranslations[key];
  
  if (!translation) {
    console.warn(`Login translation missing for key: ${key}`);
    return key;
  }
  
  return translation[currentLang] || translation.en || key;
}

/**
 * Hook to use login translations in React components
 */
import React from 'react';

export function useLoginTranslation() {
  const [language, setLanguageState] = React.useState<LoginLanguage>(getLoginLanguage());
  
  React.useEffect(() => {
    const handleLanguageChange = (e: any) => {
      setLanguageState(e.detail.language);
    };
    
    window.addEventListener('loginlanguagechange', handleLanguageChange);
    return () => window.removeEventListener('loginlanguagechange', handleLanguageChange);
  }, []);
  
  const translate = (key: string) => tLogin(key, language);
  
  return { t: translate, language, setLanguage: setLoginLanguage };
}
