import Link from "next/link";
import Showcase from "@/components/Showcase";
import Stage from "@/components/Stage";
import Strengths from "@/components/Strengths";
import { site } from "@/content/site";
import { projects, upcoming } from "@/content/projects";

// 구역마다 panel(스크롤 길이) > panel-view(화면 하나를 채우는 바탕) > panel-body(흐려지는 내용) 순서로 감싼다.
export default function Home() {
  return (
    <Stage>
      <section className="panel" aria-labelledby="hero-title">
        <div className="panel-view">
          <div className="panel-body wrap hero-grid" data-fade>
            <div>
              <h1 className="hero-title enter" id="hero-title" lang="en">
                {site.headline.map((word) => (
                  <span key={word}>{word} </span>
                ))}
              </h1>
              <p className="hero-lead enter" style={{ "--i": 1 } as React.CSSProperties}>{site.tagline}</p>
              <Link className="btn-primary enter" style={{ "--i": 2 } as React.CSSProperties} href="#projects">프로젝트 보기</Link>
            </div>
            <div className="enter" style={{ "--i": 3 } as React.CSSProperties}>
              <Strengths items={site.strengths} />
            </div>
          </div>
        </div>
      </section>

      <Showcase
        items={[
          ...projects.map(({ slug, name, purpose, team, period, stack, shots }) => ({
            slug, name, purpose, team, period, stack, shots,
          })),
          // 4차에 채울 칸: 다른 프로젝트와 같은 틀에 빈 칸으로 나온다
          { slug: null, ...upcoming, team: "", period: "", stack: [], shots: [] },
        ]}
      />

      <section className="panel" id="about" aria-labelledby="about-title">
        <div className="panel-view">
          <div className="panel-body wrap about-grid">
            <div data-fade>
              <h2 className="about-title" id="about-title" lang="en">How I Work</h2>
              <p className="about-intro">{site.about.intro}</p>
            </div>
            <div className="about-side">
              <div className="about-block" data-fade>
                <h3 lang="en">Working with AI</h3>
                <ul className="plain-list">
                  {site.about.aiWays.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="about-block" data-fade>
                <h3 lang="en">Tools</h3>
                <ul className="chips">
                  {site.about.tools.map((t) => (
                    <li className="chip" key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Stage>
  );
}
