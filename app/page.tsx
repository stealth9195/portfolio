import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export default function Home() {
  const { contact } = site;
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div>
            <h1 className="hero-title" id="hero-title">{site.role}</h1>
            <p className="hero-lead">{site.tagline}</p>
            <a className="btn-primary" href="#projects">프로젝트 보기</a>
          </div>
          <ul className="skills" aria-label="대표 역량">
            {site.strengths.map((s) => (
              <li className="skill" key={s.name}>
                <span className="dot" aria-hidden="true" />
                <div>
                  <strong className="skill-name">{s.name}</strong>
                  <span className="skill-desc">{s.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title" id="projects-title">프로젝트</h2>
          </div>
          <div className="cards">
            {projects.map((p, i) => (
              <Link className="card" href={`/projects/${p.slug}`} key={p.slug}>
                <div className="card-shot">
                  <Image
                    src={p.cover.src}
                    alt={p.cover.alt}
                    sizes="(max-width: 767px) 180px, (max-width: 999px) 35vw, 220px"
                    priority={i < 2}
                  />
                </div>
                <div className="card-body">
                  <h3 className="card-name">{p.name}</h3>
                  <p className="card-purpose">{p.purpose}</p>
                  <p className="card-meta">{p.team}, {p.period}</p>
                  <ul className="chips" aria-label="사용 기술">
                    {p.stack.map((t) => (
                      <li className="chip" key={t}>{t}</li>
                    ))}
                  </ul>
                  <span className="card-more">사례 보기</span>
                </div>
              </Link>
            ))}
            {/* 4차에 채울 칸 */}
            <article className="card card-empty">
              <h3 className="card-name">최종 프로젝트</h3>
              <p className="card-purpose">준비 중</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="about" aria-labelledby="about-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title" id="about-title">소개</h2>
          </div>
          <div className="about-grid">
            <div className="about-block">
              <h3>하는 일</h3>
              <p>{site.about.intro}</p>
            </div>
            <div className="about-block">
              <h3>쓸 줄 아는 도구</h3>
              <ul className="chips">
                {site.about.tools.map((t) => (
                  <li className="chip" key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="about-block">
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
          <dl className="info-list">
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
