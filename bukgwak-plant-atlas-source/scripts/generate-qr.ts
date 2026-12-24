import fs from 'node:fs/promises';
import path from 'node:path';
import QRCode from 'qrcode';
import { getPlants } from '../lib/plants';
import { plantUrl } from '../lib/site';

async function main() {
  const configured = process.env.SITE_URL?.trim();
  if (!configured || !configured.startsWith('https://')) {
    throw new Error('QR 생성에는 HTTPS SITE_URL이 필요합니다. .env.local에 실제 GitHub Pages 주소를 설정하세요.');
  }
  const outputDir = path.join(process.cwd(), 'public', 'qr');
  await fs.mkdir(outputDir, { recursive: true });
  const plants = getPlants();
  for (const plant of plants) {
    const url = plantUrl(plant.slug);
    const stem = path.join(outputDir, plant.slug);
    await QRCode.toFile(`${stem}.svg`, url, { type: 'svg', errorCorrectionLevel: 'H', margin: 4, color: { dark: '#20272B', light: '#FFFFFF' } });
    await QRCode.toFile(`${stem}.png`, url, { type: 'png', errorCorrectionLevel: 'H', margin: 4, width: 2400, color: { dark: '#20272B', light: '#FFFFFF' } });
    console.log(`${plant.name}: ${url}`);
  }
  console.log(`${plants.length}종의 QR 코드를 public/qr/에 저장했습니다.`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
