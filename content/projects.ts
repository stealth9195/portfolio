// 프로젝트 카드와 케이스 상세의 내용(가이드판).
// 모든 프로젝트를 같은 틀(문제, 내 역할과 판단, 과정, 결과, 배운 점, 링크)로 쓴다.
// 4차 최종 프로젝트도 이 배열에 같은 모양으로 하나 더하면 카드와 상세 페이지가 생긴다.
// 비워 둔 칸(null, 빈 배열)은 화면에 작성 예정으로 나온다. 자료에 없는 내용은 지어내지 않는다.

import type { StaticImageData } from "next/image";
import mos1 from "@/public/img/mos-1.jpg";
import mos2 from "@/public/img/mos-2.jpg";
import mos3 from "@/public/img/mos-3.jpg";
import fm1 from "@/public/img/fm-1-input.jpg";
import fm3 from "@/public/img/fm-3-result.jpg";
import fm4 from "@/public/img/fm-4-reason.jpg";
import sd1 from "@/public/img/sd-1-upload.jpg";
import sd2 from "@/public/img/sd-2-recognize.jpg";
import sd4 from "@/public/img/sd-4-search.jpg";

export type Shot = { src: StaticImageData; alt: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  purpose: string; // 카드에 쓰는 짧은 명사구
  team: string;
  period: string;
  stack: string[];
  cover: Shot;
  summary: string; // 무엇을 하는 서비스인지 한 문장
  problem: string[];
  role: string;
  decisions: string[];
  process: { ai: string[]; me: string[] };
  metrics: { label: string; value: string; note: string; isText?: boolean }[];
  shots: Shot[];
  learned: string[];
  links: { label: string; text: string | null; href?: string }[];
};

