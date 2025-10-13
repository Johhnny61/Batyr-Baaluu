import { CollectionsSection } from '../collections-section';
import { LanguageProvider } from '../language-provider';
import { Toaster } from '@/components/ui/toaster';

export default function CollectionsSectionExample() {
  return (
    <LanguageProvider>
      <CollectionsSection />
      <Toaster />
    </LanguageProvider>
  );
}
