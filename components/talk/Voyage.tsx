import Image from "next/image";
import type { CSSProperties } from "react";
import { arts, type ArtId } from "@/data/talk";

type Point = [x: number, y: number];
/** 말하는 순서대로 들르는 그림. wide는 가로 화면(왼쪽 런던, 오른쪽 파리), tall은 세로 화면(위 런던, 아래 파리)에서 그림 윗변 가운데가 놓일 곳 */
const calls: { art: ArtId; name: string; wide: Point; tall: Point }[] = [
  { art: "giotto", name: "조토", wide: [89, 23], tall: [82, 80] },
  { art: "mona", name: "모나리자", wide: [70, 23], tall: [80, 60] },
  { art: "arnolfini", name: "얀 반 에이크", wide: [11, 23], tall: [80, 26] },
  { art: "sunflowers", name: "해바라기", wide: [30, 23], tall: [80, 6] },
  { art: "angelus", name: "만종", wide: [79, 64], tall: [26, 68] },
  { art: "weeping", name: "우는 여인", wide: [30, 64], tall: [24, 26] },
  { art: "hockney", name: "호크니", wide: [11, 64], tall: [24, 6] },
];
const STEPS = 24;
const px = (dots: Point[]) => dots.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");

/** 그림에서 그림으로 가는 길. 바다를 건널 때는 살짝 떠올랐다 내려온다 */
function route(stops: Point[], lift: number) {
  const dots = stops.slice(1).flatMap(([x, y], i) => {
    const [fromX, fromY] = stops[i];
    const up = Math.hypot(x - fromX, y - fromY) > lift * 4 ? lift : lift * 0.3;
    return Array.from({ length: STEPS }, (_, n): Point => {
      const t = (n + 1) / STEPS;
      const ease = t * t * (3 - 2 * t);
      return [fromX + (x - fromX) * t, fromY + (y - fromY) * ease - Math.sin(Math.PI * t) * up];
    });
  });
  const all = [stops[0], ...dots];
  const far = [0];
  for (let i = 1; i < all.length; i++) far.push(far[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
  return { path: `M${px(all)}`, /** 그림마다 거기까지 온 비율 */ reach: stops.map((_, i) => far[i * STEPS] / far.at(-1)!) };
}

/** 두 도시를 오가는 기차가 실을 끌고 다니며 그림을 내려놓는다. seen이 1이면 실이 끊어지고, 그다음부터 그림이 하나씩 놓인다 */
export default function Voyage({ seen, phone, area: [W, H] }: { seen: number; phone: boolean; area: [number, number] }) {
  const at = (point: Point): Point => [(point[0] / 100) * W, (point[1] / 100) * H];
  const stops = calls.map(({ wide, tall }) => at(phone ? tall : wide));
  const { path, reach } = route(stops, H * (phone ? 0.03 : 0.075));
  const placed = seen - 1;
  const here = Math.max(0, placed - 1);
  const west = here === 0 || (phone ? stops[here][0] <= stops[here - 1][0] : stops[here][0] < stops[here - 1][0]);
  // 물결치는 해안선 사이가 바다
  const shore = (edge: number, turn: number) => Array.from({ length: 41 }, (_, i): Point => {
    const along = i / 40;
    const wave = (Math.sin(along * 11 + turn) + Math.sin(along * 23 + turn * 2) * 0.5) * (phone ? H * 0.006 : W * 0.008);
    return phone ? [along * W, (edge / 100) * H + wave] : [(edge / 100) * W + wave, along * H];
  });
  const sea = `M${px(shore(phone ? 47 : 42.5, 0))}L${px(shore(phone ? 54 : 57.5, 2).reverse())}Z`;
  const ends = phone ? [at([50, 30]), at([50, 70])] : [at([20, 50]), at([80, 50])];
  const middle: Point = [(ends[0][0] + ends[1][0]) / 2, (ends[0][1] + ends[1][1]) / 2];
  return (
    <div className="voyage" data-cut={seen > 0 || undefined} data-go={placed > 0 || undefined} data-done={placed >= calls.length || undefined}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <path className="sea" d={sea} />
        {ends.map((end, i) => (
          <g key={i} className="broken" style={{ transformOrigin: `${end[0]}px ${end[1]}px`, "--turn": i ? -1 : 1 } as CSSProperties}>
            <path d={`M${px([end, middle])}`} />
            <circle cx={end[0]} cy={end[1]} r={W * 0.008} />
          </g>
        ))}
        <path className="thread" pathLength={1} d={path} style={{ strokeDashoffset: 1 - reach[here] }} />
      </svg>
      <h2>런던</h2>
      <h2>파리</h2>
      <p className="snap" aria-hidden="true">뚝</p>
      {calls.map(({ art, name }, i) => (
        <figure key={art} data-on={i < placed || undefined} style={{ left: stops[i][0], top: stops[i][1], "--i": i } as CSSProperties}>
          <Image src={arts[art].src} alt="" width={arts[art].width} height={arts[art].height} unoptimized loading="eager" />
          <figcaption>{name}</figcaption>
        </figure>
      ))}
      <span className="train" style={{ offsetPath: `path("${path}")`, offsetDistance: `${reach[here] * 100}%` }}>
        <svg viewBox="0 0 120 46" style={{ transform: west ? "scaleX(-1)" : undefined }} aria-hidden="true">
          <path d="M2 6h74q26 0 40 24q3 8-6 8H2z" fill="#10293a" />
          <path d="M2 29h114l1 4q0 5-7 5H2z" fill="#ffe14a" />
          <path d="M10 13h13v10H10zM30 13h13v10H30zM50 13h13v10H50zM72 13h9q9 1 15 10H72z" fill="#cfe9f4" />
          <path d="M22 40a5 5 0 1 0 .1 0zM42 40a5 5 0 1 0 .1 0zM84 40a5 5 0 1 0 .1 0z" fill="#111" transform="translate(0 -5)" />
        </svg>
      </span>
    </div>
  );
}
