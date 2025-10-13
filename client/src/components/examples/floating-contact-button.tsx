import { FloatingContactButton } from '../floating-contact-button';
import { LanguageProvider } from '../language-provider';

export default function FloatingContactButtonExample() {
  return (
    <LanguageProvider>
      <div className="h-screen bg-background">
        <FloatingContactButton />
      </div>
    </LanguageProvider>
  );
}
