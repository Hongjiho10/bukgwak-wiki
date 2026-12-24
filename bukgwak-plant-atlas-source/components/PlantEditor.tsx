'use client';

import { useState, type FormEvent } from 'react';
import { plantSchema, sectionDefinitions, sectionKeys } from '@/lib/schema';

const inputClass = 'mt-2 min-h-12 w-full rounded-xl border border-slate-400 bg-white px-4 py-2 text-base text-ink placeholder:text-muted';
const textareaClass = `${inputClass} min-h-28 leading-7`;
const allowedExtensions = new Set(['jpg', 'jpeg', 'png', 'webp', 'avif']);

function extension(file: File): string | null {
  const match = file.name.toLowerCase().match(/\.([a-z0-9]+)$/);
  return match && allowedExtensions.has(match[1]) ? match[1] : null;
}

export function PlantEditor({ existingSlugs }: { existingSlugs: string[] }) {
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [gallery, setGallery] = useState<File[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const values = new FormData(event.currentTarget);
    const value = (key: string) => String(values.get(key) ?? '').trim();
    const nextErrors: string[] = [];
    const slug = value('slug');
    if (existingSlugs.includes(slug)) nextErrors.push('이미 등록된 slug입니다. 다른 식물 주소를 입력해 주세요.');
    const files = [thumbnail, ...gallery].filter((file): file is File => file !== null);
    for (const file of files) {
      if (!extension(file) || (file.type && !file.type.startsWith('image/'))) nextErrors.push(`${file.name}: JPG, PNG, WebP, AVIF 이미지만 사용할 수 있습니다.`);
    }

    const otherNames = value('otherNames').split('\n').map((line) => line.trim()).filter(Boolean).flatMap((line) => {
      const separator = line.indexOf(':');
      if (separator < 1 || separator === line.length - 1) {
        nextErrors.push(`다른 이름 "${line}"은 "언어: 이름" 형식으로 적어 주세요.`);
        return [];
      }
      return [{ lang: line.slice(0, separator).trim(), value: line.slice(separator + 1).trim() }];
    });

    const sections: Record<string, { title?: string; body: string; sources: string[] }> = {};
    for (const key of sectionKeys) {
      const body = value(`${key}-body`);
      if (!body) continue;
      const title = value(`${key}-title`);
      sections[key] = {
        ...(title ? { title } : {}),
        body,
        sources: value(`${key}-sources`).split('\n').map((source) => source.trim()).filter(Boolean),
      };
    }

    const images = gallery.map((file, index) => ({
      file: `photo-${index + 1}.${extension(file) ?? ''}`,
      caption: value(`caption-${index}`),
    }));
    const thumbnailName = thumbnail ? `cover.${extension(thumbnail) ?? ''}` : undefined;
    const candidate = {
      slug,
      name: value('name'),
      ...(value('romanized') ? { romanized: value('romanized') } : {}),
      scientificName: value('scientificName'),
      ...(value('englishName') ? { englishName: value('englishName') } : {}),
      classification: {
        order: value('order'),
        family: value('family'),
        genus: value('genus'),
        species: value('species'),
      },
      otherNames,
      habitat: value('habitat'),
      campusLocation: value('campusLocation'),
      ...(thumbnailName ? { thumbnail: thumbnailName } : {}),
      images,
      highlights: [value('highlight-0'), value('highlight-1'), value('highlight-2')].filter(Boolean),
      sections,
    };
    const parsed = plantSchema.safeParse(candidate);
    if (!parsed.success) {
      nextErrors.push(...parsed.error.issues.map((issue) => `${issue.path.join('.') || '입력값'}: ${issue.message}`));
    }
    if (nextErrors.length || !parsed.success) {
      setErrors(nextErrors);
      setMessage('입력 내용을 확인해 주세요.');
      return;
    }

    setErrors([]);
    setBusy(true);
    setMessage('게시용 파일을 만드는 중입니다…');
    try {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      zip.file(`content/plants/${slug}.json`, `${JSON.stringify(parsed.data, null, 2)}\n`);
      const imageDir = `public/images/plants/${slug}`;
      if (thumbnail && thumbnailName) zip.file(`${imageDir}/${thumbnailName}`, thumbnail);
      for (let index = 0; index < gallery.length; index++) {
        zip.file(`${imageDir}/${images[index].file}`, gallery[index]);
      }
      zip.file('PUBLISHING.txt', `북곽 식물전자도감 — ${parsed.data.name}\n\n1. 이 ZIP 파일의 압축을 풉니다.\n2. 폴더 구조를 유지한 채 프로젝트 폴더에 내용물을 복사합니다.\n3. npm run build로 확인합니다.\n4. GitHub 저장소의 게시 권한을 받은 편집자가 변경 사항을 올립니다.\n5. GitHub Actions 배포가 끝나면 식물 페이지와 QR 주소를 확인합니다.\n\n식물 주소: /plants/${slug}\n`);
      const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `${slug}-plant-package.zip`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setMessage('게시용 ZIP 파일을 내려받았습니다. 게시 권한이 있는 편집자에게 전달해 주세요.');
    } catch (error) {
      setMessage(`파일을 만들지 못했습니다: ${error instanceof Error ? error.message : '알 수 없는 오류'}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8 border-l-4 border-burgundy pl-5">
        <p className="text-sm font-bold text-burgundy">편집자용 자료 작성 도구</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">새 식물 자료 작성</h1>
        <p className="mt-4 max-w-3xl leading-7 text-muted">내용과 사진을 입력하면 사이트에 필요한 JSON과 사진 폴더를 ZIP으로 내려받습니다. 이 화면은 누구나 열 수 있는 파일 작성 도구입니다. 실제 사이트 게시는 GitHub 저장소에서 권한을 받은 편집자만 할 수 있습니다.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <section className="card p-5 sm:p-8" aria-labelledby="identity-title">
          <h2 id="identity-title" className="mb-5 text-xl font-bold text-burgundy">기본 정보</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block font-semibold">식물 이름 <span aria-hidden="true">*</span><input className={inputClass} name="name" required placeholder="예: 뜰보리수" /></label>
            <label className="block font-semibold">주소용 slug <span aria-hidden="true">*</span><input className={inputClass} name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="예: ddeul-bori-su" aria-describedby="slug-help" /><span id="slug-help" className="mt-1 block text-sm font-normal text-muted">영문 소문자·숫자·하이픈만 사용하며 기존 식물과 달라야 합니다.</span></label>
            <label className="block font-semibold">학명 <span aria-hidden="true">*</span><input className={inputClass} name="scientificName" required placeholder="예: Elaeagnus multiflora Thunb." /></label>
            <label className="block font-semibold">로마자 표기<input className={inputClass} name="romanized" placeholder="예: ddeul-bori-su" /></label>
            <label className="block font-semibold">영문명<input className={inputClass} name="englishName" placeholder="예: Cherry silverberry" /></label>
          </div>
        </section>

        <section className="card p-5 sm:p-8" aria-labelledby="taxonomy-title">
          <h2 id="taxonomy-title" className="mb-5 text-xl font-bold text-burgundy">분류와 위치</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {([['order', '목'], ['family', '과'], ['genus', '속'], ['species', '종']] as const).map(([name, label]) => <label key={name} className="block font-semibold">{label} <span aria-hidden="true">*</span><input className={inputClass} name={name} required /></label>)}
            <label className="block font-semibold sm:col-span-2">교내 위치 <span aria-hidden="true">*</span><input className={inputClass} name="campusLocation" required placeholder="예: 본관 앞 화단" /></label>
            <label className="block font-semibold sm:col-span-2">서식지·분포 <span aria-hidden="true">*</span><textarea className={textareaClass} name="habitat" required placeholder="교내 위치 외의 자생지·분포 정보를 적어 주세요." /></label>
            <label className="block font-semibold sm:col-span-2">다른 이름<textarea className={textareaClass} name="otherNames" placeholder={'한 줄에 하나씩: 언어: 이름\n예: 일본어: ナツグミ'} /><span className="mt-1 block text-sm font-normal text-muted">한 줄에 “언어: 이름” 형식으로 입력합니다.</span></label>
          </div>
        </section>

        <section className="card p-5 sm:p-8" aria-labelledby="photo-title">
          <h2 id="photo-title" className="mb-2 text-xl font-bold text-burgundy">사진</h2>
          <p className="mb-5 text-sm leading-6 text-muted">사진이 없으면 공통 이미지가 표시됩니다. 사용 권한을 확인한 사진을 선택하세요. 파일명은 ZIP 안에서 자동으로 정리됩니다.</p>
          <div className="space-y-5">
            <label className="block font-semibold">대표 사진<input type="file" accept=".jpg,.jpeg,.png,.webp,.avif" onChange={(event) => setThumbnail(event.target.files?.[0] ?? null)} className={`${inputClass} file:mr-4 file:rounded-lg file:border-0 file:bg-sky file:px-4 file:py-2 file:font-semibold file:text-burgundy`} /></label>
            <label className="block font-semibold">추가 사진<input type="file" multiple accept=".jpg,.jpeg,.png,.webp,.avif" onChange={(event) => setGallery(Array.from(event.target.files ?? []))} className={`${inputClass} file:mr-4 file:rounded-lg file:border-0 file:bg-sky file:px-4 file:py-2 file:font-semibold file:text-burgundy`} /></label>
            {gallery.map((file, index) => <label key={`${file.name}-${index}`} className="block font-semibold">{file.name} 설명 <span aria-hidden="true">*</span><input className={inputClass} name={`caption-${index}`} required placeholder="예: 잎 뒷면의 인모. 사진: 촬영자" /></label>)}
          </div>
        </section>

        <section className="card p-5 sm:p-8" aria-labelledby="highlights-title">
          <h2 id="highlights-title" className="mb-2 text-xl font-bold text-burgundy">팻말용 특징</h2>
          <p className="mb-5 text-sm text-muted">특징은 1~3개를 적어 주세요.</p>
          <div className="space-y-4">{[0, 1, 2].map((index) => <label key={index} className="block font-semibold">특징 {index + 1}{index === 0 && <span aria-hidden="true"> *</span>}<textarea className={textareaClass} name={`highlight-${index}`} required={index === 0} /></label>)}</div>
        </section>

        <section className="card p-5 sm:p-8" aria-labelledby="sections-title">
          <h2 id="sections-title" className="mb-2 text-xl font-bold text-burgundy">상세 정보</h2>
          <p className="mb-5 text-sm leading-6 text-muted">필요한 항목만 펼쳐서 작성하세요. 본문이 비어 있으면 사이트에 표시되지 않습니다. 본문에는 마크다운을 쓸 수 있습니다.</p>
          <div className="space-y-3">{sectionKeys.map((key) => <details key={key} className="rounded-xl border border-slate-300 p-4 open:border-burgundy/50"><summary className="min-h-11 cursor-pointer py-2 font-bold text-burgundy">{sectionDefinitions[key]}</summary><div className="mt-4 space-y-4"><label className="block font-semibold">표시 제목<input className={inputClass} name={`${key}-title`} placeholder={sectionDefinitions[key]} /></label><label className="block font-semibold">본문<textarea className={`${textareaClass} min-h-40`} name={`${key}-body`} placeholder="설명을 입력하세요. **굵게** 같은 마크다운을 사용할 수 있습니다." /></label><label className="block font-semibold">출처<textarea className={textareaClass} name={`${key}-sources`} placeholder="URL 또는 문헌을 한 줄에 하나씩" /></label></div></details>)}</div>
        </section>

        {errors.length > 0 && <div role="alert" className="rounded-2xl border-2 border-burgundy bg-white p-5"><h2 className="font-bold text-burgundy">확인이 필요한 항목</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{errors.map((error, index) => <li key={`${error}-${index}`}>{error}</li>)}</ul></div>}
        <div className="card p-5 sm:p-6"><button type="submit" disabled={busy} className="min-h-12 w-full rounded-xl bg-burgundy px-6 py-3 font-bold text-white hover:bg-burgundy-dark disabled:cursor-wait disabled:opacity-60 sm:w-auto">{busy ? '파일 만드는 중…' : '게시용 ZIP 내려받기'}</button><p role="status" aria-live="polite" className="mt-3 text-sm leading-6 text-muted">{message || 'ZIP을 내려받아도 사이트에는 자동 게시되지 않습니다.'}</p></div>
      </form>
    </div>
  );
}
