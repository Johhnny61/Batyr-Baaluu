import { Award, Clock, Users, Shield } from 'lucide-react';
import { useLanguage } from './language-provider';

export function WhyUs() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Award,
      titleRu: 'Высокое качество',
      titleEn: 'High Quality',
      descRu: 'Строгий контроль на каждом этапе производства',
      descEn: 'Strict control at every stage of production',
    },
    {
      icon: Clock,
      titleRu: 'Быстрые сроки',
      titleEn: 'Fast Delivery',
      descRu: 'Оптимизированный процесс от заказа до доставки',
      descEn: 'Optimized process from order to delivery',
    },
    {
      icon: Users,
      titleRu: 'Опытная команда',
      titleEn: 'Experienced Team',
      descRu: 'Профессионалы с многолетним опытом',
      descEn: 'Professionals with years of experience',
    },
    {
      icon: Shield,
      titleRu: 'Гарантия качества',
      titleEn: 'Quality Guarantee',
      descRu: 'Мы гарантируем качество каждого изделия',
      descEn: 'We guarantee the quality of every product',
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-heading font-bold" data-testid="heading-why-us">
            {t('Почему выбирают нас?', 'Why Choose Us?')}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t(
              'Batyr — это сочетание опыта, качества и индивидуального подхода к каждому клиенту',
              'Batyr is a combination of experience, quality and individual approach to each client'
            )}
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="text-center group"
                data-testid={`benefit-${index}`}
                style={{ 
                  animation: `scale-in 0.5s ease-out ${index * 0.1}s both` 
                }}
              >
                {/* Icon Container */}
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full gradient-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 md:h-10 md:w-10 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-xl md:text-2xl mb-3">
                  {t(benefit.titleRu, benefit.titleEn)}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t(benefit.descRu, benefit.descEn)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}
