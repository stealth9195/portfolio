import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Toc from "@/components/Toc";
import { getProject, projects } from "@/content/projects";

// 목록에 있는 프로젝트만 페이지를 만들고, 그 밖의 주소는 없는 주소 안내로 보낸다.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.summary } : {};
}

const SECTIONS = [
  { id: "problem", label: "문제" },
  { id: "role", label: "내 역할과 판단" },
  { id: "process", label: "과정" },
  { id: "result", label: "결과" },
  { id: "learned", label: "배운 점" },
  { id: "links", label: "링크" },
];

const ArrowLeft = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
const ArrowRight = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

// 수치처럼 짧은 값은 크게, 문장으로 쓴 차이는 본문 크기로 보여 준다.
const isShort = (t: string) => t.length <= 8;

// 아직 받지 못한 내용이 들어갈 자리
function Pending() {
  return <p className="pending">작성 예정</p>;
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <div className="wrap">
      <div className="case-head">
        <Link className="case-back" href="/#projects">
          <ArrowLeft />
          프로젝트 목록
        </Link>
        <h1 className="case-title">{p.name}</h1>
        <p className="case-lead">{p.summary}</p>
        <dl className="case-summary">
          <div><dt>형태</dt><dd>{p.team}</dd></div>
          <div><dt>기간</dt><dd>{p.period}</dd></div>
          <div><dt>기술</dt><dd>{p.stack.join(", ")}</dd></div>
        </dl>
      </div>

      <div className="case-layout">
        <Toc items={SECTIONS} />

        <div className="case-body">
          <section id="problem" aria-labelledby="problem-title">
            <h2 id="problem-title">문제</h2>
            {p.problem.map((t) => (
              <p className="prose" key={t}>{t}</p>
            ))}
          </section>

          <section id="role" aria-labelledby="role-title">
            <h2 id="role-title">내 역할과 판단</h2>
            <p className="prose">{p.role}</p>
            <ul className="decisions">
              {p.decisions.map((d) => (
                <li key={d.title}>
                  <span className="dot" aria-hidden="true" />
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="process" aria-labelledby="process-title">
            <h2 id="process-title">과정</h2>
            <div className="process">
              <div>
                <h3>AI가 한 것</h3>
                {p.process.ai.length ? (
                  <ul className="process-list">{p.process.ai.map((t) => <li key={t}>{t}</li>)}</ul>
                ) : (
                  <Pending />
                )}
              </div>
              <div>
                <h3>내가 결정한 것</h3>
                {p.process.me.length ? (
                  <ul className="process-list">{p.process.me.map((t) => <li key={t}>{t}</li>)}</ul>
                ) : (
                  <Pending />
                )}
              </div>
            </div>
          </section>

          <section id="result" aria-labelledby="result-title">
            <h2 id="result-title">결과</h2>
            <div className="changes">
              {p.changes.map((c) => (
                <div className="change" key={c.label}>
                  <h3>{c.label}</h3>
                  <dl>
                    <div>
                      <dt>이전</dt>
                      <dd className={isShort(c.before) ? "is-figure" : undefined}>{c.before}</dd>
                    </div>
                    <div>
                      <dt>이후</dt>
                      <dd className={isShort(c.after) ? "is-figure" : undefined}>{c.after}</dd>
                    </div>
                  </dl>
                  {c.note && <p className="change-note">{c.note}</p>}
                </div>
              ))}
            </div>
            <div className="shots">
              {p.shots.map((s) => (
                <figure key={s.caption}>
                  <Image src={s.src} alt={s.alt} sizes="(max-width: 767px) 30vw, 224px" />
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section id="learned" aria-labelledby="learned-title">
            <h2 id="learned-title">배운 점</h2>
            {p.learned.length ? (
              p.learned.map((t) => <p className="prose" key={t}>{t}</p>)
            ) : (
              <div className="pending-box"><Pending /></div>
            )}
          </section>

          <section id="links" aria-labelledby="links-title">
            <h2 id="links-title">링크</h2>
            <dl className="link-list">
              {p.links.map((l) => (
                <div key={l.label}>
                  <dt>{l.label}</dt>
                  {l.text && l.href ? (
                    <dd><a href={l.href} target="_blank" rel="noopener">{l.text}</a></dd>
                  ) : (
                    <dd className="muted">준비 중</dd>
                  )}
                </div>
              ))}
            </dl>
          </section>

          <nav className="case-pager" aria-label="다른 페이지">
            <Link href="/#projects">
              <span className="pager-label">목록으로</span>
              <span className="pager-title"><ArrowLeft />전체 프로젝트</span>
            </Link>
            <Link href={`/projects/${next.slug}`}>
              <span className="pager-label">다른 프로젝트</span>
              <span className="pager-title">{next.name}<ArrowRight /></span>
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
