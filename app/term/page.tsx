import type { Metadata } from "next";
import Toc from "@/components/Toc";
import TermSearch from "@/components/TermSearch";
import { termGroups } from "@/content/terms";

export const metadata: Metadata = {
  title: "용어 정리",
  description: "이 사이트에 나오는 개발 용어의 뜻과 비유",
};

// 케이스 상세와 같은 틀(왼쪽 목차 + 본문)을 쓰고, 목차에는 분야를 둔다.
const SECTIONS = termGroups.map((g) => ({ id: g.id, label: g.label }));
// 검색에는 뜻과 비유를 빼고 이름만 넘긴다.
const ITEMS = termGroups.flatMap((g) => g.terms.map(({ id, name, full }) => ({ id, name, full })));

export default function TermPage() {
  return (
    <div className="wrap">
      <div className="case-head">
        <h1 className="case-title">용어 정리</h1>
        <p className="case-lead">
          이 사이트에 나오는 개발 용어를 분야별로 모았습니다. 용어마다 뜻과 함께 일상의 비유를 붙였습니다.
        </p>
      </div>

      <div className="case-layout">
        {/* 데스크톱에서는 검색창과 목차가 함께 왼쪽에 따라와서, 이동한 뒤에도 바로 다시 검색할 수 있다 */}
        <aside className="term-side">
          <TermSearch items={ITEMS} />
          <Toc items={SECTIONS} />
        </aside>

        <div className="case-body">
          {termGroups.map((g) => (
            <section id={g.id} key={g.id} aria-labelledby={`${g.id}-title`}>
              <h2 id={`${g.id}-title`}>{g.label}</h2>
              <dl className="terms">
                {g.terms.map((t) => (
                  <div className="term" id={t.id} key={t.id}>
                    <dt>
                      <span className="term-name">{t.name}</span>
                      {t.full && <span className="term-full">{t.full}</span>}
                    </dt>
                    <dd>
                      <p className="term-def">{t.def}</p>
                      <p className="term-analogy">
                        <span className="term-tag">비유</span>
                        {t.analogy}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
