import { useState } from 'react';
import { CollectionCard } from './collection-card';
import { LoadingSpinner } from './loading-spinner';
import { useLanguage } from './language-provider';
import { ScrollAnimation } from './scroll-animation';
import { CollectionModal } from './collection-modal';
import blouse1 from '@assets/stock_images/luxury_women_blouses_def27ad1.jpg';
import blouse2 from '@assets/stock_images/luxury_women_blouses_6a05596d.jpg';
import blouse3 from '@assets/stock_images/luxury_women_blouses_ec13c484.jpg';
import blouse4 from '@assets/stock_images/luxury_women_blouses_223f55d5.jpg';

// TODO: remove mock functionality - this data will come from the database
const mockCollections = [
  {
    id: '1',
    nameRu: 'Классическая коллекция',
    nameEn: 'Classic Collection',
    descriptionRu: 'Элегантные блузки для делового стиля',
    descriptionEn: 'Elegant blouses for business style',
    images: [blouse1, blouse2, blouse3, blouse4],
  },
  {
    id: '2',
    nameRu: 'Вечерняя коллекция',
    nameEn: 'Evening Collection',
    descriptionRu: 'Изысканные блузки для особых случаев',
    descriptionEn: 'Exquisite blouses for special occasions',
    images: [blouse2, blouse4, blouse1, blouse3],
  },
  {
    id: '3',
    nameRu: 'Повседневная коллекция',
    nameEn: 'Casual Collection',
    descriptionRu: 'Удобные блузки на каждый день',
    descriptionEn: 'Comfortable blouses for everyday wear',
    images: [blouse3, blouse1, blouse4, blouse2],
  },
  {
    id: '4',
    nameRu: 'Премиум коллекция',
    nameEn: 'Premium Collection',
    descriptionRu: 'Эксклюзивные дизайнерские блузки',
    descriptionEn: 'Exclusive designer blouses',
    images: [blouse4, blouse3, blouse2, blouse1],
  },
];

export function CollectionsSection() {
  const { language, t } = useLanguage();
  const [selectedCollection, setSelectedCollection] = useState<typeof mockCollections[0] | null>(null);
  const [isLoading] = useState(false); // TODO: remove mock - set to true when fetching from API

  if (isLoading) {
    return (
      <section id="collections" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <LoadingSpinner size="lg" text={t('Загрузка коллекций...', 'Loading collections...')} />
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="collections" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Section Header */}
          <ScrollAnimation animation="fade-up">
            <div className="text-center mb-12 md:mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-heading font-bold" data-testid="heading-collections">
                {t('Наши коллекции', 'Our Collections')}
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                {t(
                  'Изысканные блузки, созданные с вниманием к деталям',
                  'Exquisite blouses created with attention to detail'
                )}
              </p>
            </div>
          </ScrollAnimation>

          {/* Collections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {mockCollections.map((collection, index) => (
              <ScrollAnimation 
                key={collection.id}
                animation="scale"
                delay={index * 100}
              >
                <CollectionCard
                  id={collection.id}
                  nameRu={collection.nameRu}
                  nameEn={collection.nameEn}
                  image={collection.images[0]}
                  language={language}
                  onClick={() => setSelectedCollection(collection)}
                />
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Modal */}
      {selectedCollection && (
        <CollectionModal
          collection={selectedCollection}
          isOpen={!!selectedCollection}
          onClose={() => setSelectedCollection(null)}
        />
      )}
    </>
  );
}
