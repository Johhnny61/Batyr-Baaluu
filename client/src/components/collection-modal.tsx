import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useLanguage } from './language-provider';

interface Collection {
  id: string;
  nameRu: string;
  nameEn: string;
  descriptionRu: string;
  descriptionEn: string;
  images: string[];
}

interface CollectionModalProps {
  collection: Collection;
  isOpen: boolean;
  onClose: () => void;
}

export function CollectionModal({ collection, isOpen, onClose }: CollectionModalProps) {
  const { language } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % collection.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + collection.images.length) % collection.images.length);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl md:text-3xl font-heading">
            {language === 'ru' ? collection.nameRu : collection.nameEn}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Main Image */}
          <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden group">
            <img
              src={collection.images[currentImageIndex]}
              alt={language === 'ru' ? collection.nameRu : collection.nameEn}
              className="w-full h-full object-cover"
            />
            
            {collection.images.length > 1 && (
              <>
                {/* Mobile Navigation - Top Right Corner */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 md:hidden">
                  <div className="rounded-md bg-black/40 backdrop-blur-sm">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={prevImage}
                      aria-label={language === 'ru' ? 'Предыдущее изображение' : 'Previous image'}
                      data-testid="button-prev-image"
                    >
                      <ChevronLeft className="h-5 w-5 text-white" aria-hidden="true" />
                    </Button>
                  </div>
                  <div className="rounded-md bg-black/40 backdrop-blur-sm">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={nextImage}
                      aria-label={language === 'ru' ? 'Следующее изображение' : 'Next image'}
                      data-testid="button-next-image"
                    >
                      <ChevronRight className="h-5 w-5 text-white" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                {/* Desktop Navigation - Sides */}
                <Button
                  variant="secondary"
                  size="icon"
                  className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity h-12 w-12"
                  onClick={prevImage}
                  aria-label={language === 'ru' ? 'Предыдущее изображение' : 'Previous image'}
                  data-testid="button-prev-image-desktop"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity h-12 w-12"
                  onClick={nextImage}
                  aria-label={language === 'ru' ? 'Следующее изображение' : 'Next image'}
                  data-testid="button-next-image-desktop"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </Button>
                
                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                  {currentImageIndex + 1} / {collection.images.length}
                </div>
              </>
            )}
          </div>

          {/* Description */}
          <div className="space-y-4">
            <p className="text-muted-foreground text-lg">
              {language === 'ru' ? collection.descriptionRu : collection.descriptionEn}
            </p>
          </div>

          {/* Thumbnail Gallery */}
          {collection.images.length > 1 && (
            <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
              {collection.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative aspect-square rounded-lg overflow-hidden transition-all hover:scale-105 ${
                    currentImageIndex === index 
                      ? 'ring-2 ring-primary ring-offset-2' 
                      : 'opacity-70 hover:opacity-100'
                  }`}
                  data-testid={`thumbnail-${index}`}
                >
                  <img
                    src={image}
                    alt={`${language === 'ru' ? collection.nameRu : collection.nameEn} - ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
