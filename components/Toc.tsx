"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// 케이스 상세의 목차. 스크롤 위치에 따라 지금 보고 있는 구역을 표시한다.
// 화면 위에서 30% 지점을 지난 마지막 구역을 현재로 보고, 페이지 끝에 닿으면 마지막 구역으로 둔다
// (마지막 구역이 짧아 기준선까지 올라오지 못해도 표시되게 하기 위해서다).
export default function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const line = window.innerHeight * 0.3;
      let idx = 0;
      items.forEach((it, i) => {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) idx = items.length - 1;
      setCurrent(idx);
      ticking = false;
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
  }, [items]);

  // 휴대폰의 가로 탭에서는 현재 탭이 보이도록 탭 줄만 옆으로 옮긴다.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;
    const a = nav.querySelectorAll("a")[current] as HTMLElement | undefined;
    if (a) nav.scrollTo({ left: a.offsetLeft - 20 });
  }, [current]);

  return (
    <nav className="toc" aria-label="이 페이지의 구역" ref={navRef}>
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <Link href={`#${it.id}`} aria-current={i === current ? "true" : undefined}>
              {it.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
