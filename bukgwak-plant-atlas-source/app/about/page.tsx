import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: '프로젝트 소개' };

export default function AboutPage() {
  return <div className="mx-auto max-w-3xl space-y-6">
    <div className="border-l-4 border-burgundy pl-5"><p className="text-sm font-bold text-burgundy">프로젝트 소개</p><h1 className="mt-2 text-3xl font-bold sm:text-4xl">학교 안의 식물을 기록합니다</h1></div>
    <section className="card p-6 leading-8 sm:p-8"><h2 className="mb-3 text-xl font-bold text-burgundy">북곽 식물전자도감</h2><p>경기북과학고등학교 22기 프로젝트 봉사활동으로 만드는 교내 식물 도감입니다. 식물 앞 팻말의 QR 코드를 통해 각 식물의 분류, 특징, 사진, 조사 내용을 읽을 수 있습니다.</p></section>
    <section className="card p-6 leading-8 sm:p-8"><h2 className="mb-3 text-xl font-bold text-burgundy">새 식물 자료 작성</h2><p>식물 설명과 사진을 입력하면 게시용 파일을 만들 수 있습니다. 실제 사이트 게시는 GitHub 저장소에서 권한을 받은 편집자가 진행합니다.</p><Link href="/editor" className="mt-4 inline-flex min-h-11 items-center rounded-xl border border-burgundy px-4 font-bold text-burgundy hover:bg-sky">식물 자료 작성 도구 열기</Link></section>
    <section className="card p-6 leading-8 sm:p-8"><h2 className="mb-3 text-xl font-bold text-burgundy">참여 학생</h2><p>참여 학생 명단은 제공받는 대로 게시합니다.</p></section>
    <section className="card p-6 leading-8 sm:p-8"><h2 className="mb-3 text-xl font-bold text-burgundy">자료 출처 정책</h2><p>식물별 설명에 사용한 자료는 해당 상세 정보의 출처란에 표시합니다. 사진은 사용 권한을 확인한 교내 촬영본이나 허용된 자료를 사용하며, 출처가 필요한 경우 사진 설명에 함께 표기합니다. 새 자료를 추가할 때도 작성자, 자료명, URL을 기록합니다.</p></section>
  </div>;
}
