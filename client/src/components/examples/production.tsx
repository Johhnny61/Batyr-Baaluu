import { Production } from '../production';
import { LanguageProvider } from '../language-provider';

export default function ProductionExample() {
  return (
    <LanguageProvider>
      <Production />
    </LanguageProvider>
  );
}
