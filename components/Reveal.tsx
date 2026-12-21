"use client";

import { useEffect } from "react";

// data-reveal이 붙은 요소가 화면에 들어올 때 한 번만 아래에서 올라오며 나타나게 한다.
// 처음부터 화면 안에 있는 요소는 건드리지 않아 깜빡이지 않고,
// 움직임 줄이기 설정이거나 스크립트가 돌지 않으면 아무것도 숨기지 않는다.
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).dataset.reveal = "in";
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.dataset.reveal = "wait";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return null;
}
