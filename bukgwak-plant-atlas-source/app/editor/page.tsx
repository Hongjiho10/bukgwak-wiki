import type { Metadata } from 'next';
import { PlantEditor } from '@/components/PlantEditor';
import { getPlants } from '@/lib/plants';

export const metadata: Metadata = {
  title: '식물 자료 작성',
  description: '새 식물의 설명과 사진을 입력해 게시용 파일을 만드는 편집자 도구',
  robots: { index: false, follow: false },
};

export default function EditorPage() {
  return <PlantEditor existingSlugs={getPlants().map(({ slug }) => slug)} />;
}
