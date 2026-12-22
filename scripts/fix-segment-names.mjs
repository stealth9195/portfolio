// Windows에서 빌드하면 Next가 만드는 조각 파일의 이름이 틀어지는 문제를 바로잡는다. (Next 16.5.3에서 확인)
//
// 브라우저는 링크를 누르기 전에 다음 페이지를 조각 파일로 미리 받아 둔다. 요청하는 이름은
//   projects/feelm/__next.projects.$d$slug.__PAGE__.txt
// 인데, Next는 경로의 "/"만 "."으로 바꾸기 때문에 구분자가 "\"인 Windows에서는
//   projects/feelm/__next.projects/$d$slug/__PAGE__.txt
// 처럼 폴더로 만들어진다. 그러면 미리 받기가 404가 되고, 404가 오기 전에 링크를 누르면 빈 화면에서 멈춘다.
//
// 그래서 빌드가 끝난 뒤 "__next."으로 시작하는 폴더 안의 파일을 점으로 이은 이름으로 옮긴다.
// 이름이 이미 맞는 환경(Mac, Linux, 고쳐진 Next)에서는 그런 폴더가 없어 아무 일도 하지 않는다.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const OUT = "out";

const dirs = readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter((e) => e.isDirectory() && e.name.startsWith("__next."))
  .map((e) => join(e.parentPath, e.name));

let moved = 0;
for (const dir of dirs) {
  const base = dirname(dir);
  for (const f of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!f.isFile()) continue;
    const src = join(f.parentPath, f.name);
    renameSync(src, join(base, relative(base, src).split(sep).join(".")));
    moved++;
  }
  rmSync(dir, { recursive: true });
}
console.log(`조각 파일 이름 바로잡음: ${moved}개`);
