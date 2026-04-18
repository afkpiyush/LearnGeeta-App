/**
 * COMPREHENSIVE BILINGUAL TRANSLATION SYSTEM
 * Complete coverage for LearnGeeta app - English & Hindi
 */

export type Language = 'en' | 'hi';

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
  };
}

// ============================================================================
// COMPREHENSIVE TRANSLATIONS - ALL SCREENS & ELEMENTS
// ============================================================================

export const translations: Translations = {
  
  // ========== BOTTOM NAVIGATION ==========
  'nav.home': { en: 'Home', hi: 'होम' },
  'nav.classes': { en: 'Classes', hi: 'क्लासेस' },
  'nav.night': { en: 'Night', hi: 'नाइट' },
  'nav.library': { en: 'Library', hi: 'लाइब्रेरी' },
  'nav.askKrish': { en: 'Ask Krish', hi: 'कृष्ण से पूछें' },
  'nav.more': { en: 'More', hi: 'और' },
  
  // ========== PRE-LOGIN SCREEN ==========
  'prelogin.title': { en: 'Welcome to LearnGeeta', hi: 'लर्नगीता में आपका स्वागत है' },
  'prelogin.subtitle': { en: 'Begin your spiritual journey', hi: 'अपनी आध्यात्मिक यात्रा शुरू करें' },
  'prelogin.login': { en: 'Login', hi: 'लॉगिन' },
  'prelogin.loginButton': { en: 'Login with Phone/Email', hi: 'फोन/ईमेल से लॉगिन करें' },
  'prelogin.guest': { en: 'Continue as Guest', hi: 'अतिथि के रूप में जारी रखें' },
  'prelogin.selectCountry': { en: 'Select Your Country', hi: 'अपना देश चुनें' },
  'prelogin.phoneNumber': { en: 'Phone Number', hi: 'फ़ोन नंबर' },
  'prelogin.emailAddress': { en: 'Email Address', hi: 'ईमेल पता' },
  'prelogin.password': { en: 'Password', hi: 'पासवर्ड' },
  'prelogin.enterOTP': { en: 'Enter OTP', hi: 'OTP दर्ज करें' },
  'prelogin.sendOTP': { en: 'Send OTP', hi: 'OTP भेजें' },
  'prelogin.verifyOTP': { en: 'Verify OTP', hi: 'OTP सत्यापित करें' },
  'prelogin.loginAction': { en: 'Login', hi: 'लॉगिन करें' },
  'prelogin.newUser': { en: 'New User?', hi: 'नए उपयोगकर्ता?' },
  'prelogin.createAccount': { en: 'Create Account', hi: 'खाता बनाएं' },
  'prelogin.signIn': { en: 'Sign In', hi: 'साइन इन' },
  'prelogin.skipLogin': { en: 'Skip Login for Now', hi: 'अभी के लिए लॉगिन छोड़ें' },
  
  // ========== HOME SCREEN ==========
  'home.welcome': { en: 'Welcome', hi: 'स्वागत है' },
  'home.welcomeBack': { en: 'Welcome Back', hi: 'वापसी पर स्वागत है' },
  'home.namaste': { en: 'Namaste', hi: 'नमस्ते' },
  'home.guest': { en: 'Guest', hi: 'अतिथि' },
  'home.goodMorning': { en: 'Good Morning', hi: 'सुप्रभात' },
  'home.goodAfternoon': { en: 'Good Afternoon', hi: 'नमस्कार' },
  'home.goodEvening': { en: 'Good Evening', hi: 'शुभ संध्या' },
  
  // Home - Quick Actions
  'home.practiceHub': { en: 'Practice Hub', hi: 'अभ्यास केंद्र' },
  'home.classes': { en: 'My Classes', hi: 'मेरी क्लासेस' },
  'home.progress': { en: 'My Progress', hi: 'मेरी प्रगति' },
  'home.library': { en: 'Library', hi: 'लाइब्रेरी' },
  'home.calendar': { en: 'Calendar', hi: 'कैलेंडर' },
  'home.community': { en: 'Community', hi: 'समुदाय' },
  
  // Home - Content Sections
  'home.dailyQuote': { en: 'Daily Quote', hi: 'आज का सुविचार' },
  'home.verseOfDay': { en: 'Verse of the Day', hi: 'आज का श्लोक' },
  'home.upcomingClasses': { en: 'Upcoming Classes', hi: 'आगामी क्लासेस' },
  'home.continueReading': { en: 'Continue Reading', hi: 'पढ़ना जारी रखें' },
  'home.continueLearning': { en: 'Continue Learning', hi: 'सीखना जारी रखें' },
  'home.recentActivity': { en: 'Recent Activity', hi: 'हाल की गतिविधि' },
  'home.yourStreak': { en: 'Your Streak', hi: 'आपकी लगातार उपस्थिति' },
  'home.todaysPractice': { en: "Today's Practice", hi: 'आज का अभ्यास' },
  'home.explore': { en: 'Explore', hi: 'अन्वेषण करें' },
  'home.quickAccess': { en: 'Quick Access', hi: 'त्वरित पहुंच' },
  'home.featured': { en: 'Featured', hi: 'विशेष' },
  'home.recommended': { en: 'Recommended for You', hi: 'आपके लिए अनुशंसित' },
  'home.newContent': { en: 'New Content', hi: 'नई सामग्री' },
  'home.trending': { en: 'Trending Now', hi: 'अभी लोकप्रिय' },
  
  // Home - Streaks & Stats
  'home.day': { en: 'day', hi: 'दिन' },
  'home.days': { en: 'days', hi: 'दिन' },
  'home.streak': { en: 'Day Streak', hi: 'दिन की लकीर' },
  'home.points': { en: 'Points', hi: 'अंक' },
  'home.level': { en: 'Level', hi: 'स्तर' },
  
  // ========== PRACTICE HUB SCREEN ==========
  'practice.title': { en: 'Practice Hub', hi: 'अभ्यास केंद्र' },
  'practice.subtitle': { en: 'Build your spiritual routine', hi: 'अपनी आध्यात्मिक दिनचर्या बनाएं' },
  'practice.shloka': { en: 'Shloka Reader', hi: 'श्लोक पाठक' },
  'practice.shlokaDesc': { en: 'Read and memorize verses', hi: 'श्लोक पढ़ें और याद करें' },
  'practice.meditation': { en: 'Meditation Timer', hi: 'ध्यान टाइमर' },
  'practice.meditationDesc': { en: 'Guided meditation sessions', hi: 'निर्देशित ध्यान सत्र' },
  'practice.daily': { en: 'Daily Practice', hi: 'दैनिक अभ्यास' },
  'practice.dailyDesc': { en: 'Your daily spiritual routine', hi: 'आपकी दैनिक आध्यात्मिक दिनचर्या' },
  'practice.chanting': { en: 'Chanting', hi: 'जप' },
  'practice.chantingDesc': { en: 'Practice mantras and chants', hi: 'मंत्र और जप का अभ्यास करें' },
  'practice.yoga': { en: 'Yoga', hi: 'योग' },
  'practice.yogaDesc': { en: 'Asanas and exercises', hi: 'आसन और व्यायाम' },
  'practice.journal': { en: 'Spiritual Journal', hi: 'आध्यात्मिक डायरी' },
  'practice.journalDesc': { en: 'Track your spiritual journey', hi: 'अपनी आध्यात्मिक यात्रा ट्रैक करें' },
  'practice.start': { en: 'Start Practice', hi: 'अभ्यास शुरू करें' },
  'practice.resume': { en: 'Resume', hi: 'फिर से शुरू करें' },
  'practice.complete': { en: 'Mark as Complete', hi: 'पूर्ण के रूप में चिह्नित करें' },
  
  // ========== CLASSES SCREEN ==========
  'classes.title': { en: 'My Classes', hi: 'मेरी क्लासेस' },
  'classes.enrolled': { en: 'Enrolled Classes', hi: 'नामांकित क्लासेस' },
  'classes.upcoming': { en: 'Upcoming', hi: 'आगामी' },
  'classes.past': { en: 'Past Classes', hi: 'पिछली क्लासेस' },
  'classes.live': { en: 'Live Now', hi: 'अभी लाइव' },
  'classes.browse': { en: 'Browse Classes', hi: 'क्लासेस देखें' },
  'classes.schedule': { en: 'Class Schedule', hi: 'क्लास का समय' },
  'classes.join': { en: 'Join Class', hi: 'क्लास में शामिल हों' },
  'classes.register': { en: 'Register', hi: 'पंजीकरण करें' },
  'classes.enrolledStatus': { en: 'Enrolled', hi: 'नामांकित' },
  'classes.completed': { en: 'Completed', hi: 'पूर्ण' },
  'classes.inProgress': { en: 'In Progress', hi: 'प्रगति में' },
  'classes.teacher': { en: 'Teacher', hi: 'शिक्षक' },
  'classes.students': { en: 'Students', hi: 'विद्यार्थी' },
  'classes.duration': { en: 'Duration', hi: 'अवधि' },
  'classes.level': { en: 'Level', hi: 'स्तर' },
  'classes.beginner': { en: 'Beginner', hi: 'शुरुआती' },
  'classes.intermediate': { en: 'Intermediate', hi: 'मध्यम' },
  'classes.advanced': { en: 'Advanced', hi: 'उन्नत' },
  'classes.noClasses': { en: 'No classes scheduled', hi: 'कोई क्लास निर्धारित नहीं' },
  'classes.exploreClasses': { en: 'Explore Classes', hi: 'क्लासेस का अन्वेषण करें' },
  'classes.mySchedule': { en: 'My Schedule', hi: 'मेरा कार्यक्रम' },
  'classes.recordings': { en: 'Recordings', hi: 'रिकॉर्डिंग' },
  'classes.materials': { en: 'Class Materials', hi: 'क्लास सामग्री' },
  'classes.chat': { en: 'Class Chat', hi: 'क्लास चैट' },
  'classes.notes': { en: 'My Notes', hi: 'मेरे नोट्स' },
  
  // ========== LIBRARY SCREEN ==========
  'library.title': { en: 'Library', hi: 'लाइब्रेरी' },
  'library.browse': { en: 'Browse Library', hi: 'लाइब्रेरी देखें' },
  'library.search': { en: 'Search Library', hi: 'लाइब्रेरी में खोजें' },
  'library.categories': { en: 'Categories', hi: 'श्रेणियां' },
  'library.bhagavadGita': { en: 'Bhagavad Gita', hi: 'भगवद गीता' },
  'library.upanishads': { en: 'Upanishads', hi: 'उपनिषद' },
  'library.vedas': { en: 'Vedas', hi: 'वेद' },
  'library.puranas': { en: 'Puranas', hi: 'पुराण' },
  'library.stories': { en: 'Stories', hi: 'कहानियां' },
  'library.commentaries': { en: 'Commentaries', hi: 'टीकाएं' },
  'library.audio': { en: 'Audio', hi: 'ऑडियो' },
  'library.video': { en: 'Video', hi: 'वीडियो' },
  'library.text': { en: 'Text', hi: 'पाठ' },
  'library.playlist': { en: 'Playlists', hi: 'प्लेलिस्ट' },
  'library.favorites': { en: 'Favorites', hi: 'पसंदीदा' },
  'library.downloads': { en: 'Downloads', hi: 'डाउनलोड' },
  'library.recentlyViewed': { en: 'Recently Viewed', hi: 'हाल ही में देखा गया' },
  'library.recommended': { en: 'Recommended', hi: 'अनुशंसित' },
  'library.popular': { en: 'Popular', hi: 'लोकप्रिय' },
  'library.newAdditions': { en: 'New Additions', hi: 'नए जोड़' },
  'library.chapters': { en: 'Chapters', hi: 'अध्याय' },
  'library.verses': { en: 'Verses', hi: 'श्लोक' },
  'library.read': { en: 'Read', hi: 'पढ़ें' },
  'library.listen': { en: 'Listen', hi: 'सुनें' },
  'library.watch': { en: 'Watch', hi: 'देखें' },
  'library.download': { en: 'Download', hi: 'डाउनलोड करें' },
  'library.share': { en: 'Share', hi: 'साझा करें' },
  'library.addToPlaylist': { en: 'Add to Playlist', hi: 'प्लेलिस्ट में जोड़ें' },
  
  // ========== ASK KRISH SCREEN ==========
  'askKrish.title': { en: 'Ask Krish', hi: 'कृष्ण से पूछें' },
  'askKrish.subtitle': { en: 'Your AI spiritual guide', hi: 'आपका AI आध्यात्मिक मार्गदर्शक' },
  'askKrish.askQuestion': { en: 'Ask a question...', hi: 'एक प्रश्न पूछें...' },
  'askKrish.send': { en: 'Send', hi: 'भेजें' },
  'askKrish.typing': { en: 'Krish is typing...', hi: 'कृष्ण टाइप कर रहे हैं...' },
  'askKrish.recentQuestions': { en: 'Recent Questions', hi: 'हालिया प्रश्न' },
  'askKrish.popularQuestions': { en: 'Popular Questions', hi: 'लोकप्रिय प्रश्न' },
  'askKrish.suggestions': { en: 'Suggested Questions', hi: 'सुझाए गए प्रश्न' },
  'askKrish.history': { en: 'Question History', hi: 'प्रश्न इतिहास' },
  'askKrish.newChat': { en: 'New Chat', hi: 'नई चैट' },
  'askKrish.clearHistory': { en: 'Clear History', hi: 'इतिहास साफ़ करें' },
  'askKrish.categories': { en: 'Categories', hi: 'श्रेणियां' },
  'askKrish.philosophy': { en: 'Philosophy', hi: 'दर्शन' },
  'askKrish.karma': { en: 'Karma', hi: 'कर्म' },
  'askKrish.dharma': { en: 'Dharma', hi: 'धर्म' },
  'askKrish.meditation': { en: 'Meditation', hi: 'ध्यान' },
  'askKrish.dailyLife': { en: 'Daily Life', hi: 'दैनिक जीवन' },
  
  // ========== MENU SCREEN ==========
  'menu.title': { en: 'More', hi: 'और' },
  'menu.profile': { en: 'My Profile', hi: 'मेरी प्रोफ़ाइल' },
  'menu.account': { en: 'My Account', hi: 'मेरा खाता' },
  'menu.progress': { en: 'My Progress', hi: 'मेरी प्रगति' },
  'menu.badges': { en: 'Badges & Achievements', hi: 'बैज और उपलब्धियां' },
  'menu.rewards': { en: 'Rewards', hi: 'पुरस्कार' },
  'menu.calendar': { en: 'Calendar', hi: 'कैलेंडर' },
  'menu.notifications': { en: 'Notifications', hi: 'सूचनाएं' },
  'menu.settings': { en: 'Settings', hi: 'सेटिंग्स' },
  'menu.help': { en: 'Help & Support', hi: 'सहायता और समर्थन' },
  'menu.community': { en: 'Community', hi: 'समुदाय' },
  'menu.volunteer': { en: 'Volunteer', hi: 'स्वयंसेवक' },
  'menu.donate': { en: 'Donate', hi: 'दान करें' },
  'menu.inviteFriends': { en: 'Invite Friends', hi: 'मित्रों को आमंत्रित करें' },
  'menu.feedback': { en: 'Send Feedback', hi: 'प्रतिक्रिया भेजें' },
  'menu.about': { en: 'About LearnGeeta', hi: 'लर्नगीता के बारे में' },
  'menu.rateApp': { en: 'Rate App', hi: 'ऐप को रेट करें' },
  'menu.shareApp': { en: 'Share App', hi: 'ऐप साझा करें' },
  'menu.logout': { en: 'Logout', hi: 'लॉगआउट' },
  'menu.login': { en: 'Login', hi: 'लॉगिन' },
  
  // ========== SETTINGS SCREEN ==========
  'settings.title': { en: 'Settings', hi: 'सेटिंग्स' },
  'settings.language': { en: 'App Language', hi: 'ऐप की भाषा' },
  'settings.languageDesc': { en: 'Change the app language', hi: 'ऐप की भाषा बदलें' },
  'settings.switchLanguage': { en: 'Switch between English and Hindi interface', hi: 'अंग्रेजी और हिंदी इंटरफ़ेस के बीच स्विच करें' },
  'settings.english': { en: 'English', hi: 'अंग्रेज़ी' },
  'settings.hindi': { en: 'Hindi', hi: 'हिंदी' },
  'settings.general': { en: 'General Settings', hi: 'सामान्य सेटिंग्स' },
  'settings.notifications': { en: 'Notifications', hi: 'सूचनाएं' },
  'settings.privacy': { en: 'Privacy & Security', hi: 'गोपनीयता और सुरक्षा' },
  'settings.account': { en: 'Account & Profile', hi: 'खाता और प्रोफ़ाइल' },
  'settings.help': { en: 'Help & Support', hi: 'सहायता और समर्थन' },
  'settings.about': { en: 'About', hi: 'के बारे में' },
  'settings.logout': { en: 'Sign Out', hi: 'साइन आउट' },
  'settings.appearance': { en: 'Appearance', hi: 'रूप' },
  'settings.audio': { en: 'Audio & Media', hi: 'ऑड���यो और मीडिया' },
  'settings.downloads': { en: 'Downloads & Storage', hi: 'डाउनलोड और भंडारण' },
  'settings.editProfile': { en: 'Edit Profile', hi: 'प्रोफ़ाइल संपादित करें' },
  'settings.changePassword': { en: 'Change Password', hi: 'पासवर्ड बदलें' },
  'settings.deleteAccount': { en: 'Delete Account', hi: 'खाता हटाएं' },
  'settings.exportData': { en: 'Export My Data', hi: 'मेरा डेटा निर्यात करें' },
  
  // ========== PROGRESS SCREEN ==========
  'progress.title': { en: 'My Progress', hi: 'मेरी प्रगति' },
  'progress.overview': { en: 'Progress Overview', hi: 'प्रगति अवलोकन' },
  'progress.stats': { en: 'Statistics', hi: 'आंकड़े' },
  'progress.achievements': { en: 'Achievements', hi: 'उपलब्धियां' },
  'progress.streak': { en: 'Current Streak', hi: 'वर्तमान लकीर' },
  'progress.totalPoints': { en: 'Total Points', hi: 'कुल अंक' },
  'progress.completedClasses': { en: 'Completed Classes', hi: 'पूर्ण क्लासेस' },
  'progress.readingTime': { en: 'Reading Time', hi: 'पढ़ने का समय' },
  'progress.meditationTime': { en: 'Meditation Time', hi: 'ध्यान का समय' },
  'progress.badges': { en: 'Badges Earned', hi: 'अर्जित बैज' },
  'progress.level': { en: 'Current Level', hi: 'वर्तमान स्तर' },
  'progress.nextLevel': { en: 'Next Level', hi: 'अगला स्तर' },
  'progress.leaderboard': { en: 'Leaderboard', hi: 'लीडरबोर्ड' },
  'progress.weekly': { en: 'This Week', hi: 'इस सप्ताह' },
  'progress.monthly': { en: 'This Month', hi: 'इस महीने' },
  'progress.allTime': { en: 'All Time', hi: 'सर्वकालिक' },
  
  // ========== BADGES SCREEN ==========
  'badges.title': { en: 'Badges & Achievements', hi: 'बैज और उपलब्धियां' },
  'badges.earned': { en: 'Earned', hi: 'अर्जित' },
  'badges.locked': { en: 'Locked', hi: 'लॉक' },
  'badges.inProgress': { en: 'In Progress', hi: 'प्रगति में' },
  'badges.recent': { en: 'Recent Badges', hi: 'हाल के बैज' },
  'badges.all': { en: 'All Badges', hi: 'सभी बैज' },
  'badges.earnedOn': { en: 'Earned on', hi: 'पर अर्जित' },
  'badges.progress': { en: 'Progress', hi: 'प्रगति' },
  'badges.requirements': { en: 'Requirements', hi: 'आवश्यकताएं' },
  
  // ========== CALENDAR SCREEN ==========
  'calendar.title': { en: 'Calendar', hi: 'कैलेंडर' },
  'calendar.today': { en: 'Today', hi: 'आज' },
  'calendar.upcoming': { en: 'Upcoming Events', hi: 'आगामी कार्यक्रम' },
  'calendar.past': { en: 'Past Events', hi: 'पिछले कार्यक्रम' },
  'calendar.noEvents': { en: 'No events scheduled', hi: 'कोई कार्यक्रम निर्धारित नहीं' },
  'calendar.addEvent': { en: 'Add Event', hi: 'कार्यक्रम जोड़ें' },
  'calendar.viewDetails': { en: 'View Details', hi: 'विवरण देखें' },
  
  // ========== NOTIFICATIONS SCREEN ==========
  'notifications.title': { en: 'Notifications', hi: 'सूचनाएं' },
  'notifications.all': { en: 'All', hi: 'सभी' },
  'notifications.unread': { en: 'Unread', hi: 'अपठित' },
  'notifications.read': { en: 'Read', hi: 'पढ़ा हुआ' },
  'notifications.markAllRead': { en: 'Mark all as read', hi: 'सभी को पढ़ा हुआ चिह्नित करें' },
  'notifications.clear': { en: 'Clear All', hi: 'सभी साफ़ करें' },
  'notifications.noNotifications': { en: 'No notifications', hi: 'कोई सूचना नहीं' },
  'notifications.today': { en: 'Today', hi: 'आज' },
  'notifications.yesterday': { en: 'Yesterday', hi: 'कल' },
  'notifications.earlier': { en: 'Earlier', hi: 'पहले' },
  
  // ========== MEDITATION TIMER ==========
  'meditation.title': { en: 'Meditation Timer', hi: 'ध्यान टाइमर' },
  'meditation.start': { en: 'Start Meditation', hi: 'ध्यान शुरू करें' },
  'meditation.pause': { en: 'Pause', hi: 'रोकें' },
  'meditation.resume': { en: 'Resume', hi: 'फिर से शुरू करें' },
  'meditation.stop': { en: 'Stop', hi: 'बंद करें' },
  'meditation.duration': { en: 'Duration', hi: 'अवधि' },
  'meditation.setTimer': { en: 'Set Timer', hi: 'टाइमर सेट करें' },
  'meditation.minutes': { en: 'minutes', hi: 'मिनट' },
  'meditation.hours': { en: 'hours', hi: 'घंटे' },
  'meditation.backgroundSound': { en: 'Background Sound', hi: 'पृष्ठभूमि ध्वनि' },
  'meditation.none': { en: 'None', hi: 'कोई नहीं' },
  'meditation.omChanting': { en: 'Om Chanting', hi: 'ॐ जप' },
  'meditation.bellSound': { en: 'Bell Sound', hi: 'घंटी की आवाज़' },
  'meditation.nature': { en: 'Nature Sounds', hi: 'प्रकृति की ध्वनियाँ' },
  'meditation.complete': { en: 'Meditation Complete', hi: 'ध्यान पूर्ण' },
  'meditation.stats': { en: 'Meditation Stats', hi: 'ध्यान आंकड़े' },
  'meditation.totalTime': { en: 'Total Time', hi: 'कुल समय' },
  'meditation.sessions': { en: 'Sessions', hi: 'सत्र' },
  'meditation.streak': { en: 'Meditation Streak', hi: 'ध्यान की लकीर' },
  
  // ========== SHLOKA READER ==========
  'shloka.title': { en: 'Shloka Reader', hi: 'श्लोक पाठक' },
  'shloka.chapter': { en: 'Chapter', hi: 'अध्याय' },
  'shloka.verse': { en: 'Verse', hi: 'श्लोक' },
  'shloka.translation': { en: 'Translation', hi: 'अनुवाद' },
  'shloka.commentary': { en: 'Commentary', hi: 'टीका' },
  'shloka.audio': { en: 'Listen', hi: 'सुनें' },
  'shloka.favorite': { en: 'Add to Favorites', hi: 'पसंदीदा में जोड़ें' },
  'shloka.share': { en: 'Share', hi: 'साझा करें' },
  'shloka.memorize': { en: 'Memorize', hi: 'याद करें' },
  'shloka.practice': { en: 'Practice', hi: 'अभ्यास' },
  'shloka.nextVerse': { en: 'Next Verse', hi: 'अगला श्लोक' },
  'shloka.previousVerse': { en: 'Previous Verse', hi: 'पिछला श्लोक' },
  'shloka.sanskrit': { en: 'Sanskrit', hi: 'संस्कृत' },
  'shloka.devanagari': { en: 'Devanagari', hi: 'देवनागरी' },
  'shloka.transliteration': { en: 'Transliteration', hi: 'लिप्यंतरण' },
  
  // ========== REWARDS SCREEN ==========
  'rewards.title': { en: 'Rewards', hi: 'पुरस्कार' },
  'rewards.points': { en: 'Your Points', hi: 'आपके अंक' },
  'rewards.redeem': { en: 'Redeem', hi: 'भुनाएं' },
  'rewards.available': { en: 'Available Rewards', hi: 'उपलब्ध पुरस्कार' },
  'rewards.redeemed': { en: 'Redeemed', hi: 'भुनाया गया' },
  'rewards.history': { en: 'Reward History', hi: 'पुरस्कार इतिहास' },
  'rewards.earnMore': { en: 'Earn More Points', hi: 'अधिक अंक अर्जित करें' },
  'rewards.howToEarn': { en: 'How to Earn', hi: 'कैसे अर्जित करें' },
  
  // ========== MY ACCOUNT SCREEN ==========
  'account.title': { en: 'My Account', hi: 'मेरा खाता' },
  'account.profile': { en: 'Profile', hi: 'प्रोफ़ाइल' },
  'account.editProfile': { en: 'Edit Profile', hi: 'प्रोफ़ाइल संपादित करें' },
  'account.name': { en: 'Name', hi: 'नाम' },
  'account.email': { en: 'Email', hi: 'ईमेल' },
  'account.phone': { en: 'Phone', hi: 'फ़ोन' },
  'account.age': { en: 'Age', hi: 'आयु' },
  'account.location': { en: 'Location', hi: 'स्थान' },
  'account.bio': { en: 'Bio', hi: 'बायो' },
  'account.memberSince': { en: 'Member Since', hi: 'से सदस्य' },
  'account.statistics': { en: 'Statistics', hi: 'आंकड़े' },
  
  // ========== COMMON ACTIONS ==========
  'action.continue': { en: 'Continue', hi: 'जारी रखें' },
  'action.cancel': { en: 'Cancel', hi: 'रद्द करें' },
  'action.save': { en: 'Save', hi: 'सहेजें' },
  'action.edit': { en: 'Edit', hi: 'संपादित करें' },
  'action.delete': { en: 'Delete', hi: 'हटाएं' },
  'action.back': { en: 'Back', hi: 'वापस' },
  'action.next': { en: 'Next', hi: 'अगला' },
  'action.skip': { en: 'Skip', hi: 'छोड़ें' },
  'action.done': { en: 'Done', hi: 'पूर्ण' },
  'action.confirm': { en: 'Confirm', hi: 'पुष्टि करें' },
  'action.close': { en: 'Close', hi: 'बंद करें' },
  'action.submit': { en: 'Submit', hi: 'सबमिट करें' },
  'action.apply': { en: 'Apply', hi: 'लागू करें' },
  'action.reset': { en: 'Reset', hi: 'रीसेट करें' },
  'action.refresh': { en: 'Refresh', hi: 'रीफ्रेश करें' },
  'action.retry': { en: 'Retry', hi: 'पुनः प्रयास करें' },
  'action.viewAll': { en: 'View All', hi: 'सभी देखें' },
  'action.viewMore': { en: 'View More', hi: 'और देखें' },
  'action.seeAll': { en: 'See All', hi: 'सभी देखें' },
  'action.learnMore': { en: 'Learn More', hi: 'और जानें' },
  'action.getStarted': { en: 'Get Started', hi: 'शुरू करें' },
  'action.tryAgain': { en: 'Try Again', hi: 'फिर से प्रयास करें' },
  'action.ok': { en: 'OK', hi: 'ठीक है' },
  'action.yes': { en: 'Yes', hi: 'हां' },
  'action.no': { en: 'No', hi: 'नहीं' },
  
  // ========== COMMON LABELS ==========
  'common.loading': { en: 'Loading...', hi: 'लोड हो रहा है...' },
  'common.search': { en: 'Search', hi: 'खोजें' },
  'common.filter': { en: 'Filter', hi: 'फ़िल्टर' },
  'common.sort': { en: 'Sort', hi: 'क्रमबद्ध करें' },
  'common.all': { en: 'All', hi: 'सभी' },
  'common.new': { en: 'New', hi: 'नया' },
  'common.popular': { en: 'Popular', hi: 'लोकप्रिय' },
  'common.trending': { en: 'Trending', hi: 'ट्रेंडिंग' },
  'common.recent': { en: 'Recent', hi: 'हाल का' },
  'common.today': { en: 'Today', hi: 'आज' },
  'common.yesterday': { en: 'Yesterday', hi: 'कल' },
  'common.thisWeek': { en: 'This Week', hi: 'इस सप्ताह' },
  'common.thisMonth': { en: 'This Month', hi: 'इस महीने' },
  'common.date': { en: 'Date', hi: 'तारीख' },
  'common.time': { en: 'Time', hi: 'समय' },
  'common.duration': { en: 'Duration', hi: 'अवधि' },
  'common.status': { en: 'Status', hi: 'स्थिति' },
  'common.category': { en: 'Category', hi: 'श्रेणी' },
  'common.description': { en: 'Description', hi: 'विवरण' },
  'common.details': { en: 'Details', hi: 'विवरण' },
  'common.noResults': { en: 'No results found', hi: 'कोई परिणाम नहीं मिला' },
  'common.noData': { en: 'No data available', hi: 'कोई डेटा उपलब्ध नहीं' },
  'common.comingSoon': { en: 'Coming Soon', hi: 'जल्द आ रहा है' },
  'common.underDevelopment': { en: 'Under Development', hi: 'विकास में' },
  
  // ========== TOAST MESSAGES ==========
  'toast.loginRequired': { en: 'Please login to access this feature', hi: 'कृपया इस सुविधा को उपयोग करने के लिए लॉगिन करें' },
  'toast.guestMode': { en: 'Browsing as guest', hi: 'अतिथि के रूप में ब्राउज़ कर रहे हैं' },
  'toast.guestLimited': { en: 'Browsing as guest - some features are limited', hi: 'अतिथि के रूप में ब्राउज़ - कुछ सुविधाएं सीमित हैं' },
  'toast.loginAnytime': { en: 'Login anytime to unlock full access', hi: 'पूर्ण पहुंच के लिए कभी भी लॉगिन करें' },
  'toast.languageChanged': { en: 'Language changed successfully', hi: 'भाषा सफलतापूर्वक बदल गई' },
  'toast.saved': { en: 'Saved successfully', hi: 'सफलतापूर्वक सहेजा गया' },
  'toast.error': { en: 'Something went wrong', hi: 'कुछ गलत हो गया' },
  'toast.success': { en: 'Success', hi: 'सफलता' },
  'toast.failed': { en: 'Failed', hi: 'विफल' },
  'toast.copied': { en: 'Copied to clipboard', hi: 'क्लिपबोर्ड पर कॉपी किया गया' },
  'toast.shared': { en: 'Shared successfully', hi: 'सफलतापूर्वक साझा किया गया' },
  'toast.added': { en: 'Added successfully', hi: 'सफलतापूर्वक जोड़ा गया' },
  'toast.removed': { en: 'Removed successfully', hi: 'सफलतापूर्वक हटाया गया' },
  'toast.updated': { en: 'Updated successfully', hi: 'सफलतापूर्वक अपडेट किया गया' },
  
  // ========== TIME & DATE ==========
  'time.now': { en: 'Now', hi: 'अभी' },
  'time.min': { en: 'min', hi: 'मिनट' },
  'time.mins': { en: 'mins', hi: 'मिनट' },
  'time.hour': { en: 'hour', hi: 'घंटा' },
  'time.hours': { en: 'hours', hi: 'घंटे' },
  'time.day': { en: 'day', hi: 'दिन' },
  'time.days': { en: 'days', hi: 'दिन' },
  'time.week': { en: 'week', hi: 'सप्ताह' },
  'time.weeks': { en: 'weeks', hi: 'सप्ताह' },
  'time.month': { en: 'month', hi: 'महीना' },
  'time.months': { en: 'months', hi: 'महीने' },
  'time.year': { en: 'year', hi: 'वर्ष' },
  'time.years': { en: 'years', hi: 'वर्ष' },
  'time.ago': { en: 'ago', hi: 'पहले' },
  'time.remaining': { en: 'remaining', hi: 'शेष' },
  'time.left': { en: 'left', hi: 'बचा है' },
  
  // ========== GREETINGS & MESSAGES ==========
  'greeting.goodMorning': { en: 'Good Morning', hi: 'सुप्रभात' },
  'greeting.goodAfternoon': { en: 'Good Afternoon', hi: 'नमस्कार' },
  'greeting.goodEvening': { en: 'Good Evening', hi: 'शुभ संध्या' },
  'greeting.goodNight': { en: 'Good Night', hi: 'शुभ रात्रि' },
  'greeting.namaste': { en: 'Namaste', hi: 'नमस्ते' },
  'greeting.welcome': { en: 'Welcome', hi: 'स्वागत है' },
  'greeting.welcomeBack': { en: 'Welcome Back', hi: 'वापसी पर स्वागत है' },
  
  // ========== STATUS LABELS ==========
  'status.active': { en: 'Active', hi: 'सक्रि���' },
  'status.inactive': { en: 'Inactive', hi: 'निष्क्रिय' },
  'status.completed': { en: 'Completed', hi: 'पूर्ण' },
  'status.inProgress': { en: 'In Progress', hi: 'प्रगति में' },
  'status.pending': { en: 'Pending', hi: 'लंबित' },
  'status.upcoming': { en: 'Upcoming', hi: 'आगामी' },
  'status.past': { en: 'Past', hi: 'बीता हुआ' },
  'status.live': { en: 'Live', hi: 'लाइव' },
  'status.offline': { en: 'Offline', hi: 'ऑफलाइन' },
  'status.online': { en: 'Online', hi: 'ऑनलाइन' },
};

