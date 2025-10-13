import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useLanguage } from './language-provider';
import { useToast } from '@/hooks/use-toast';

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
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: remove mock functionality - implement real API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: t('Запрос отправлен!', 'Request sent!'),
      description: t(
        'Мы отправим вам каталог в ближайшее время.',
        'We will send you the catalog shortly.'
      ),
    });

    setFormData({ name: '', phone: '', email: '' });
    setIsSubmitting(false);
    onClose();
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % collection.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + collection.images.length) % collection.images.length);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl md:text-3xl font-heading">
            {language === 'ru' ? collection.nameRu : collection.nameEn}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-4">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden group">
              <img
                src={collection.images[currentImageIndex]}
                alt={language === 'ru' ? collection.nameRu : collection.nameEn}
                className="w-full h-full object-cover"
              />
              
              {collection.images.length > 1 && (
                <>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={prevImage}
                    data-testid="button-prev-image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={nextImage}
                    data-testid="button-next-image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </>
              )}
            </div>

            <p className="text-muted-foreground">
              {language === 'ru' ? collection.descriptionRu : collection.descriptionEn}
            </p>
          </div>

          {/* Request Form */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-heading font-semibold mb-2">
                {t('Запросить каталог', 'Request Catalog')}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t(
                  'Оставьте свои контакты и мы отправим вам подробный каталог',
                  'Leave your contacts and we will send you a detailed catalog'
                )}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="modal-name">{t('Имя', 'Name')} *</Label>
                <Input
                  id="modal-name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  required
                  placeholder={t('Ваше имя', 'Your name')}
                  data-testid="input-modal-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="modal-phone">{t('Телефон', 'Phone')} *</Label>
                <Input
                  id="modal-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  required
                  placeholder="+7 (___) ___-__-__"
                  data-testid="input-modal-phone"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="modal-email">{t('Email', 'Email')} *</Label>
                <Input
                  id="modal-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  required
                  placeholder="example@email.com"
                  data-testid="input-modal-email"
                />
              </div>

              <Button
                type="submit"
                className="w-full gradient-primary"
                disabled={isSubmitting}
                data-testid="button-request-catalog"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent mr-2" />
                    {t('Отправка...', 'Sending...')}
                  </>
                ) : (
                  t('Запросить каталог', 'Request Catalog')
                )}
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
