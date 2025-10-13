import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CollectionCard } from './collection-card';
import { LoadingSpinner } from './loading-spinner';
import { useLanguage } from './language-provider';
import { ScrollAnimation } from './scroll-animation';
import { CollectionModal } from './collection-modal';
import type { Collection } from '@shared/schema';

export function CollectionsSection() {
  const { language, t } = useLanguage();
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);

  const { data: collections = [], isLoading, error } = useQuery<Collection[]>({
    queryKey: ['/api/collections'],
  });

  if (isLoading) {
    return (
      <section id="collections" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <LoadingSpinner size="lg" text={t('Загрузка коллекций...', 'Loading collections...')} />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="collections" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <p className="text-destructive">
            {t('Не удалось загрузить коллекции', 'Failed to load collections')}
          </p>
        </div>
      </section>
    );
  }

  if (collections.length === 0) {
    return (
      <section id="collections" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollAnimation animation="fade-up">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-heading font-bold" data-testid="heading-collections">
                {t('Наши коллекции', 'Our Collections')}
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                {t('Скоро здесь появятся новые коллекции', 'New collections coming soon')}
              </p>
            </div>
          </ScrollAnimation>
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
            {collections.map((collection, index) => (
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