export const projects: Project[] = [
  {
    slug: "my-own-story",
    name: "나만의 이야기",
    purpose: "아동용 대화형 동화 생성과 음성 낭독",
    team: "개인",
    period: "2026.10~2026.11",
    stack: ["Python", "FastAPI", "React"],
    cover: { src: mos2, alt: "나만의 이야기의 이야기 읽기 화면", caption: "이야기 읽기" },
    summary:
      "4~7세 아동이 고른 카드로 글을 생성하는 AI 모델인 LLM이 이야기를 만들고, 음성으로 읽어 주는 구연동화 웹앱입니다.",
    problem: [
      "LLM 하나에 장면을 요청하면 장면 1개를 만드는 데 10~25초가 걸렸습니다.",
      "LLM의 출력이 정해 둔 형식과 규칙을 지키지 않는 일도 반복되었습니다. 선택지 개수가 달라지거나, 목록에 없는 이미지를 가리키거나, 결말 장면에서 주인공이 빠졌습니다.",
    ],
    role: "기획, API 구현, LLM 출력 검증, 배포를 맡았습니다.",
    decisions: [
      "두 모델에 동시에 요청해, 먼저 검증을 통과한 응답을 쓰도록 했습니다. 요청 수가 2배가 되므로 하루 이야기 30편 상한에서 모델당 약 150회로 일일 한도 500회 안에 들어오는지 먼저 계산했습니다.",
      "꼭 지켜야 하는 규칙만 서버 코드로 검사하고, 어기면 다시 생성하게 했습니다. 프롬프트에 금지 규칙을 추가할수록 다른 위반이 생겼기 때문입니다.",
      "프롬프트를 버전별 파일로 남기고, 같은 카드 조합 10개로 버전마다 결과를 집계했습니다. 몇 번 실행해 보는 것으로는 나아졌는지 판단할 수 없었습니다.",
      "개발 기간 6일 안에 생성과 음성 기능을 끝내려고 DB와 로그인을 넣지 않았습니다. 대신 서버가 응답한 장면에 서명을 붙이고, 다음 요청에서 이전 장면이 바뀌지 않았는지 확인합니다.",
    ],
    process: { ai: [], me: [] },
    metrics: [
      {
        label: "장면 1개를 만드는 시간",
        value: "10~25초에서 2~5초로",
        note: "모델 하나에 요청할 때와 두 모델에 동시에 요청할 때를 실제 서비스에서 측정",
      },
      {
        label: "첫 시도에 검증을 통과한 비율",
        value: "60%에서 92%로",
        note: "같은 카드 조합 10개로 프롬프트 1번째 판과 9번째 판을 비교",
      },
      {
        label: "결말까지 완성된 이야기의 비율",
        value: "0%에서 80%로",
        note: "같은 조건으로 프롬프트 1번째 판과 9번째 판을 비교",
      },
    ],
    shots: [
      { src: mos1, alt: "주인공 카드를 고르는 화면", caption: "카드 선택" },
      { src: mos2, alt: "장면 그림과 본문이 나오는 이야기 읽기 화면", caption: "이야기 읽기" },
      { src: mos3, alt: "세 가지 선택지가 나오는 화면", caption: "선택지" },
    ],
    learned: [],
    links: [
      { label: "GitHub", text: "github.com/stealth9195/my-own-story", href: "https://github.com/stealth9195/my-own-story" },
      { label: "서비스", text: "my-own-story.pages.dev", href: "https://my-own-story.pages.dev" },
      { label: "시연 영상", text: null },
    ],
  },
  {
    slug: "feelm",
    name: "feelm",
    purpose: "감정 기반 영화 검색 및 추천",
    team: "5인 팀, 백엔드 담당",
    period: "2026.11",
    stack: ["TypeScript", "Next.js API Routes", "PostgreSQL"],
    cover: { src: fm3, alt: "feelm의 추천 결과 화면", caption: "추천 결과" },
    summary: "지금의 감정을 한 문장으로 입력하면 영화 한 편을 추천하는 웹 서비스입니다.",
    problem: [
      "처음에는 글을 생성하는 AI 모델인 LLM이 후보 영화를 직접 골랐습니다. 왜 그 영화가 추천됐는지 확인할 수 없었고, 품질에 문제가 생기면 프롬프트를 고치는 것 말고는 방법이 없었습니다.",
      "아픈 경험을 적은 사용자에게 그 경험과 비슷한 상황이 담긴 영화가 추천되는 일도 있었습니다. 어머니를 잃었다고 적었는데 어머니가 투병하는 영화가 나오는 식이었습니다.",
    ],
    role: "5인 팀의 백엔드 담당으로 API 명세와 구현, 추천 파이프라인, 영화 DB 구축, 배포를 맡았습니다.",
    decisions: [
      "줄거리와 관객 리뷰로 영화 1,182편의 감정 프로필을 만들어 DB에 넣고, 사용자 문장과 뜻이 가까운 영화를 찾는 벡터 검색으로 후보를 고르게 했습니다. 추천의 근거를 확인하고 고칠 수 있게 하기 위해서입니다.",
      "감정 분류에 비슷한 예시 문장을 찾아 LLM에 함께 주는 방식을 붙일지는 재 보고 정했습니다. 먼저 한 평가에서는 이 방식이 앞섰지만, 평가 문항과 예시가 같은 데이터에서 나와 유리한 조건이었습니다. 실제 서버에서 같은 문항으로 다시 쟀습니다.",
      "민감한 경험과 비슷한 영화는 문장 유사도의 기준값이 아니라 영화별 소재 태그로 걸렀습니다. 사별 경험 문장으로 확인하니 사별과 무관한 영화 768편 중 209편이 사별 소재 영화의 중앙값보다 유사도가 높아, 기준값으로는 나눌 수 없었습니다.",
      "요청과 응답 타입을 먼저 합의해 머지하고, 개발 2일차에 가짜 응답을 돌려주는 임시 서버인 mock API를 제공했습니다. 화면 담당이 서버 구현을 기다리지 않게 하기 위해서입니다.",
    ],
    process: { ai: [], me: [] },
    metrics: [
      {
        label: "예시 문장을 함께 주는 방식과 LLM 단독의 감정 분류 정확도",
        value: "81%와 83%",
        note: "실제 서버에서 같은 122문항으로 측정. 응답 시간 중앙값은 3.6초와 1.7초여서 도입하지 않음",
      },
      {
        label: "이전 추천 방식과의 블라인드 비교에서 부적절한 추천",
        value: "0건",
        note: "규칙을 바꿀 때마다 같은 테스트 세트로 다시 확인",
      },
      {
        label: "팀 전체 머지된 PR 111건 중 작성한 PR",
        value: "35건",
        note: "github.com/think2output/feelm 저장소 기준",
      },
    ],
    shots: [
      { src: fm1, alt: "감정을 문장으로 입력하는 첫 화면", caption: "감정 입력" },
      { src: fm3, alt: "추천 메시지와 영화 포스터가 나오는 추천 결과 화면", caption: "추천 결과" },
      { src: fm4, alt: "추천 이유와 관객 반응 요약이 나오는 화면", caption: "추천 이유와 관객 반응" },
    ],
    learned: [],
    links: [
      { label: "GitHub", text: "github.com/think2output/feelm", href: "https://github.com/think2output/feelm" },
      { label: "서비스", text: "feelm-movie.vercel.app", href: "https://feelm-movie.vercel.app" },
      { label: "시연 영상", text: null },
    ],
  },
  {
    slug: "smart-drawer",
    name: "smart-drawer",
    purpose: "사진 기반 사물 등록과 위치 검색",
    team: "개인",
    period: "2026.10~2026.12",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    cover: { src: sd2, alt: "smart-drawer의 AI 인식 결과 확인 화면", caption: "AI 인식 결과 확인" },
    summary:
      "서랍 사진을 찍으면 AI가 안에 든 물건을 인식해 등록하고, 나중에 검색으로 어느 서랍에 있는지 찾는 웹 서비스입니다.",
    problem: [
      "앱 서버는 메모리 1GB짜리 1대였고, 사진 인식에 쓰는 LLM API에는 호출 한도가 있었습니다. LLM은 글을 생성하는 AI 모델이고, API는 프로그램이 그 모델에 요청을 보내는 창구입니다.",
      "여러 사용자가 동시에 인식을 요청하면 한도를 넘거나, 서버가 재시작될 때 처리 중이던 작업이 사라질 수 있었습니다.",
    ],
    role: "기획, API와 DB 설계 및 구현, 인증, 배포를 맡았습니다.",
    decisions: [
      "인식 작업을 PostgreSQL 테이블로 만든 job queue에 넣었습니다. job queue는 할 일을 줄 세워 두고 차례로 꺼내 처리하는 대기열입니다. 메모리 1GB 서버에 대기열 전용 프로그램인 message broker를 따로 두지 않기 위해서입니다.",
      "뜻이 가까운 것을 찾는 벡터 검색은 별도 vector DB 대신 PostgreSQL의 확장 기능인 pgvector로 처리했습니다. 사물 정보와 벡터가 같은 DB에 있어 본인 물건 조건, 태그 필터, 유사도 정렬을 쿼리 하나로 처리할 수 있습니다.",
      "Docker 이미지 빌드와 테스트는 GitHub Actions로 분리했습니다. 서버에서 빌드하면 실행 중인 컨테이너와 메모리를 나눠 써야 하기 때문입니다.",
    ],
    process: { ai: [], me: [] },
    metrics: [
      {
        label: "사진을 업로드하는 동안 다른 요청의 응답 시간",
        value: "4.1초에서 0.05초로",
        note: "로컬에서 서버 상태 확인 요청의 응답 시간을 수정 전후로 측정",
      },
      {
        label: "한 사용자의 인식 요청 두 개가 동시에 들어와도",
        value: "한도를 넘지 않음",
        note: "실제 PostgreSQL에서 두 요청을 동시에 보내는 테스트로 확인",
        isText: true,
      },
    ],
    shots: [
      { src: sd1, alt: "사진 2장과 사진마다 인식된 물건 수가 나오는 서랍 상세 화면", caption: "서랍 상세" },
      { src: sd2, alt: "사진 속 책에 번호와 위치 상자가 표시된 AI 인식 결과 확인 화면", caption: "AI 인식 결과 확인" },
      { src: sd4, alt: "철학 도서를 검색한 결과 화면", caption: "검색" },
    ],
    learned: [],
    links: [
      { label: "GitHub", text: "github.com/stealth9195/smart-drawer", href: "https://github.com/stealth9195/smart-drawer" },
      { label: "서비스", text: "smart-drawer.bde96.com", href: "https://smart-drawer.bde96.com" },
      { label: "시연 영상", text: null },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
