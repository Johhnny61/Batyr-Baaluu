import { useState } from 'react';
import { Menu, X, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from './language-provider';
import { useQuery } from '@tanstack/react-query';
import type { SiteSettings } from '@shared/schema';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  
  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ['/api/content/settings'],
  });

  const navItems = [
    { ru: 'Коллекции', en: 'Collections', href: '#collections' },
    { ru: 'Этапы работы', en: 'Work Stages', href: '#stages' },
    { ru: 'О нас', en: 'About', href: '#about' },
    { ru: 'Производство', en: 'Production', href: '#production' },
    { ru: 'Контакты', en: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-heading font-bold gradient-text-primary" data-testid="logo-batyr">
              {settings?.companyName || 'BATYR'}
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md transition-all"
                data-testid={`nav-link-${item.href.slice(1)}`}
              >
                {t(item.ru, item.en)}
              </button>
            ))}
          </nav>

          {/* Language Toggle & Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* iPhone-style Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
              className="relative inline-flex items-center h-8 w-20 rounded-full bg-muted border border-border transition-all duration-300 hover-elevate"
              role="switch"
              aria-checked={language === 'en'}
              aria-label={t('Переключить язык', 'Switch language')}
              data-testid="button-language-toggle"
            >
              {/* Sliding indicator */}
              <span
                className={`absolute top-0.5 bottom-0.5 w-9 rounded-full bg-gradient-to-r from-primary to-chart-2 shadow-lg transition-all duration-300 ${
                  language === 'ru' ? 'left-0.5' : 'left-[42px]'
                }`}
                aria-hidden="true"
              />
              {/* Labels */}
              <span className={`absolute left-2 text-xs font-semibold transition-colors duration-300 ${language === 'ru' ? 'text-primary-foreground' : 'text-muted-foreground'}`} aria-hidden="true">
                RU
              </span>
              <span className={`absolute right-2 text-xs font-semibold transition-colors duration-300 ${language === 'en' ? 'text-primary-foreground' : 'text-muted-foreground'}`} aria-hidden="true">
                EN
              </span>
            </button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left px-4 py-3 text-sm font-medium text-foreground hover-elevate rounded-md transition-all"
                  data-testid={`mobile-nav-link-${item.href.slice(1)}`}
                >
                  {t(item.ru, item.en)}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
