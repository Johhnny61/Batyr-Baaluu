import { Hero } from '../hero';
import { LanguageProvider } from '../language-provider';

export default function HeroExample() {
  return (
    <LanguageProvider>
      <Hero />
    </LanguageProvider>
  );
}
