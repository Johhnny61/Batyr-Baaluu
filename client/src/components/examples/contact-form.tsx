import { ContactForm } from '../contact-form';
import { LanguageProvider } from '../language-provider';
import { Toaster } from '@/components/ui/toaster';

export default function ContactFormExample() {
  return (
    <LanguageProvider>
      <ContactForm />
      <Toaster />
    </LanguageProvider>
  );
}
