import { useState } from 'react';
import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface CollectionCardProps {
  id: string;
  nameRu: string;
  nameEn: string;
  image: string;
  language: 'ru' | 'en';
  onClick: () => void;
}

export function CollectionCard({ nameRu, nameEn, image, language, onClick }: CollectionCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Card
      className="group overflow-hidden cursor-pointer hover-elevate transition-all duration-300 hover:shadow-xl"
      onClick={onClick}
      data-testid={`card-collection-${nameEn.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        )}
        <img
          src={image}
          alt={language === 'ru' ? nameRu : nameEn}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button variant="secondary" size="sm" className="gap-2">
            <Eye className="h-4 w-4" />
            {language === 'ru' ? 'Подробнее' : 'View Details'}
          </Button>
        </div>
      </div>

      <div className="p-4 md:p-6 text-center">
        <h3 className="font-heading font-semibold text-lg md:text-xl" data-testid={`text-collection-name`}>
          {language === 'ru' ? nameRu : nameEn}
        </h3>
      </div>
    </Card>
  );
}
