"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Shot } from "@/content/projects";

export type ShowcaseItem = {
  slug: string;
  name: string;
  purpose: string;
  team: string;
  period: string;
  stack: string[];
  shots: Shot[];
};

// 넓고 충분히 높은 화면에서, 움직임 줄이기 설정이 꺼져 있을 때만 고정 연출을 켠다.
const PIN_QUERY =
  "(min-width: 1000px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

// 첫 화면의 프로젝트 구역.
// 연출이 켜지면 구역을 화면에 붙여 두고(position: sticky), 스크롤한 만큼 프로젝트를 차례로 바꾼다.
// 오른쪽 위의 프로젝트 이름을 누르면 그 프로젝트 위치로 스크롤한다.
// 연출이 꺼지면(좁은 화면, 낮은 화면, 움직임 줄이기, 스크립트 실패) 프로젝트가 위에서 아래로 쌓여 전부 보인다.
export default function Showcase({ items }: { items: ShowcaseItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const n = items.length;

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // 고정된 동안 스크롤할 수 있는 거리(구역 높이 - 붙어 있는 화면 높이)와 지금까지 스크롤한 거리
  const measure = () => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return null;
    const stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
    const rect = section.getBoundingClientRect();
    return { range: rect.height - pin.offsetHeight, scrolled: stickyTop - rect.top };
  };

  useEffect(() => {
    if (!pinned) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const m = measure();
      if (!m || m.range <= 0) return;
      const progress = Math.min(Math.max(m.scrolled / m.range, 0), 1);
      setActive(Math.min(n - 1, Math.floor(progress * n)));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, n]);

  // 프로젝트 이름을 눌렀을 때: 그 프로젝트가 보이는 스크롤 구간의 가운데로 옮긴다.
  const goTo = (i: number) => {
    const m = measure();
    if (!m) return;
    window.scrollTo({ top: window.scrollY - m.scrolled + (m.range * (i + 0.5)) / n });
  };

  return (
    <section
      className={`section work${pinned ? " is-pinned" : ""}`}
      id="projects"
      aria-labelledby="projects-title"
      ref={sectionRef}
      style={{ "--work-steps": n - 1 } as React.CSSProperties}
    >
      <div className="work-pin" ref={pinRef}>
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title" id="projects-title">프로젝트</h2>
            {pinned && (
              <ol className="work-index" aria-label="프로젝트 바로 가기">
                {items.map((p, i) => (
                  <li key={p.slug}>
                    <button
                      type="button"
                      aria-current={i === active ? "true" : undefined}
                      onClick={() => goTo(i)}
                    >
                      {p.name}
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="work-stage">
            {items.map((p, i) => {
              const state = !pinned || i === active ? " is-active" : i < active ? " is-past" : "";
              return (
                <article className={`work-item${state}`} key={p.slug}>
                  <div className="work-text">
                    <h3 className="work-name">{p.name}</h3>
                    <p className="work-purpose">{p.purpose}</p>
                    <p className="card-meta">{p.team}, {p.period}</p>
                    <ul className="chips" aria-label="사용 기술">
                      {p.stack.map((t) => (
                        <li className="chip" key={t}>{t}</li>
                      ))}
                    </ul>
                    <Link className="work-more" href={`/projects/${p.slug}`} aria-label={`${p.name} 사례 보기`}>
                      사례 보기
                      <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h10M9.5 4.5 13 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                  <div className="work-shots">
                    {p.shots.map((s, k) => (
                      <figure key={s.caption} style={{ "--k": k } as React.CSSProperties}>
                        <Image
                          src={s.src}
                          alt={s.alt}
                          sizes="(max-width: 767px) 30vw, 230px"
                          priority={i === 0}
                        />
                        <figcaption>{s.caption}</figcaption>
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
