"use client";

import { useEffect } from "react";

// 같은 페이지 안의 #구역 링크를 누르면 그 자리로 스크롤한다.
// #구역 링크는 <a>가 아니라 Next의 Link로 쓴다. <a>로 옮긴 자리는 Next가 방문 기록으로 알아보지 못해,
// 다른 페이지로 갔다가 뒤로 가면 주소만 바뀌고 화면은 그대로 남는다.
// 그런데 Link는 주소의 #구역이 이미 같으면 다시 눌러도 스크롤하지 않을 때가 있어, 스크롤은 여기서 직접 한다.
export default function HashScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
      if (!link?.hash || link.pathname !== window.location.pathname) return;
      document.getElementById(link.hash.slice(1))?.scrollIntoView();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
