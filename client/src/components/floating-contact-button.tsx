import { useState } from 'react';
import { MessageCircle, X, Send, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from './language-provider';
import { SiTelegram, SiWhatsapp } from 'react-icons/si';

export function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  const contactOptions = [
    {
      icon: SiTelegram,
      label: 'Telegram',
      href: 'https://t.me/batyr',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: SiWhatsapp,
      label: 'WhatsApp',
      href: 'https://wa.me/1234567890',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Phone,
      label: t('Позвонить', 'Call'),
      href: 'tel:+1234567890',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Contact Options */}
      <div 
        className={`flex flex-col gap-3 mb-3 transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {contactOptions.map((option, index) => {
          const Icon = option.icon;
          return (
            <Button
              key={option.label}
              size="lg"
              className={`bg-gradient-to-r ${option.color} text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 gap-2`}
              onClick={() => window.open(option.href, '_blank')}
              style={{ 
                animation: isOpen ? `slide-in-right 0.3s ease-out ${index * 0.1}s both` : 'none'
              }}
              data-testid={`button-contact-${option.label.toLowerCase()}`}
            >
              <Icon className="h-5 w-5" />
              {option.label}
            </Button>
          );
        })}
      </div>

      {/* Main Toggle Button */}
      <Button
        size="lg"
        className={`h-14 w-14 rounded-full shadow-2xl transition-all duration-300 ${
          isOpen 
            ? 'bg-destructive hover:bg-destructive/90 rotate-90' 
            : 'gradient-primary hover:scale-110'
        }`}
        onClick={() => setIsOpen(!isOpen)}
        data-testid="button-toggle-contacts"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </Button>

      <style>{`
        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
