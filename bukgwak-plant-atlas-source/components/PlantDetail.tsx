import Image from 'next/image';
import Link from 'next/link';
import { SectionCard } from './SectionCard';
import { plantImagePath } from '@/lib/plants';
import { sectionDefinitions, sectionKeys, type Plant } from '@/lib/schema';

export function PlantDetail({ plant, previous, next }: { plant: Plant; previous?: Plant; next?: Plant }) {
  const facts = [
    ['목', plant.classification.order],
    ['과', plant.classification.family],
    ['속', plant.classification.genus],
    ['종', plant.classification.species],
  ];
  return (
    <>
      <nav aria-label="경로" className="mb-6 text-sm text-muted"><Link href="/" className="font-semibold text-burgundy underline underline-offset-4">식물 목록</Link><span aria-hidden="true" className="mx-2">/</span>{plant.name}</nav>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-8">
        <div className="space-y-6">
          <article className="card overflow-hidden">
            <div className="relative aspect-[4/3] bg-sky">
              <Image src={plantImagePath(plant, plant.thumbnail)} alt={plant.thumbnail ? `${plant.name} 대표 사진` : `${plant.name} 사진 준비 중`} fill priority sizes="(max-width: 1023px) 100vw, 45vw" className="object-cover" />
            </div>
            {plant.thumbnailCaption && <p className="border-b border-slate-200 px-6 py-3 text-sm leading-6 text-muted sm:px-8">{plant.thumbnailCaption}</p>}
            <div className="p-6 sm:p-8">
              <p className="mb-2 text-sm font-bold text-burgundy">교내 식물 기록</p>
              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{plant.name}</h1>
              <p className="scientific mt-2 text-lg text-muted">{plant.romanized ? `${plant.romanized} / ` : ''}{plant.scientificName}</p>
              {plant.englishName && <p className="mt-2 text-sm text-muted">{plant.englishName}</p>}
              <div className="mt-6 border-t-2 border-burgundy/70 pt-5">
                <h2 className="mb-3 inline-block rounded-lg bg-burgundy px-4 py-2 text-base font-bold text-white">분류</h2>
                <dl className="space-y-3">
                  {facts.map(([label, value]) => <div key={label} className="grid grid-cols-[3rem_1fr] gap-2 text-base"><dt className="font-bold text-burgundy">{label}</dt><dd>{value}</dd></div>)}
                </dl>
              </div>
              <div className="mt-6 border-t border-slate-200 pt-5">
                <h2 className="mb-3 text-lg font-bold text-burgundy">눈여겨볼 특징</h2>
                <ul className="list-disc space-y-2 pl-5 leading-7 marker:text-burgundy">{plant.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm leading-6 sm:text-base">
                <div><dt className="font-bold text-burgundy">교내 위치</dt><dd>{plant.campusLocation}</dd></div>
                <div><dt className="font-bold text-burgundy">서식·분포</dt><dd>{plant.habitat}</dd></div>
                {plant.otherNames.length > 0 && <div><dt className="font-bold text-burgundy">다른 이름</dt><dd>{plant.otherNames.map(({ lang, value }) => `${lang}: ${value}`).join(' · ')}</dd></div>}
              </dl>
            </div>
          </article>
          {plant.images.length > 0 && <section className="card p-6 sm:p-8" aria-labelledby="gallery-title">
            <h2 id="gallery-title" className="mb-4 text-xl font-bold text-burgundy">사진 갤러리</h2>
            <div className="grid gap-4 sm:grid-cols-2">{plant.images.map(({ file, caption }) => <figure key={file}><div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sky"><Image src={plantImagePath(plant, file)} alt={`${plant.name}: ${caption}`} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 23vw" loading="lazy" className="object-cover" /></div><figcaption className="mt-2 text-sm leading-6 text-muted">{caption}</figcaption></figure>)}</div>
          </section>}
        </div>
        <section aria-label={`${plant.name} 상세 정보`}>
          <div className="mb-4 border-l-4 border-burgundy pl-4"><p className="text-sm font-semibold text-burgundy">더 자세히 읽기</p><h2 className="text-2xl font-bold">{plant.name} 이야기</h2></div>
          <div className="space-y-4">
            {sectionKeys.filter((key) => plant.sections[key]?.body.trim()).map((key) => <SectionCard key={key} plantName={plant.name} title={plant.sections[key]?.title || sectionDefinitions[key]} body={plant.sections[key]!.body} sources={plant.sections[key]!.sources} />)}
          </div>
        </section>
      </div>
      <nav aria-label="식물 이동" className="mt-10 grid gap-3 border-t border-burgundy/30 pt-6 sm:grid-cols-3">
        {previous ? <Link href={`/plants/${previous.slug}`} className="flex min-h-12 items-center rounded-xl border border-burgundy/40 bg-white px-4 font-semibold text-burgundy hover:bg-sky">‹ 이전 식물: {previous.name}</Link> : <span />}
        <Link href="/" className="flex min-h-12 items-center justify-center rounded-xl bg-burgundy px-4 font-semibold text-white hover:bg-burgundy-dark">목록으로 돌아가기</Link>
        {next ? <Link href={`/plants/${next.slug}`} className="flex min-h-12 items-center justify-end rounded-xl border border-burgundy/40 bg-white px-4 font-semibold text-burgundy hover:bg-sky">다음 식물: {next.name} ›</Link> : <span />}
      </nav>
    </>
  );
}
