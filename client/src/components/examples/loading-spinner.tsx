import { LoadingSpinner } from '../loading-spinner';

export default function LoadingSpinnerExample() {
  return (
    <div className="space-y-8 p-8">
      <LoadingSpinner size="sm" text="Loading..." />
      <LoadingSpinner size="md" />
      <LoadingSpinner size="lg" text="Загрузка данных..." />
      <LoadingSpinner size="xl" />
    </div>
  );
}
