import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from './language-provider';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-background border-t border-border py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold gradient-text-primary">BATYR</h3>
            <p className="text-muted-foreground">
              {t(
                'Швейная фабрика премиальных блузок. Качество на каждом этапе производства.',
                'Premium blouse sewing factory. Quality at every stage of production.'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-lg">
              {t('Быстрые ссылки', 'Quick Links')}
            </h4>
            <ul className="space-y-2">
              {[
                { ru: 'Коллекции', en: 'Collections', href: '#collections' },
                { ru: 'Этапы работы', en: 'Work Stages', href: '#stages' },
                { ru: 'О нас', en: 'About', href: '#about' },
                { ru: 'Производство', en: 'Production', href: '#production' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(link.ru, link.en)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-lg">
              {t('Контакты', 'Contact')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>+7 (___) ___-__-__</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span>info@batyr.com</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>{t('Адрес производства', 'Production address')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 Batyr. {t('Все права защищены.', 'All rights reserved.')}</p>
        </div>
      </div>
    </footer>
  );
}
