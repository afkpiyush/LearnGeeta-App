import { useState, useEffect } from "react";
import { MobileLayout } from "../MobileLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Slider } from "../ui/slider";
import { getCurrentLanguage, setLanguage, useTranslation, type Language } from "../../utils/simpleTranslate";
import { toast } from "sonner@2.0.3";
import { 
  Languages,
  Clock,
  Bell,
  Shield,
  Volume2,
  Moon,
  Download,
  HelpCircle,
  Mail,
  MessageCircle,
  Smartphone,
  Globe,
  Database,
  Lock,
  Trash2,
  LogOut,
  ChevronRight,
  User,
  Settings as SettingsIcon
} from "lucide-react";

interface SettingsScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function SettingsScreen({ onBack, onNavigate }: SettingsScreenProps) {
  const { t, language, setLanguage: changeAppLanguage } = useTranslation();
  
  const [settings, setSettings] = useState({
    language: "english",
    timezone: "ist",
    theme: "light",
    notifications: {
      push: true,
      email: true,
      sms: false,
      classes: true,
      meditation: true,
      achievements: true,
      community: false,
      marketing: false
    },
    audio: {
      volume: [80],
      autoplay: true,
      backgroundChant: true,
      downloadQuality: "high"
    },
    privacy: {
      profileVisible: true,
      progressVisible: true,
      onlineStatus: true,
      dataCollection: true
    },
    downloads: {
      autoDownload: false,
      wifiOnly: true,
      storageLimit: "2gb"
    }
  });

