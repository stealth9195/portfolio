"use client";

import { useRef, useState } from "react";

type Item = { id: string; name: string; full?: string };

// 대소문자와 띄어쓰기를 무시하고 비교한다(job queue와 jobqueue를 같게 본다).
const norm = (s: string) => s.toLowerCase().replace(/\s+/g, "");

// 이름이 정확히 같은 용어 > 원래 이름이 같은 용어 > 이름에 포함 > 원래 이름에 포함 순으로 고른다.
// 예: lock을 찾으면 advisory lock보다 lock이 먼저 나온다.
function rank(item: Item, q: string) {
  const name = norm(item.name);
  const fulls = (item.full ?? "").split(",").map(norm).filter(Boolean);
  if (name === q) return 0;
  if (fulls.includes(q)) return 1;
  if (name.includes(q)) return 2;
  if (fulls.some((f) => f.includes(q))) return 3;
  return -1;
}

// 용어 정리 페이지의 검색창. Enter를 누르면 맞는 용어 위치로 스크롤하고,
// 같은 검색어로 Enter를 다시 누르면 다음 결과로 넘어간다.
export default function TermSearch({ items }: { items: Item[] }) {
  const [value, setValue] = useState("");
  const [last, setLast] = useState({ q: "", index: -1 });
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = norm(value);
    if (!q) return;

    const matches = items
      .map((it) => ({ it, r: rank(it, q) }))
      .filter((m) => m.r >= 0)
      .sort((a, b) => a.r - b.r)
      .map((m) => m.it);

    if (!matches.length) {
      setStatus(`${value.trim()}에 맞는 용어가 없습니다.`);
      setLast({ q: "", index: -1 });
      return;
    }

    const index = last.q === q ? (last.index + 1) % matches.length : 0;
    const target = matches[index];
    setLast({ q, index });
    setStatus(
      matches.length > 1
        ? `${matches.length}개 중 ${index + 1}번째: ${target.name}. Enter를 다시 누르면 다음 용어로 갑니다.`
        : `찾은 용어: ${target.name}`,
    );

    const el = document.getElementById(target.id);
    if (!el) return;
    document.querySelectorAll(".term.is-found").forEach((t) => t.classList.remove("is-found"));
    el.classList.add("is-found");
    // 스크롤이 끝나고 위치를 알아볼 만큼만 표시하고 지운다.
    clearTimeout(timer.current);
    timer.current = setTimeout(() => el.classList.remove("is-found"), 2500);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    // 주소에도 남겨 두어 그대로 복사하면 같은 용어로 바로 갈 수 있게 한다.
    history.replaceState(null, "", `#${target.id}`);
  };

  return (
    <form className="term-search" role="search" onSubmit={onSubmit}>
      <label className="term-search-field">
        <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <span className="skip-label">용어 검색</span>
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="용어 검색"
          enterKeyHint="search"
          autoComplete="off"
        />
      </label>
      <p className="term-search-status" aria-live="polite">{status}</p>
    </form>
  );
}