/**
 * Get current language from localStorage
 */
export function getCurrentLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const saved = localStorage.getItem('learngeeta_language');
  return (saved === 'hi' || saved === 'en') ? saved : 'en';
}

/**
 * Set language preference
 */
export function setLanguage(lang: Language): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('learngeeta_language', lang);
  
  // Dispatch custom event for components to react
  window.dispatchEvent(new CustomEvent('languagechange', { detail: { language: lang } }));
}

/**
 * Get translated text for a key
 */
export function t(key: string, lang?: Language): string {
  const currentLang = lang || getCurrentLanguage();
  const translation = translations[key];
  
  if (!translation) {
    console.warn(`Translation missing for key: ${key}`);
    return key;
  }
  
  return translation[currentLang] || translation.en || key;
}

/**
 * Hook to use translations in React components
 */
import React from 'react';

export function useTranslation() {
  const [language, setLanguageState] = React.useState<Language>(getCurrentLanguage());
  
  React.useEffect(() => {
    const handleLanguageChange = (e: any) => {
      setLanguageState(e.detail.language);
    };
    
    window.addEventListener('languagechange', handleLanguageChange);
    return () => window.removeEventListener('languagechange', handleLanguageChange);
  }, []);
  
  const translate = (key: string) => t(key, language);
  
  return { t: translate, language, setLanguage };
}
