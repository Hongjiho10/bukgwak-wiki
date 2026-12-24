'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';

type CardPlant = { slug: string; name: string; scientificName: string; family: string; thumbnail: string; hasPhoto: boolean };

export function PlantSearch({ plants }: { plants: CardPlant[] }) {
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState('');
  const families = useMemo(() => [...new Set(plants.map((plant) => plant.family))].sort((a, b) => a.localeCompare(b, 'ko')), [plants]);
  const filtered = plants.filter((plant) => {
    const q = query.trim().toLocaleLowerCase();
    return (!q || `${plant.name} ${plant.scientificName}`.toLocaleLowerCase().includes(q)) && (!family || plant.family === family);
  });
  return (
    <section aria-label="식물 목록">
      <div className="card mb-6 p-5 sm:p-6">
        <label htmlFor="plant-search" className="mb-2 block font-bold text-ink">식물 검색</label>
        <input id="plant-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="식물 이름 또는 학명 입력" className="min-h-12 w-full rounded-xl border border-slate-400 bg-white px-4 text-base text-ink placeholder:text-muted sm:max-w-xl" />
        <div className="mt-5" aria-label="과별 필터">
          <p className="mb-2 text-sm font-semibold text-muted">과별로 보기</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!family} onClick={() => setFamily('')} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold ${!family ? 'border-burgundy bg-burgundy text-white' : 'border-slate-400 bg-white text-ink hover:bg-sky'}`}>전체</button>
            {families.map((item) => <button key={item} type="button" aria-pressed={family === item} onClick={() => setFamily(item)} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold ${family === item ? 'border-burgundy bg-burgundy text-white' : 'border-slate-400 bg-white text-ink hover:bg-sky'}`}>{item}</button>)}
          </div>
        </div>
      </div>
      <p role="status" aria-live="polite" className="mb-4 text-sm font-semibold text-muted">{filtered.length}종의 식물</p>
      {filtered.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((plant, index) => (
            <article key={plant.slug} className="card overflow-hidden transition-colors hover:border-burgundy">
              <Link href={`/plants/${plant.slug}`} className="block min-h-11">
                <div className="relative aspect-[4/3] bg-sky">
                  <Image src={plant.thumbnail} alt={plant.hasPhoto ? `${plant.name} 대표 사진` : `${plant.name} 사진 준비 중`} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw" className="object-cover" loading={index === 0 ? 'eager' : 'lazy'} />
                </div>
                <div className="p-5">
                  <h2 className="mb-1 text-xl font-bold text-ink">{plant.name}</h2>
                  <p className="scientific text-base text-muted">{plant.scientificName}</p>
                  <span className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-burgundy">자세히 보기 <span aria-hidden="true" className="ml-1">›</span></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : <div className="card p-8 text-center text-muted">검색 결과가 없습니다. 다른 이름이나 과를 선택해 주세요.</div>}
    </section>
  );
}
