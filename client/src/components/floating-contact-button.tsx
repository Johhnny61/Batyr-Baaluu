import { useState } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language-provider";
import { SiTelegram, SiWhatsapp } from "react-icons/si";
import { useQuery } from "@tanstack/react-query";
import type { SiteSettings } from "@shared/schema";

export function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ["/api/content/settings"],
  });

  const contactOptions = [
    {
      icon: SiTelegram,
      label: "Telegram",
      testId: "telegram",
      href: settings?.telegramUsername
        ? `https://t.me/${settings.telegramUsername}`
        : "https://t.me/batyr",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: SiWhatsapp,
      label: "WhatsApp",
      testId: "whatsapp",
      href: settings?.whatsappNumber
        ? `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}`
        : "https://wa.me/1234567890",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Phone,
      label: t("Позвонить", "Call"),
      testId: "call",
      href: settings?.phoneNumber
        ? `tel:${settings.phoneNumber.replace(/[^0-9+]/g, "")}`
        : "tel:+1234567890",
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <div className="fixed bottom-4 right-2 z-50">
      {/* Contact Options */}
      <div
        className={`flex flex-col gap-2 mb-2 transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {contactOptions.map((option, index) => {
          const Icon = option.icon;
          return (
            <Button
              key={option.label}
              size="icon"
              className={`bg-gradient-to-r ${option.color} text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 h-20 w-20 rounded-full`}
              onClick={() => window.open(option.href, "_blank")}
              style={{
                animation: isOpen
                  ? `slide-in-right 0.3s ease-out ${index * 0.1}s both`
                  : "none",
              }}
              aria-label={option.label}
              data-testid={`button-contact-${option.testId}`}
            >
              <Icon size={56} className="!h-10 !w-10" aria-hidden="true" />
            </Button>
          );
        })}
      </div>

      {/* Main Toggle Button */}
      <Button
        size="icon"
        className={`h-20 w-20 rounded-full shadow-2xl transition-all duration-300 [--icon-size:2.5rem] ${
          isOpen
            ? "bg-destructive hover:bg-destructive/90 rotate-90"
            : "gradient-primary hover:scale-110"
        }`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={
          isOpen
            ? t("Закрыть контакты", "Close contacts")
            : t("Открыть контакты", "Open contacts")
        }
        aria-expanded={isOpen}
        data-testid="button-toggle-contacts"
      >
        {isOpen ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="!h-10 !w-10" aria-hidden="true" />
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
