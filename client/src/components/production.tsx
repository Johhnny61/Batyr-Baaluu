import { useLanguage } from './language-provider';
import { ScrollAnimation } from './scroll-animation';
import productionImage from '@assets/stock_images/modern_textile_facto_c0bf5f0d.jpg';

export function Production() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <ScrollAnimation animation="fade-right">
            <div className="relative group order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-lg overflow-hidden">
                <img
                  src={productionImage}
                  alt="Batyr Production"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 gradient-primary rounded-lg -z-10 blur-2xl opacity-30" />
            </div>
          </ScrollAnimation>

          {/* Content */}
          <ScrollAnimation animation="fade-left">
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-heading font-bold" data-testid="heading-production">
                {t('О нас', 'About Us')}
              </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                {t(
                  'Швейная фабрика Batyr оснащена современным оборудованием и укомплектована опытными специалистами. Мы специализируемся на пошиве премиальных блузок с безупречным качеством исполнения.',
                  'Batyr sewing factory is equipped with modern equipment and staffed with experienced specialists. We specialize in sewing premium blouses with impeccable quality.'
                )}
              </p>
              <p>
                {t(
                  'Наше производство позволяет выполнять заказы любого объема — от небольших партий до крупных промышленных заказов. Каждое изделие проходит многоступенчатый контроль качества.',
                  'Our production allows us to fulfill orders of any volume - from small batches to large industrial orders. Each product undergoes multi-stage quality control.'
                )}
              </p>
              <p>
                {t(
                  'Мы используем только качественные материалы и современные технологии пошива, что позволяет создавать изделия, соответствующие самым высоким стандартам.',
                  'We use only quality materials and modern sewing technologies, which allows us to create products that meet the highest standards.'
                )}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-heading font-bold gradient-text-primary">15+</div>
                <div className="text-sm text-muted-foreground mt-2">
                  {t('лет опыта', 'years experience')}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-heading font-bold gradient-text-primary">500+</div>
                <div className="text-sm text-muted-foreground mt-2">
                  {t('проектов', 'projects')}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-heading font-bold gradient-text-primary">50+</div>
                <div className="text-sm text-muted-foreground mt-2">
                  {t('сотрудников', 'employees')}
                </div>
              </div>
            </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
