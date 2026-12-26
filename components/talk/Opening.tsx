import Image from "next/image";
import type { CSSProperties } from "react";
import Crop from "@/components/Crop";
import { museums, type Museum } from "@/data/arthistory";
import { arts, type ArtId } from "@/data/talk";

type Size = [w: number, h: number];
/** 서버와 브라우저의 소수점 끝자리가 달라지지 않게 자른다 */
const cut = (value: number) => value.toFixed(1);
const vars = (values: Record<string, string | number>) => values as CSSProperties;

/* ── 첫 화면: 여행에서 만날 그림들이 흐르는 벽을 "통째로 씹어먹어"에서 세 입 베어 문다 ── */

const columns: ArtId[][] = [
  ["mona", "swing", "kandinsky", "titian", "derain", "angelus"],
  ["sunflowers", "holbein", "hockney", "raphael", "lazare", "weeping"],
  ["liberty", "ear", "warhol", "arnolfini", "manet", "giotto"],
  ["lily", "rembrandt", "emmaus", "piero", "apples", "rothko"],
];
/** 벽 안에서 베어 물 곳과 크기(벽 높이의 몇 배) */
const bites = [
  { x: 1, y: 0.16, r: 0.3 },
  { x: 0.1, y: 0.95, r: 0.34 },
  { x: 0.62, y: 0.56, r: 0.36 },
];
const crumbs = ["#1f4e8c", "#f0260f", "#ffe14a", "#7a2e1d", "#2f7d5b", "#fff", "#10293a", "#f49ac1"];

/** 둥근 자국 둘레에 이빨 자국을 두른다 */
function Bite({ at: [x, y], r }: { at: Size; r: number }) {
  return (
    <>
      <circle cx={cut(x)} cy={cut(y)} r={cut(r)} />
      {Array.from({ length: 13 }, (_, i) => {
        const turn = (i / 13) * Math.PI * 2;
        return <circle key={i} cx={cut(x + Math.cos(turn) * r * 0.95)} cy={cut(y + Math.sin(turn) * r * 0.95)} r={cut(r * 0.22)} />;
      })}
    </>
  );
}

