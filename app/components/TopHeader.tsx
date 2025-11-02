import { Search, Moon, Sun, Bell, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleTheme } from '../store/slices/themeSlice';
import { toggleLanguage } from '../store/slices/languageSlice';
import { useCallback } from 'react';

interface TopHeaderProps {
  breadcrumbs: string[];
}

export function TopHeader({ breadcrumbs }: TopHeaderProps) {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.mode);
  const language = useAppSelector((state) => state.language.current);
  const isRTL = language === 'fa';

  const handleThemeToggle = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  const handleLanguageToggle = useCallback(() => {
    dispatch(toggleLanguage());
  }, [dispatch]);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="flex h-16 items-center gap-4 px-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb">
          <div className="flex items-center gap-2 text-sm">
            {breadcrumbs.map((crumb, index) => (
              <div key={index} className="flex items-center gap-2">
                {index > 0 && <span className="text-muted-foreground">/</span>}
                <span 
                  className={index === breadcrumbs.length - 1 ? 'font-medium' : 'text-muted-foreground'}
                  aria-current={index === breadcrumbs.length - 1 ? 'page' : undefined}
                >
                  {crumb}
                </span>
              </div>
            ))}
          </div>
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search */}
        <div className="relative w-80 hidden lg:block">
          <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
          <Input
            placeholder={language === 'fa' ? 'جستجو...' : 'Search...'}
            className={`${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} h-9 bg-muted border-border`}
            aria-label={language === 'fa' ? 'جستجو' : 'Search'}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          {/* Notifications */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-9 w-9 relative"
            aria-label={language === 'fa' ? 'اعلان‌ها' : 'Notifications'}
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-primary rounded-full" />
          </Button>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={handleThemeToggle}
            aria-label={theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {/* Language Toggle */}
          <Button
            variant="ghost"
            size="sm"
            className="h-9"
            onClick={handleLanguageToggle}
            aria-label={language === 'fa' ? 'تغییر زبان به انگلیسی' : 'Switch to Persian'}
          >
            {language === 'en' ? 'فارسی' : 'English'}
          </Button>

          {/* Settings */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-9 w-9"
            aria-label={language === 'fa' ? 'تنظیمات' : 'Settings'}
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}