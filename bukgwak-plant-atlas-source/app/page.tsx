import { PlantSearch } from '@/components/PlantSearch';
import { getPlants, plantImagePath } from '@/lib/plants';

export default function HomePage() {
  const plants = getPlants();
  const cards = plants.map((plant) => ({
    slug: plant.slug,
    name: plant.name,
    scientificName: plant.scientificName,
    family: plant.classification.family,
    thumbnail: plantImagePath(plant, plant.thumbnail),
    hasPhoto: !!plant.thumbnail,
  }));
  return (
    <>
      <section className="mb-8 border-l-4 border-burgundy pl-5 sm:mb-10">
        <p className="mb-2 text-sm font-bold tracking-wide text-burgundy">경기북과학고등학교 교내 식물 도감</p>
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl">북곽 식물전자도감</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">학교 안의 식물을 가까이에서 만나 보세요. 이름이나 학명으로 찾고, 팻말의 QR 코드로 각 식물의 이야기를 읽을 수 있습니다.</p>
      </section>
      <PlantSearch plants={cards} />
    </>
  );
}
