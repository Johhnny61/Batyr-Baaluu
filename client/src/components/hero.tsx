import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from './language-provider';
import { useQuery } from '@tanstack/react-query';
import type { HeroSection } from '@shared/schema';

export function Hero() {
  const { t, language } = useLanguage();

  const { data: heroData, isLoading } = useQuery<HeroSection>({
    queryKey: ['/api/content/hero'],
  });

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isLoading || !heroData) {
    return (
      <section className="relative min-h-screen flex items-center justify-center bg-muted animate-pulse">
        <div className="text-center space-y-4">
          <div className="h-16 w-96 bg-muted-foreground/20 rounded mx-auto" />
          <div className="h-8 w-64 bg-muted-foreground/20 rounded mx-auto" />
        </div>
      </section>
    );
  }

  const getBackgroundStyles = () => {
    if (heroData.backgroundType === 'color') {
      return { backgroundColor: heroData.backgroundColor || '#000000' };
    }
    return {};
  };

  const getOverlayStyles = () => {
    const opacity = parseInt(heroData.overlayOpacity || '0') / 100;
    const blur = parseInt(heroData.overlayBlur || '0');
    return {
      backgroundColor: `${heroData.overlayColor || '#000000'}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`,
      backdropFilter: blur > 0 ? `blur(${blur}px)` : undefined,
    };
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0" style={getBackgroundStyles()}>
        {heroData.backgroundType === 'image' && heroData.backgroundImage && (
          <img
            src={heroData.backgroundImage}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        )}
        {(heroData.backgroundType === 'image' || heroData.backgroundType === 'color') && (
          <div className="absolute inset-0" style={getOverlayStyles()} />
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-6 md:space-y-8 animate-in fade-in-up duration-700">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground">
            {language === 'ru' ? heroData.titleRu : heroData.titleEn}
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto">
            {language === 'ru' ? heroData.subtitleRu : heroData.subtitleEn}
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
