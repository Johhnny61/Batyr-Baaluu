import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from './language-provider';
import heroImage from '@assets/stock_images/elegant_fashion_blou_817e21a1.jpg';

export function Hero() {
  const { t } = useLanguage();

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Batyr Collections"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-6 md:space-y-8 animate-in fade-in-up duration-700">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground">
            {t('Элегантные блузки', 'Elegant Blouses')}
            <br />
            <span className="gradient-text-primary">{t('от Batyr', 'by Batyr')}</span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto">
            {t(
              'От идеи до готового изделия — проверенный процесс создания премиальной одежды',
              'From idea to finished product — a proven process of creating premium clothing'
            )}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="gradient-primary text-lg px-8 py-6 group"
              onClick={scrollToContact}
              data-testid="button-contact-us"
            >
              {t('Связаться с нами', 'Contact Us')}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 backdrop-blur-sm bg-background/50"
              onClick={() => document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="button-view-collections"
            >
              {t('Смотреть коллекции', 'View Collections')}
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
