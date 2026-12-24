import Link from 'next/link';

export default function NotFound() {
  return <div className="card mx-auto max-w-xl p-8 text-center sm:p-12"><p className="text-sm font-bold text-burgundy">404 · 찾을 수 없는 식물</p><h1 className="mt-3 text-2xl font-bold sm:text-3xl">이 주소에 등록된 식물이 없습니다.</h1><p className="mt-4 leading-7 text-muted">QR 코드를 다시 스캔하거나 목록에서 식물 이름을 찾아보세요.</p><Link href="/" className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-burgundy px-6 font-bold text-white hover:bg-burgundy-dark">식물 목록으로 가기</Link></div>;
}
