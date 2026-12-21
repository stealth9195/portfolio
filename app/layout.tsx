import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.title}` },
  description: site.tagline,
  // 이름과 연락처를 넣기 전까지는 검색에 노출하지 않는다.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          본문으로 건너뛰기
        </a>
        <header className="site-header">
          <div className="wrap">
            <Link className="site-name" href="/">
              포트폴리오
            </Link>
            <nav className="site-nav" aria-label="주 메뉴">
              <ul>
                <li><Link href="/#projects">프로젝트</Link></li>
                <li><Link href="/#about">소개</Link></li>
                <li><Link href="/#contact">연락</Link></li>
              </ul>
            </nav>
          </div>
          {/* 페이지를 얼마나 내려왔는지 보여 주는 선. CSS만으로 움직인다 */}
          <span className="scroll-bar" aria-hidden="true" />
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-inner">
            <span>{site.title}</span>
            <Link href="/term">용어 정리</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
