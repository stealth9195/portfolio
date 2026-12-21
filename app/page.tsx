import Showcase from "@/components/Showcase";
import Strengths from "@/components/Strengths";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export default function Home() {
  const { contact } = site;
  return (
    <>
      <Reveal />
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div>
            <h1 className="hero-title enter" id="hero-title">{site.role}</h1>
            <p className="hero-lead enter" style={{ "--i": 1 } as React.CSSProperties}>{site.tagline}</p>
            <a className="btn-primary enter" style={{ "--i": 2 } as React.CSSProperties} href="#projects">프로젝트 보기</a>
          </div>
          <div className="enter" style={{ "--i": 3 } as React.CSSProperties}>
            <Strengths items={site.strengths} />
          </div>
        </div>
      </section>

      <Showcase
        items={projects.map(({ slug, name, purpose, team, period, stack, shots }) => ({
          slug, name, purpose, team, period, stack, shots,
        }))}
      />

      {/* 4차에 채울 칸 */}
      <div className="wrap">
        <article className="card card-empty" data-reveal>
          <h3 className="card-name">최종 프로젝트</h3>
          <p className="card-purpose">준비 중</p>
        </article>
      </div>

      <section className="section" id="about" aria-labelledby="about-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title" id="about-title">소개</h2>
          </div>
          <div className="about-grid">
            <div className="about-block" data-reveal>
              <h3>하는 일</h3>
              <p>{site.about.intro}</p>
            </div>
            <div className="about-block" data-reveal>
              <h3>쓸 줄 아는 도구</h3>
              <ul className="chips">
                {site.about.tools.map((t) => (
                  <li className="chip" key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="about-block" data-reveal>
              <h3>AI를 쓰는 방식</h3>
              <ul className="plain-list">
                {site.about.aiWays.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title" id="contact-title">연락</h2>
          </div>
          <dl className="info-list" data-reveal>
            <div className="info-row">
              <dt>GitHub</dt>
              <dd>
                <a href={`https://${contact.github}`} target="_blank" rel="noopener">
                  {contact.github}
                </a>
              </dd>
            </div>
            <div className="info-row">
              <dt>이메일</dt>
              {contact.email ? (
                <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
              ) : (
                <dd className="muted">준비 중</dd>
              )}
            </div>
            <div className="info-row">
              <dt>이력서 PDF</dt>
              {contact.resumePdf ? (
                <dd><a href={contact.resumePdf}>내려받기</a></dd>
              ) : (
                <dd className="muted">준비 중</dd>
              )}
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
