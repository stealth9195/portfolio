"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Shot } from "@/content/projects";

export type ShowcaseItem = {
  slug: string | null; // null이면 준비 중인 프로젝트라 상세 페이지가 없다
  name: string;
  purpose: string;
  team: string;
  period: string;
  stack: string[];
  shots: Shot[];
};

// 넓은 화면에서, 움직임 줄이기 설정이 꺼져 있을 때만 자동 넘김을 켠다.
const ROTATE_QUERY = "(min-width: 1000px) and (prefers-reduced-motion: no-preference)";

// 첫 화면의 프로젝트 구역.
// 자동 넘김이 켜지면 프로젝트를 같은 자리에 겹쳐 두고, 일정 시간마다 다음 프로젝트로 바꾼다.
// 넘기는 시점은 타이머가 아니라 현재 이름 버튼 아래 진행 선의 CSS 애니메이션이 끝나는 때다.
// 그래서 CSS에서 진행 선을 멈추면(글이나 캡처에 마우스를 올렸을 때, 사례 보기 링크에 키보드 포커스가 있을 때) 넘김도 같이 멈춘다.
// 오른쪽 위의 프로젝트 이름을 누르면 그 프로젝트로 바로 바뀐다.
// 자동 넘김이 꺼지면(좁은 화면, 움직임 줄이기, 스크립트 실패) 프로젝트가 위에서 아래로 쌓여 전부 보인다.
export default function Showcase({ items }: { items: ShowcaseItem[] }) {
  const viewRef = useRef<HTMLDivElement>(null);
  const [rotating, setRotating] = useState(false);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [stopped, setStopped] = useState(false); // 멈춤 버튼을 누른 상태
  const n = items.length;

  useEffect(() => {
    const mq = window.matchMedia(ROTATE_QUERY);
    const sync = () => setRotating(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // 구역이 화면에 보일 때만 넘긴다. 보이지 않는 동안 혼자 넘어가 있지 않게 한다.
  // 구역이 겹쳐 있을 때(components/Stage.tsx)는 현재 구역이 아니면 CSS가 진행 선을 멈춘다.
  useEffect(() => {
    const view = viewRef.current;
    if (!rotating || !view) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
    io.observe(view);
    return () => io.disconnect();
  }, [rotating]);

  const running = rotating && inView && !stopped;

  return (
    <section
      className={`panel is-dark work${rotating ? " is-rotating" : ""}${running ? " is-running" : ""}`}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="panel-view work-pin" ref={viewRef}>
        <div className="panel-body wrap">
          <div className="section-head">
            <h2 className="section-title" id="projects-title" lang="en">Projects</h2>
            {rotating && (
              <div className="work-controls">
                <ol className="work-index" aria-label="프로젝트 바로 가기">
                  {items.map((p, i) => (
                    <li key={p.name}>
                      <button
                        type="button"
                        className="work-tab"
                        aria-current={i === active ? "true" : undefined}
                        onClick={() => setActive(i)}
                      >
                        {p.name}
                        {i === active && (
                          <span
                            className="work-progress"
                            aria-hidden="true"
                            onAnimationEnd={() => setActive((a) => (a + 1) % n)}
                          />
                        )}
                      </button>
                    </li>
                  ))}
                </ol>
                <button
                  type="button"
                  className="work-toggle"
                  aria-label={stopped ? "자동 넘김 다시 시작" : "자동 넘김 멈춤"}
                  onClick={() => setStopped((s) => !s)}
                >
                  <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
                    {stopped ? (
                      <path d="M5 3.5v9l7-4.5z" strokeLinejoin="round" />
                    ) : (
                      <path d="M5.5 3.5v9M10.5 3.5v9" strokeLinecap="round" />
                    )}
                  </svg>
                </button>
              </div>
            )}
          </div>

          <div className="work-stage">
            {items.map((p, i) => {
              const state = !rotating || i === active ? " is-active" : i < active ? " is-past" : "";
              return (
                <article className={`work-item${state}`} key={p.name} data-fade>
                  <div className="work-text">
                    <h3 className="work-name">{p.name}</h3>
                    <p className="work-purpose">{p.purpose}</p>
                    {p.team && <p className="card-meta">{p.team}, {p.period}</p>}
                    {p.stack.length > 0 && (
                      <ul className="chips" aria-label="사용 기술">
                        {p.stack.map((t) => (
                          <li className="chip" key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    {p.slug ? (
                      <Link className="work-more" href={`/projects/${p.slug}`} aria-label={`${p.name} 사례 보기`}>
                        사례 보기
                        <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M3 8h10M9.5 4.5 13 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    ) : (
                      <span className="work-more is-waiting">사례 준비 중</span>
                    )}
                  </div>
                  <div className="work-shots">
                    {p.shots.length > 0
                      ? p.shots.map((s, k) => (
                          <figure key={s.caption} style={{ "--k": k } as React.CSSProperties}>
                            <Image
                              src={s.src}
                              alt={s.alt}
                              sizes="(max-width: 767px) 30vw, 230px"
                              priority={i === 0}
                            />
                            <figcaption>{s.caption}</figcaption>
                          </figure>
                        ))
                      : // 캡처가 아직 없는 프로젝트: 같은 크기의 빈 칸 3개
                        [0, 1, 2].map((k) => (
                          <figure key={k} style={{ "--k": k } as React.CSSProperties}>
                            <div className="work-shot-empty" />
                            <figcaption>준비 중</figcaption>
                          </figure>
                        ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
