import type { Metadata } from "next";
import Link from "next/link";
import HashScroll from "@/components/HashScroll";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.title}` },
  description: site.tagline,
  // 이름과 연락처를 넣기 전까지는 검색에 노출하지 않는다.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { contact } = site;
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        <HashScroll />
        <a className="skip" href="#main">
          본문으로 건너뛰기
        </a>
        <header className="site-header">
          <div className="wrap">
            <Link className="site-name" href="/" lang="en">
              Portfolio
            </Link>
            <nav className="site-nav" aria-label="주 메뉴">
              <ul>
                <li><Link href="/#projects" lang="en">Projects</Link></li>
                <li><Link href="/#about" lang="en">How I Work</Link></li>
                <li><Link href="#contact" lang="en">Contact</Link></li>
              </ul>
            </nav>
          </div>
          {/* 페이지를 얼마나 내려왔는지 보여 주는 선. CSS만으로 움직인다 */}
          <span className="scroll-bar" aria-hidden="true" />
        </header>
        <main id="main">{children}</main>
        {/* 연락처는 따로 구역을 두지 않고 모든 페이지의 맨 아래에 둔다 */}
        <footer className="site-footer" id="contact">
          <div className="wrap footer-inner">
            <dl className="footer-contact">
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={`https://${contact.github}`} target="_blank" rel="noopener">{contact.github}</a>
                </dd>
              </div>
              <div>
                <dt lang="en">Email</dt>
                <dd>{contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : "준비 중"}</dd>
              </div>
              <div>
                <dt lang="en">Resume</dt>
                <dd>{contact.resumePdf ? <a href={contact.resumePdf}>내려받기</a> : "준비 중"}</dd>
              </div>
            </dl>
            <Link href="/term">용어 정리</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
