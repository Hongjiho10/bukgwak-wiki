import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { getPlants } from '../lib/plants';

async function main() {
  let written = 0;
  for (const plant of getPlants()) {
    const files = new Set([plant.thumbnail, ...plant.images.map(({ file }) => file)].filter((file): file is string => !!file));
    for (const file of files) {
      if (file.toLowerCase().endsWith('.svg') || file.toLowerCase().endsWith('.webp')) continue;
      const original = path.join(process.cwd(), 'public', 'images', 'plants', plant.slug, file);
      const targetDir = path.join(process.cwd(), 'public', 'images', 'optimized', plant.slug);
      const target = path.join(targetDir, `${file}.webp`);
      await fs.mkdir(targetDir, { recursive: true });
      const sourceTime = (await fs.stat(original)).mtimeMs;
      const targetTime = await fs.stat(target).then((stat) => stat.mtimeMs).catch(() => 0);
      if (targetTime >= sourceTime) continue;
      await sharp(original).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 80, effort: 4 }).toFile(target);
      written++;
    }
  }
  console.log(`${written}장의 사진을 WebP로 최적화했습니다.`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