export function ArtWall({ bitten, area: [W, H] }: { /** 지금까지 베어 문 수 */ bitten: number; area: Size }) {
  return (
    <div className="artwall" data-bitten={bitten || undefined} aria-hidden="true">
      <div className="columns">
        {columns.map((column, i) => (
          <div key={i} style={vars({ "--i": i })}>
            {[...column, ...column].map((id, n) => (
              <Image key={n} src={arts[id].src} width={arts[id].width} height={arts[id].height} alt="" sizes="(orientation: portrait) 30vw, 17vw" loading="eager" />
            ))}
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {bites.map(({ x, y, r }, i) => (
          <g key={i} data-on={i < bitten || undefined} style={{ transformOrigin: `${cut(x * W)}px ${cut(y * H)}px` }}>
            <Bite at={[x * W, y * H]} r={r * H} />
          </g>
        ))}
      </svg>
      {bites.map(({ x, y }, i) => (
        <span key={i} className="crumbs" data-on={i < bitten || undefined} style={{ left: `${Math.min(90, x * 100)}%`, top: `${y * 100}%` }}>
          {crumbs.map((color, n) => (
            <i key={color} style={vars({ background: color, "--x": cut(Math.cos(n * 2.4 + i)), "--n": n })} />
          ))}
        </span>
      ))}
    </div>
  );
}

/* ── 둘째 화면: 엽서 → 미술관 입장권 → 왜? → (계보도) → 일정표와 "미쳤다!" → 갸웃 ── */

type Card = { src: string; x: number; y: number; turn: number; phone: Size; tall?: true };
/** 다 아는 런던과 파리. x, y는 가로 화면, phone은 세로 화면(위 런던, 아래 파리)에서 가운데가 놓일 곳 */
const cards: Card[] = [
  { src: "london-big-ben", x: 11, y: 62, turn: -8, phone: [20, 31], tall: true },
  { src: "london-eye-red-bus", x: 33, y: 47, turn: 5, phone: [63, 24] },
  { src: "london-tower-bridge", x: 32, y: 80, turn: -4, phone: [68, 39] },
  { src: "paris-eiffel-night", x: 64, y: 48, turn: -6, phone: [28, 73] },
  { src: "paris-arc-de-triomphe", x: 86, y: 58, turn: 6, phone: [72, 75] },
  { src: "paris-notre-dame-seine", x: 66, y: 81, turn: 4, phone: [49, 88] },
];
/** 그 위로 쏟아지는 미술관. 날짜는 투어 일정을 따른다 */
const tickets: (Card & { at: Museum })[] = [
  { src: "national-gallery-london-facade", at: "ng", x: 18, y: 28, turn: 4, phone: [27, 15] },
  { src: "louvre-pyramid-courtyard", at: "louvre", x: 81, y: 28, turn: -4, phone: [73, 52] },
  { src: "tate-modern-turbine-hall", at: "modern", x: 20, y: 73, turn: -5, phone: [73, 20] },
  { src: "orsay-clock", at: "orsay", x: 80, y: 74, turn: 5, phone: [27, 73] },
  { src: "wallace-collection-great-gallery", at: "wallace", x: 43, y: 48, turn: -2, phone: [27, 43] },
  { src: "orangerie-oval-room", at: "orangerie", x: 60, y: 56, turn: 3, phone: [73, 84] },
];
const photo = (name: string) => `/photos/londonparis-tour/${name}.jpg`;

/** 여행에서 미술관에 가는 날들 */
const days = [2, 3, 4, 5, 6, 7].map((day) => {
  const list = Object.values(museums).filter((museum) => museum.day === day);
  return { day, city: list[0].city, names: list.map(({ name }) => name).join(", ") };
});

type Face = { art: ArtId; crop: [x: number, y: number, side: number] };
const experts: Face[] = [
  { art: "holbein", crop: [0.24, 0.155, 0.25] },
  { art: "holbein", crop: [0.815, 0.165, 0.25] },
];
const beginners: Face[] = [
  { art: "mona", crop: [0.48, 0.24, 0.56] },
  { art: "ear", crop: [0.5, 0.36, 0.86] },
  { art: "rembrandt", crop: [0.47, 0.29, 0.52] },
];
const Faces = ({ list, name, on, say }: { list: Face[]; name: string; on: boolean; say: (i: number) => string }) => (
  <ul className={`faces ${name}`} data-on={on || undefined}>
    {list.map(({ art, crop }, i) => (
      <li key={i} style={vars({ "--i": i })}>
        <span>
          <Crop image={arts[art]} crop={crop} sizes="(orientation: portrait) 90vw, 50vw" />
        </span>
        {say(i) && <b key={say(i)}>{say(i)}</b>}
      </li>
    ))}
  </ul>
);

/** 계보도 위를 덮는 장면들. step은 beats의 "open-2" marks 가운데 지금까지 나온 수 */
export default function Opening({ step }: { step: number }) {
  const on = (from: number, until = 99) => (step >= from && step < until) || undefined;
  return (
    <div className="opening" aria-hidden="true">
      <div className="scene cities" data-on={on(0, 6)}>
        <h2>런던</h2>
        <h2>파리</h2>
        {cards.map(({ src, x, y, turn, phone, tall }, i) => (
          <figure key={src} className="postcard" data-tall={tall} data-on={on(i < 3 ? 1 : 2)} style={vars({ "--x": x, "--y": y, "--px": phone[0], "--py": phone[1], "--turn": `${turn}deg`, "--i": i % 3 })}>
            <Image src={photo(src)} alt="" width={966} height={tall ? 1447 : 645} sizes="30vw" loading="eager" />
          </figure>
        ))}
        {tickets.map(({ src, at, x, y, turn, phone }, i) => (
          <figure key={src} className="postcard ticket" data-on={on(3)} style={vars({ "--x": x, "--y": y, "--px": phone[0], "--py": phone[1], "--turn": `${turn}deg`, "--i": i })}>
            <Image src={photo(src)} alt="" width={966} height={645} sizes="40vw" loading="eager" />
            <figcaption>
              <b>{museums[at].day}일차</b> {museums[at].name}
            </figcaption>
          </figure>
        ))}
        <div className="why" data-on={on(4)}>
          <b>왜?</b>
          <b data-on={on(5)}>그 정도야?</b>
        </div>
      </div>
      <div className="scene people" data-on={on(10)} data-look={on(13) ? "new" : "old"} data-last={on(15)}>
        <div className="plan" data-on={on(11, 15)}>
          <h2>런던·파리 아트 투어</h2>
          <p>7박 9일</p>
          <ol>
            {days.map(({ day, city, names }, i) => (
              <li key={day} style={vars({ "--i": i })}>
                <b>{day}일차</b>
                <i data-city={city}>{city}</i>
                <span>{names}</span>
              </li>
            ))}
          </ol>
        </div>
        <Faces list={experts} name="experts" on={step >= 10 && step < 13} say={(i) => (step < 12 ? "" : i ? "미쳤다!" : "와…")} />
        <Faces list={beginners} name="beginners" on={step >= 13} say={() => (step < 14 ? "" : step < 15 ? "?" : "!")} />
      </div>
    </div>
  );
}
