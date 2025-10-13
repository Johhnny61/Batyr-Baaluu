import { Award, Clock, Users, Shield, Star, TrendingUp, Heart, Zap } from 'lucide-react';
import { useLanguage } from './language-provider';
import { ScrollAnimation } from './scroll-animation';
import { useQuery } from '@tanstack/react-query';
import type { SiteContent, SiteSettings } from '@shared/schema';
import { getContent, getTextStyle, getSectionStyle, getSectionOverlay, hasCustomBackground } from '@/lib/contentHelpers';

// Icon mapping
const iconMap: Record<string, any> = {
  award: Award,
  clock: Clock,
  users: Users,
  shield: Shield,
  star: Star,
  trending: TrendingUp,
  heart: Heart,
  zap: Zap,
};

export function WhyUs() {
  const { t, language } = useLanguage();

  const { data: siteContent = [], isLoading } = useQuery<SiteContent[]>({
    queryKey: ['/api/site-content'],
  });

  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ['/api/content/settings'],
  });

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 lg:py-32 animate-pulse">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="h-12 bg-muted rounded w-1/2 mx-auto mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-48 bg-muted rounded" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const title = getContent(siteContent, 'whyus.title', language);
  const subtitle = getContent(siteContent, 'whyus.subtitle', language);

  // Get benefit items from CMS
  const benefits = [];
  for (let i = 1; i <= 4; i++) {
    const benefitTitle = getContent(siteContent, `whyus.benefit${i}.title`, language);
    const benefitDesc = getContent(siteContent, `whyus.benefit${i}.description`, language);
    const benefitIcon = getContent(siteContent, `whyus.benefit${i}.icon`, language);
    
    if (benefitTitle || benefitDesc) {
      benefits.push({
        icon: iconMap[benefitIcon || 'award'] || Award,
        title: benefitTitle,
        description: benefitDesc,
        iconKey: `whyus.benefit${i}.icon`,
        titleKey: `whyus.benefit${i}.title`,
        descKey: `whyus.benefit${i}.description`,
      });
    }
  }

  // Fallback to default benefits if none in CMS
  if (benefits.length === 0) {
    benefits.push(
      {
        icon: Award,
        title: t('Высокое качество', 'High Quality'),
        description: t('Строгий контроль на каждом этапе производства', 'Strict control at every stage of production'),
        iconKey: '',
        titleKey: '',
        descKey: '',
      },
      {
        icon: Clock,
        title: t('Быстрые сроки', 'Fast Delivery'),
        description: t('Оптимизированный процесс от заказа до доставки', 'Optimized process from order to delivery'),
        iconKey: '',
        titleKey: '',
        descKey: '',
      },
      {
        icon: Users,
        title: t('Опытная команда', 'Experienced Team'),
        description: t('Профессионалы с многолетним опытом', 'Professionals with years of experience'),
        iconKey: '',
        titleKey: '',
        descKey: '',
      },
      {
        icon: Shield,
        title: t('Гарантия качества', 'Quality Guarantee'),
        description: t('Мы гарантируем качество каждого изделия', 'We guarantee the quality of every product'),
        iconKey: '',
        titleKey: '',
        descKey: '',
      }
    );
  }

  return (
    <section 
      id="why-us" 
      className={`relative py-16 md:py-24 lg:py-32 ${
        !hasCustomBackground(siteContent, 'whyus.title') 
          ? '' 
          : ''
      }`}
      style={getSectionStyle(siteContent, 'whyus.title')}
    >
      {/* Overlay */}
      {getSectionOverlay(siteContent, 'whyus.title')}

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollAnimation animation="fade-up">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 
              className="text-4xl md:text-5xl font-heading font-bold" 
              data-testid="heading-why-us"
              style={getTextStyle(siteContent, 'whyus.title')}
            >
              {title || t('Почему выбирают нас?', 'Why Choose Us?')}
            </h2>
            <p 
              className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
              style={getTextStyle(siteContent, 'whyus.subtitle')}
            >
              {subtitle || t(
                `${settings?.companyName || 'Batyr'} — это сочетание опыта, качества и индивидуального подхода к каждому клиенту`,
                `${settings?.companyName || 'Batyr'} is a combination of experience, quality and individual approach to each client`
              )}
            </p>
          </div>
        </ScrollAnimation>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <ScrollAnimation 
                key={index} 
                animation="scale" 
                delay={index * 100}
              >
                <div
                  className="text-center group"
                  data-testid={`benefit-${index}`}
                >
                  {/* Icon Container */}
                  <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full gradient-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-8 w-8 md:h-10 md:w-10 text-primary-foreground" />
                  </div>

                  {/* Content */}
                  <h3 
                    className="font-heading font-semibold text-xl md:text-2xl mb-3"
                    style={benefit.titleKey ? getTextStyle(siteContent, benefit.titleKey) : {}}
                  >
                    {benefit.title}
                  </h3>
                  <p 
                    className="text-muted-foreground leading-relaxed"
                    style={benefit.descKey ? getTextStyle(siteContent, benefit.descKey) : {}}
                  >
                    {benefit.description}
                  </p>
                </div>
              </ScrollAnimation>
            );
          })}
        </div>
      </div>
    </section>
  );
}
