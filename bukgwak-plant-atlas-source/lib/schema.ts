import { z } from 'zod';

export const sectionDefinitions = {
  history: '내력',
  theory: '학설',
  components: '성분',
  morphology: '형태 및 생리',
  landrace: '주요 토종',
  scientificUse: '과학적으로 이용되는 부분',
  folklore: '내려온 설화 · 속담',
} as const;

export const sectionKeys = Object.keys(sectionDefinitions) as (keyof typeof sectionDefinitions)[];

const fileName = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:jpe?g|png|webp|avif|svg)$/i, '이미지 파일명만 입력하세요');
const nonempty = z.string().trim().min(1);

const section = z.object({
  title: z.string().trim().optional(),
  body: z.string().default(''),
  sources: z.array(nonempty).default([]),
}).strict();

export const plantSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, '영문 소문자·숫자·하이픈만 사용하세요'),
  name: nonempty,
  romanized: z.string().trim().optional(),
  scientificName: nonempty,
  englishName: z.string().trim().optional(),
  classification: z.object({
    order: nonempty,
    family: nonempty,
    genus: nonempty,
    species: nonempty,
  }).strict(),
  otherNames: z.array(z.object({ lang: nonempty, value: nonempty }).strict()).default([]),
  habitat: nonempty,
  campusLocation: nonempty,
  thumbnail: fileName.optional(),
  thumbnailCaption: nonempty.optional(),
  images: z.array(z.object({ file: fileName, caption: nonempty }).strict()).default([]),
  highlights: z.array(nonempty).min(1).max(3),
  sections: z.object(Object.fromEntries(sectionKeys.map((key) => [key, section.optional()])) as Record<keyof typeof sectionDefinitions, z.ZodOptional<typeof section>>).strict().default({}),
}).strict();

export type Plant = z.infer<typeof plantSchema>;
export type SectionKey = keyof typeof sectionDefinitions;
