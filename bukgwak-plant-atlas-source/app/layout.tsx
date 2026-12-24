import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: '북곽 식물전자도감', template: '%s | 북곽 식물전자도감' },
  description: '경기북과학고등학교 22기 프로젝트 봉사활동에서 만든 교내 식물 도감',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:rounded-lg focus:bg-white focus:p-4">본문으로 건너뛰기</a>
        <header className="border-b border-burgundy/20 bg-white/90">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
            <Link href="/" className="flex min-h-11 items-center gap-3 font-bold text-burgundy">
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-burgundy text-xl">✦</span>
              <span className="text-base sm:text-lg">북곽 식물전자도감</span>
            </Link>
            <nav aria-label="주요 메뉴" className="flex items-center gap-1 text-sm font-semibold sm:text-base">
              <Link href="/" className="flex min-h-11 items-center rounded-xl px-3 hover:bg-sky">식물 목록</Link>
              <Link href="/about" className="flex min-h-11 items-center rounded-xl px-3 hover:bg-sky">소개</Link>
            </nav>
          </div>
        </header>
        <main id="main" className="mx-auto min-h-[calc(100vh-165px)] max-w-7xl px-5 py-8 sm:px-8 sm:py-12">{children}</main>
        <footer className="border-t border-burgundy/20 bg-white/85">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-5 text-sm text-ink sm:px-8">
            <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-burgundy bg-sky font-bold text-burgundy">北</span>
            <div><p className="font-semibold">경기북과학고등학교 22기 프로젝트 봉사활동</p><p className="text-muted">교내 식물을 관찰하고 기록합니다.</p></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
