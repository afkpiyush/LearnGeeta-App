import { Home, Calendar, BookOpen, Bot, Menu, Moon } from "lucide-react";
import { useTranslation } from "../utils/simpleTranslate";
import { Link, useLocation } from "react-router";

export function BottomNav() {
  const { t } = useTranslation();
  const location = useLocation();
  
  const navItems = [
    { id: 'home', icon: Home, labelKey: 'nav.home', path: '/' },
    { id: 'classes', icon: Calendar, labelKey: 'nav.classes', path: '/classes' },
    { id: 'night', icon: Moon, labelKey: 'nav.night', path: '/night-meditation' },
    { id: 'library', icon: BookOpen, labelKey: 'nav.library', path: '/library' },
    { id: 'ask-krish', icon: Bot, labelKey: 'nav.askKrish', path: '/ask-krish' },
    { id: 'more', icon: Menu, labelKey: 'nav.more', path: '/menu' },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[390px] bg-white border-t border-border z-50" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`flex flex-col items-center justify-center min-w-[52px] py-2 px-2 rounded-lg transition-all duration-200 ${
                item.id === 'night' && isActive
                  ? 'text-white shadow-sm'
                  : isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : item.id === 'night'
                  ? 'text-slate-500 hover:text-slate-700'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            style={item.id === 'night' && isActive ? { background: 'linear-gradient(135deg, #0c1235 0%, #1a0a2e 100%)', boxShadow: '0 2px 12px rgba(249,115,22,0.35)' } : {}}
            >
              <Icon className={`w-5 h-5 mb-1 ${
                item.id === 'night' && isActive
                  ? 'text-orange-400'
                  : isActive
                  ? 'text-primary-foreground'
                  : item.id === 'night'
                  ? 'text-slate-400'
                  : ''
              }`} />
              <span className={`text-xs font-medium ${
                item.id === 'night' && isActive
                  ? 'text-orange-300'
                  : isActive
                  ? 'text-primary-foreground'
                  : ''
              }`}>
                {t(item.labelKey)}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}