  // Handle language change
  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    changeAppLanguage(lang);
    toast.success(t('toast.languageChanged'));
  };

  const updateSetting = (category: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }));
  };

  const settingSections = [
    {
      title: "Account & Profile",
      icon: User,
      items: [
        {
          id: "edit-profile",
          title: "Edit Profile",
          subtitle: "Update your personal information",
          type: "navigation",
          action: () => onNavigate('edit-profile')
        },
        {
          id: "language",
          title: "Language",
          subtitle: "Choose your preferred language",
          type: "select",
          value: settings.language,
          options: [
            { value: "english", label: "English" },
            { value: "hindi", label: "हिंदी (Hindi)" },
            { value: "sanskrit", label: "संस्कृत (Sanskrit)" },
            { value: "gujarati", label: "ગુજરાતી (Gujarati)" },
            { value: "bengali", label: "বাংলা (Bengali)" }
          ],
          onChange: (value: string) => setSettings(prev => ({ ...prev, language: value }))
        },
        {
          id: "timezone",
          title: "Timezone",
          subtitle: "Set your local timezone",
          type: "select",
          value: settings.timezone,
          options: [
            { value: "ist", label: "IST (India Standard Time)" },
            { value: "pst", label: "PST (Pacific Standard Time)" },
            { value: "est", label: "EST (Eastern Standard Time)" },
            { value: "gmt", label: "GMT (Greenwich Mean Time)" }
          ],
          onChange: (value: string) => setSettings(prev => ({ ...prev, timezone: value }))
        }
      ]
    },
    {
      title: "Notifications",
      icon: Bell,
      items: [
        {
          id: "push-notifications",
          title: "Push Notifications",
          subtitle: "Receive app notifications",
          type: "toggle",
          value: settings.notifications.push,
          onChange: (value: boolean) => updateSetting('notifications', 'push', value)
        },
        {
          id: "email-notifications",
          title: "Email Notifications",
          subtitle: "Receive updates via email",
          type: "toggle",
          value: settings.notifications.email,
          onChange: (value: boolean) => updateSetting('notifications', 'email', value)
        },
        {
          id: "class-reminders",
          title: "Class Reminders",
          subtitle: "Get notified before classes start",
          type: "toggle",
          value: settings.notifications.classes,
          onChange: (value: boolean) => updateSetting('notifications', 'classes', value)
        },
        {
          id: "meditation-reminders",
          title: "Meditation Reminders",
          subtitle: "Daily meditation practice reminders",
          type: "toggle",
          value: settings.notifications.meditation,
          onChange: (value: boolean) => updateSetting('notifications', 'meditation', value)
        },
        {
          id: "achievement-notifications",
          title: "Achievement Notifications",
          subtitle: "Celebrate badges and milestones",
          type: "toggle",
          value: settings.notifications.achievements,
          onChange: (value: boolean) => updateSetting('notifications', 'achievements', value)
        }
      ]
    },
    {
      title: "Audio & Media",
      icon: Volume2,
      items: [
        {
          id: "audio-volume",
          title: "Default Volume",
          subtitle: "Set default audio playback volume",
          type: "slider",
          value: settings.audio.volume,
          onChange: (value: number[]) => updateSetting('audio', 'volume', value)
        },
        {
          id: "autoplay",
          title: "Autoplay Audio",
          subtitle: "Automatically play next audio content",
          type: "toggle",
          value: settings.audio.autoplay,
          onChange: (value: boolean) => updateSetting('audio', 'autoplay', value)
        },
        {
          id: "background-chant",
          title: "Background Chanting",
          subtitle: "Play Om chanting during meditation",
          type: "toggle",
          value: settings.audio.backgroundChant,
          onChange: (value: boolean) => updateSetting('audio', 'backgroundChant', value)
        },
        {
          id: "download-quality",
          title: "Download Quality",
          subtitle: "Audio download quality preference",
          type: "select",
          value: settings.audio.downloadQuality,
          options: [
            { value: "low", label: "Low (64kbps)" },
            { value: "medium", label: "Medium (128kbps)" },
            { value: "high", label: "High (320kbps)" }
          ],
          onChange: (value: string) => updateSetting('audio', 'downloadQuality', value)
        }
      ]
    },
    {
      title: "Privacy & Security",
      icon: Shield,
      items: [
        {
          id: "profile-visibility",
          title: "Public Profile",
          subtitle: "Make your profile visible to others",
          type: "toggle",
          value: settings.privacy.profileVisible,
          onChange: (value: boolean) => updateSetting('privacy', 'profileVisible', value)
        },
        {
          id: "progress-visibility",
          title: "Progress Sharing",
          subtitle: "Allow others to see your progress",
          type: "toggle",
          value: settings.privacy.progressVisible,
          onChange: (value: boolean) => updateSetting('privacy', 'progressVisible', value)
        },
        {
          id: "online-status",
          title: "Online Status",
          subtitle: "Show when you're active",
          type: "toggle",
          value: settings.privacy.onlineStatus,
          onChange: (value: boolean) => updateSetting('privacy', 'onlineStatus', value)
        },
        {
          id: "change-password",
          title: "Change Password",
          subtitle: "Update your account password",
          type: "navigation",
          action: () => onNavigate('change-password')
        },
        {
          id: "two-factor",
          title: "Two-Factor Authentication",
          subtitle: "Add extra security to your account",
          type: "navigation",
          action: () => onNavigate('two-factor-setup')
        },
        {
          id: "privacy-settings",
          title: "Privacy Settings",
          subtitle: "Manage data and privacy preferences",
          type: "navigation",
          action: () => onNavigate('privacy-settings')
        }
      ]
    },
    {
      title: "Downloads & Storage",
      icon: Download,
      items: [
        {
          id: "auto-download",
          title: "Auto Download",
          subtitle: "Automatically download content for offline use",
          type: "toggle",
          value: settings.downloads.autoDownload,
          onChange: (value: boolean) => updateSetting('downloads', 'autoDownload', value)
        },
        {
          id: "wifi-only",
          title: "Wi-Fi Only Downloads",
          subtitle: "Only download content when connected to Wi-Fi",
          type: "toggle",
          value: settings.downloads.wifiOnly,
          onChange: (value: boolean) => updateSetting('downloads', 'wifiOnly', value)
        },
        {
          id: "storage-limit",
          title: "Storage Limit",
          subtitle: "Maximum space for offline content",
          type: "select",
          value: settings.downloads.storageLimit,
          options: [
            { value: "500mb", label: "500 MB" },
            { value: "1gb", label: "1 GB" },
            { value: "2gb", label: "2 GB" },
            { value: "5gb", label: "5 GB" },
            { value: "unlimited", label: "Unlimited" }
          ],
          onChange: (value: string) => updateSetting('downloads', 'storageLimit', value)
        },
        {
          id: "manage-downloads",
          title: "Manage Downloads",
          subtitle: "View and delete downloaded content",
          type: "navigation",
          action: () => onNavigate('manage-downloads')
        }
      ]
    },
    {
      title: "Support & About",
      icon: HelpCircle,
      items: [
        {
          id: "help-center",
          title: "Help Center",
          subtitle: "Get answers to common questions",
          type: "navigation",
          action: () => onNavigate('help')
        },
        {
          id: "contact-support",
          title: "Contact Support",
          subtitle: "Get help from our support team",
          type: "navigation",
          action: () => onNavigate('contact-support')
        },
        {
          id: "feedback",
          title: "Send Feedback",
          subtitle: "Help us improve the app",
          type: "navigation",
          action: () => onNavigate('feedback')
        },
        {
          id: "about",
          title: "About LearnGeeta",
          subtitle: "App version and information",
          type: "navigation",
          action: () => onNavigate('about')
        }
      ]
    }
  ];

  const renderSettingItem = (item: any) => {
    switch (item.type) {
      case "toggle":
        return (
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h4 className="font-medium text-foreground">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.subtitle}</p>
            </div>
            <Switch 
              checked={item.value}
              onCheckedChange={item.onChange}
            />
          </div>
        );
        
      case "select":
        return (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.subtitle}</p>
              </div>
            </div>
            <Select value={item.value} onValueChange={item.onChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {item.options.map((option: any) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );
        
      case "slider":
        return (
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.subtitle}</p>
              </div>
              <span className="text-sm font-medium text-foreground">{item.value[0]}%</span>
            </div>
            <Slider
              value={item.value}
              onValueChange={item.onChange}
              max={100}
              step={5}
              className="w-full"
            />
          </div>
        );
        
      case "navigation":
        return (
          <button 
            onClick={item.action}
            className="flex items-center justify-between w-full text-left"
          >
            <div className="flex-1">
              <h4 className="font-medium text-foreground">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.subtitle}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        );
        
      default:
        return null;
    }
  };

  return (
    <MobileLayout
      title={t('settings.title')}
      showBack
      onBack={onBack}
      showBottomNav={false}
    >
      <div className="space-y-6 pb-4">
        {/* Simple Language Toggle - English/Hindi Only */}
        <div className="px-4 pt-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Languages className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{t('settings.language')}</h3>
                  <p className="text-sm text-muted-foreground">{t('settings.languageDesc')}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={language === 'en' ? 'default' : 'outline'}
                  className="w-full"
                  onClick={() => handleLanguageChange('en')}
                >
                  🇬🇧 English
                </Button>
                <Button
                  variant={language === 'hi' ? 'default' : 'outline'}
                  className="w-full"
                  onClick={() => handleLanguageChange('hi')}
                >
                  🇮🇳 हिंदी
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground mt-3 text-center">
                {language === 'en' 
                  ? 'Switch between English and Hindi interface' 
                  : 'अंग्रेजी और हिंदी इंटरफ़ेस के बीच स्विच करें'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Settings Sections */}
        {settingSections.map((section, sectionIndex) => {
          const Icon = section.icon;
          return (
            <div key={sectionIndex} className="px-4">
              <div className="flex items-center space-x-2 mb-4">
                <Icon className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">{section.title}</h3>
              </div>
              
              <Card>
                <CardContent className="p-0">
                  {section.items.map((item, itemIndex) => (
                    <div 
                      key={item.id}
                      className={`p-4 ${
                        itemIndex < section.items.length - 1 ? 'border-b border-border' : ''
                      }`}
                    >
                      {renderSettingItem(item)}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          );
        })}

        {/* Danger Zone */}
        <div className="px-4">
          <h3 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Trash2 className="w-5 h-5 text-destructive" />
            <span>Account Actions</span>
          </h3>
          
          <Card>
            <CardContent className="p-4 space-y-4">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => onNavigate('export-data')}
              >
                <Database className="w-4 h-4 mr-2" />
                Export My Data
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => onNavigate('delete-account')}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </Button>
              
              <Button 
                variant="destructive" 
                className="w-full justify-start"
                onClick={() => {
                  // Handle logout
                  onNavigate('login' as any);
                }}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* App Version */}
        <div className="px-4">
          <Card className="bg-muted/50">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-muted-foreground">
                LearnGeeta Mobile App
              </p>
              <p className="text-xs text-muted-foreground">
                Version 2.1.0 (Build 2024.11.15)
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </MobileLayout>
  );
}