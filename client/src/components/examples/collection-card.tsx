import { CollectionCard } from '../collection-card';
import blouseImage1 from '@assets/stock_images/luxury_women_blouses_def27ad1.jpg';

export default function CollectionCardExample() {
  return (
    <div className="max-w-sm p-8">
      <CollectionCard
        id="1"
        nameRu="Классическая коллекция"
        nameEn="Classic Collection"
        image={blouseImage1}
        language="ru"
        onClick={() => console.log('Collection clicked')}
      />
    </div>
  );
}
