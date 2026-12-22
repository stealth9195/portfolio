"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// 첫 화면의 구역 전환.
// 넓은 화면(staged): 구역을 같은 자리에 겹쳐 고정하고, 스크롤한 만큼 앞 구역은 흐려지며 사라지고
//   다음 구역은 선명해지며 나타난다. 고정은 CSS sticky가 하고(globals.css의 .stage.is-staged),
//   여기서는 투명도와 흐림만 스크롤에 맞춘다.
// 좁은 화면(flow): 구역이 화면보다 길어 겹칠 수 없으므로, 평소처럼 스크롤하면서
//   data-fade가 붙은 묶음마다 들어올 때 나타나고 나갈 때 사라진다.
// 움직임 줄이기 설정이거나 스크립트가 돌지 않으면 아무것도 숨기지 않고 위에서 아래로 쌓인다.
const QUERIES = {
  staged: "(min-width: 1000px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
  flow: "(max-width: 999px) and (prefers-reduced-motion: no-preference)",
  any: "all", // 상단 메뉴 색 맞추기는 어느 화면에서나 한다
};

const CLEAR = { opacity: 1, filter: "blur(0px)" };
const BLURRED = { opacity: 0, filter: "blur(12px)" };

export default function Stage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stage = ref.current;
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!stage || !header) return;
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const panels = gsap.utils.toArray<HTMLElement>(".panel", stage);

    // 상단 메뉴를 지금 보이는 구역의 색에 맞춘다
    const setTone = (dark: boolean) => {
      if (dark) root.dataset.tone = "dark";
      else delete root.dataset.tone;
    };

    const mm = gsap.matchMedia();
    mm.add(QUERIES, (ctx) => {
      const { staged, flow } = ctx.conditions as Record<keyof typeof QUERIES, boolean>;
      const cleanup = staged ? setupStaged() : setupFlow(flow);
      return () => {
        cleanup?.();
        setTone(false);
      };
    });

    function setupStaged() {
      stage!.classList.add("is-staged");
      // 머무는 길이와 전환 길이(화면 높이의 %)는 CSS 변수가 정본이다
      const style = getComputedStyle(stage!);
      const hold = Number(style.getPropertyValue("--hold"));
      const fade = Number(style.getPropertyValue("--fade"));
      const step = hold + fade;
      const total = hold * panels.length + fade * (panels.length - 1);
      const view = (p: HTMLElement) => p.querySelector<HTMLElement>(".panel-view")!;
      const body = (p: HTMLElement) => p.querySelector<HTMLElement>(".panel-body")!;
      const color = (p: HTMLElement) => getComputedStyle(view(p)).backgroundColor;

      let current = -1;
      const setCurrent = (progress: number) => {
        // 전환의 절반을 넘기면 다음 구역을 현재 구역으로 본다
        const next = Math.floor((progress * total - hold - fade / 2) / step) + 1;
        if (next === current) return;
        current = next;
        panels.forEach((p, i) => p.toggleAttribute("data-current", i === current));
        setTone(panels[current].classList.contains("is-dark"));
      };

      // 전환 도중에 스크롤을 놓으면 가던 방향으로 마저 넘긴다. 두 구역이 모두 흐린 채로 멈춰 있지 않게 한다
      const settle = (progress: number, self?: ScrollTrigger) => {
        const at = progress * total;
        const start = Math.floor(at / step) * step + hold;
        const p = (at - start) / fade;
        if (p <= 0 || p >= 1 || start >= total) return progress;
        const goNext = self && self.direction > 0 ? p > 0.12 : p > 0.88;
        return (goNext ? start + fade : start) / total;
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: () => `top ${header!.offsetHeight}px`,
          end: "bottom bottom",
          scrub: 0.4,
          snap: { snapTo: settle, inertia: false, delay: 0.1, duration: { min: 0.2, max: 0.6 }, ease: "power1.inOut" },
          onUpdate: (self) => setCurrent(self.progress),
          onRefresh: (self) => setCurrent(self.progress),
        },
      });
      panels.slice(1).forEach((panel, i) => {
        const at = hold + step * i;
        const bg = { duration: fade * 0.35 };
        // 메뉴 바탕의 첫 값은 미리 적어 둔다(i === 0). 나중에 적으면 메뉴가 이미 검은색으로 바뀐 뒤라
        // 첫 구역으로 되돌아와도 검은색이 남았다
        tl.fromTo(body(panels[i]), CLEAR, { ...BLURRED, duration: fade * 0.45, immediateRender: false }, at)
          .fromTo(view(panel), { opacity: 0 }, { opacity: 1, ...bg }, at + fade * 0.25)
          .fromTo(header, { backgroundColor: color(panels[i]) }, { backgroundColor: color(panel), ...bg, immediateRender: i === 0 }, at + fade * 0.25)
          .fromTo(body(panel), BLURRED, { ...CLEAR, duration: fade * 0.5 }, at + fade * 0.5);
      });
      tl.set({}, {}, total); // 마지막 구역에서 머무는 길이까지 채운다

      // 구역을 겹치면 페이지 길이가 바뀌므로, 주소에 #구역이 있으면 그 자리로 다시 맞춘다
      const target = panels.find((p) => `#${p.id}` === window.location.hash);
      if (target && window.scrollY > 0) target.scrollIntoView({ behavior: "instant" });

      // 아직 보이지 않는 구역의 링크로 탭 이동하면 그 구역까지 스크롤한다
      const onFocus = (e: FocusEvent) => {
        const panel = (e.target as HTMLElement).closest<HTMLElement>(".panel");
        if (panel && !panel.hasAttribute("data-current")) panel.scrollIntoView();
      };
      stage!.addEventListener("focusin", onFocus);

      // Next의 Link는 목적지 요소가 이미 화면 안에 있으면 스크롤하지 않는다. 겹친 구역은 늘 화면 안에 있는 것으로
      // 판정되어 메뉴를 다시 눌러도 움직이지 않으므로, 같은 페이지의 #구역 링크는 직접 스크롤한다
      const onClick = (e: MouseEvent) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        const link = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
        if (!link || link.pathname !== window.location.pathname) return;
        panels.find((p) => p.id && `#${p.id}` === link.hash)?.scrollIntoView();
      };
      document.addEventListener("click", onClick);

      return () => {
        document.removeEventListener("click", onClick);
        stage!.removeEventListener("focusin", onFocus);
        stage!.classList.remove("is-staged");
        panels.forEach((p) => p.removeAttribute("data-current"));
      };
    }

    function setupFlow(fades: boolean) {
      panels.filter((p) => p.classList.contains("is-dark")).forEach((p) => {
        const top = () => header!.offsetHeight / 2;
        ScrollTrigger.create({
          trigger: p,
          start: () => `top ${top()}px`,
          end: () => `bottom ${top()}px`,
          onToggle: (self) => setTone(self.isActive),
        });
      });
      if (!fades) return;
      gsap.utils.toArray<HTMLElement>("[data-fade]", stage).forEach((el) => {
        // 처음부터 화면 안에 있는 묶음(첫 구역)은 나타나는 움직임 없이 보인 채로 시작한다
        const startsInView = el.getBoundingClientRect().top + window.scrollY < window.innerHeight * 0.65;
        if (!startsInView) {
          gsap.fromTo(el, { opacity: 0 }, {
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "clamp(top 65%)", scrub: true },
          });
        }
        gsap.fromTo(el, { opacity: 1 }, {
          opacity: 0,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: el, start: "bottom 38%", end: "bottom 10%", scrub: true },
        });
      });
    }

    return () => mm.revert();
  }, []);

  return <div className="stage" ref={ref}>{children}</div>;
}
