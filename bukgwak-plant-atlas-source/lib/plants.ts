import fs from 'node:fs';
import path from 'node:path';
import { plantSchema, type Plant } from './schema';
import { publicPath } from './site';

const contentDir = path.join(process.cwd(), 'content', 'plants');
const imageDir = path.join(process.cwd(), 'public', 'images', 'plants');

export function getPlants(): Plant[] {
  const files = fs.readdirSync(contentDir).filter((file) => file.endsWith('.json')).sort();
  const plants = files.map((file) => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(fs.readFileSync(path.join(contentDir, file), 'utf8'));
    } catch (error) {
      throw new Error(`${file}: JSON을 읽을 수 없습니다. ${String(error)}`);
    }
    const result = plantSchema.safeParse(parsed);
    if (!result.success) {
      throw new Error(`${file}: 데이터 검증 실패\n${result.error.issues.map((issue) => `- ${issue.path.join('.')}: ${issue.message}`).join('\n')}`);
    }
    const plant = result.data;
    if (file !== `${plant.slug}.json`) throw new Error(`${file}: slug와 파일명이 일치해야 합니다 (${plant.slug}.json)`);
    const referencedFiles = [plant.thumbnail, ...plant.images.map(({ file }) => file)].filter((item): item is string => !!item);
    for (const image of referencedFiles) {
      if (!fs.existsSync(path.join(imageDir, plant.slug, image))) throw new Error(`${file}: 사진이 없습니다: public/images/plants/${plant.slug}/${image}`);
    }
    return plant;
  });
  return plants.sort((a, b) => a.name.localeCompare(b.name, 'ko'));
}

export function plantImagePath(plant: Plant, file?: string): string {
  if (!file) return publicPath('/images/placeholder.svg');
  const optimized = path.join(process.cwd(), 'public', 'images', 'optimized', plant.slug, `${file}.webp`);
  return fs.existsSync(optimized)
    ? publicPath(`/images/optimized/${plant.slug}/${file}.webp`)
    : publicPath(`/images/plants/${plant.slug}/${file}`);
}
