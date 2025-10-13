import { Header } from '../header';
import { LanguageProvider } from '../language-provider';

export default function HeaderExample() {
  return (
    <LanguageProvider>
      <Header />
    </LanguageProvider>
  );
}
