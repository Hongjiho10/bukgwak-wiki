import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PlantDetail } from '@/components/PlantDetail';
import { getPlants, plantImagePath } from '@/lib/plants';
import { plantUrl, siteUrl } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPlants().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plant = getPlants().find((item) => item.slug === slug);
  if (!plant) return { title: '식물을 찾을 수 없습니다' };
  const image = new URL(plantImagePath(plant, plant.thumbnail), siteUrl()).toString();
  const description = `${plant.name} (${plant.scientificName}) — ${plant.highlights[0]}`;
  return {
    title: plant.name,
    description,
    alternates: { canonical: plantUrl(plant.slug) },
    openGraph: { title: `${plant.name} | 북곽 식물전자도감`, description, url: plantUrl(plant.slug), type: 'article', images: [{ url: image, alt: `${plant.name} 대표 이미지` }] },
  };
}

export default async function PlantPage({ params }: Props) {
  const { slug } = await params;
  const plants = getPlants();
  const index = plants.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  return <PlantDetail plant={plants[index]} previous={plants[index - 1]} next={plants[index + 1]} />;
}
