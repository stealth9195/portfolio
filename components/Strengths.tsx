"use client";

import { useState } from "react";

// 첫 화면의 대표 역량 목록. 이름 세 개는 늘 보이고, 누른 항목의 설명만 펼친다.
// 펼친 것을 다시 누르면 접힌다. 설명은 접혀 있어도 HTML에 들어 있다.
export default function Strengths({ items }: { items: { name: string; desc: string }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <ul className="skills" aria-label="대표 역량">
      {items.map((s, i) => {
        const isOpen = i === open;
        return (
          <li className={`skill${isOpen ? " is-open" : ""}`} key={s.name}>
            <button
              type="button"
              className="skill-head"
              aria-expanded={isOpen}
              aria-controls={`skill-desc-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span className="dot" aria-hidden="true" />
              <strong className="skill-name">{s.name}</strong>
              <svg className="icon skill-mark" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10" strokeLinecap="round" />
                <path className="skill-mark-v" d="M8 3v10" strokeLinecap="round" />
              </svg>
            </button>
            {/* 높이를 0fr에서 1fr로 바꿔 펼친다. 접힌 동안에는 inert로 읽기 프로그램과 탭 이동에서 뺀다 */}
            <div className="skill-fold" id={`skill-desc-${i}`} inert={!isOpen}>
              <div>
                <span className="skill-desc">{s.desc}</span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
