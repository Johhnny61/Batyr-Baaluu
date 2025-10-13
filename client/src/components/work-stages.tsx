import { Camera, Ruler, Scissors, Package, ShoppingBag, Factory, CheckCircle, Truck } from 'lucide-react';
import { useLanguage } from './language-provider';
import { ScrollAnimation } from './scroll-animation';

export function WorkStages() {
  const { t } = useLanguage();

  const stages = [
    {
      number: '01',
      icon: Camera,
      titleRu: 'Ваша модель',
      titleEn: 'Your Model',
      descRu: 'Вы отправляете фотографии желаемой модели',
      descEn: 'You send photos of the desired model',
    },
    {
      number: '02',
      icon: Ruler,
      titleRu: 'Разработка лекала',
      titleEn: 'Pattern Development',
      descRu: 'Конструкторы разрабатывают лекало вашей модели',
      descEn: 'Designers develop the pattern for your model',
    },
    {
      number: '03',
      icon: Scissors,
      titleRu: 'Пошив образца',
      titleEn: 'Sample Sewing',
      descRu: 'Наш технолог шьет пробный образец',
      descEn: 'Our technologist sews a trial sample',
    },
    {
      number: '04',
      icon: Package,
      titleRu: 'Отправка образца',
      titleEn: 'Sample Delivery',
      descRu: 'Мы отправляем Вам образец для утверждения',
      descEn: 'We send you a sample for approval',
    },
    {
      number: '05',
      icon: ShoppingBag,
      titleRu: 'Закупка ткани',
      titleEn: 'Fabric Purchase',
      descRu: 'Закупаем ткани, фурнитуры с Вашим онлайн-участием',
      descEn: 'We purchase fabrics and accessories with your online participation',
    },
    {
      number: '06',
      icon: Factory,
      titleRu: 'Пошив партии',
      titleEn: 'Batch Production',
      descRu: 'Запуск производства под контролем наших технологов',
      descEn: 'Production launch under the control of our technologists',
    },
    {
      number: '07',
      icon: CheckCircle,
      titleRu: 'Контроль качества',
      titleEn: 'Quality Control',
      descRu: 'Отдел ОТК проверяет на брак и готовит к отправке товар',
      descEn: 'QC department checks for defects and prepares goods for shipment',
    },
    {
      number: '08',
      icon: Truck,
      titleRu: 'Отправка партии',
      titleEn: 'Batch Shipment',
      descRu: 'Партия продукции отправляется клиенту',
      descEn: 'The batch of products is sent to the client',
    },
  ];

  return (
    <section id="stages" className="py-16 md:py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollAnimation animation="fade-up">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-heading font-bold" data-testid="heading-work-stages">
              {t('Этапы работы', 'Work Stages')}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              {t(
                'От идеи до готового изделия — проверенный процесс',
                'From idea to finished product — a proven process'
              )}
            </p>
          </div>
        </ScrollAnimation>

        {/* Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <ScrollAnimation 
                key={stage.number}
                animation="fade-up"
                delay={index * 100}
              >
                <div
                  className="relative group"
                  data-testid={`stage-${stage.number}`}
                >
                {/* Card */}
                <div className="h-full min-h-[320px] md:min-h-[340px] flex flex-col p-6 md:p-8 rounded-lg bg-background border border-border hover-elevate transition-all duration-300">
                  {/* Number Badge */}
                  <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full gradient-primary mb-4 md:mb-6">
                    <span className="text-xl md:text-2xl font-heading font-bold text-primary-foreground">
                      {stage.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="mb-4">
                    <Icon className="h-8 w-8 md:h-10 md:w-10 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-lg md:text-xl mb-2">
                      {t(stage.titleRu, stage.titleEn)}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {t(stage.descRu, stage.descEn)}
                    </p>
                  </div>
                </div>

                {/* Connector Line (hidden on mobile) */}
                {index < stages.length - 1 && (
                  <div className="hidden lg:block absolute top-16 -right-4 w-8 h-0.5 border-t-2 border-dashed border-border" />
                )}
                </div>
              </ScrollAnimation>
            );
          })}
        </div>
      </div>
    </section>
  );
}
