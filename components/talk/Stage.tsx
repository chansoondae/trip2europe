"use client";

import Image from "next/image";
import { Fragment, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import Crop from "@/components/Crop";
import Opening, { ArtWall } from "@/components/talk/Opening";
import Extras, { Tears, useReached } from "@/components/talk/Extras";
import { chart, chartLines, eras, museums } from "@/data/arthistory";
import { images } from "@/data/arthistory-images";
import { arts, extras, screens, type Art, type Mark, type Motion, type Shot } from "@/data/talk";
import type { Speech, Spot } from "@/lib/talk";

const wallOf = Object.fromEntries(eras.map((era) => [era.id, era]));
const order = Object.keys(screens);
/** 계보도에 걸린 그림 가운데 파리에 있는 것. 나머지는 런던에 있다 */
const inParis = ["a", "b", "h", "i", "j"];
const px = (value: number) => `${value.toFixed(1)}px`;

const onResize = (run: () => void) => {
  window.addEventListener("resize", run);
  return () => window.removeEventListener("resize", run);
};
/** 창 크기. 서버에서는 16:9로 둔다 */
function useWindow() {
  const size = useSyncExternalStore(onResize, () => `${window.innerWidth}x${window.innerHeight}`, () => "1600x900");
  return size.split("x").map(Number) as [number, number];
}

/** ==형광펜==과 __밑줄__ */
function Text({ children }: { children: string }) {
  return children.split(/(==.+?==|__.+?__)/).map((part, i): ReactNode => (part.startsWith("==") ? <mark key={i}>{part.slice(2, -2)}</mark> : part.startsWith("__") ? <u key={i}>{part.slice(2, -2)}</u> : <Fragment key={i}>{part}</Fragment>));
}

const Tick = () => (
  <svg className="tick" viewBox="0 0 24 24" aria-hidden="true">
    <path pathLength={1} d="M3 13l6 7L21 3" />
  </svg>
);

/** 기다리던 말이 나올 때까지 숨긴다. 자리는 비워 두어 글이 밀리지 않는다 */
type Wait = (i: number) => "wait" | "now" | undefined;
function Points({ points, wait }: { points: string[]; wait: Wait }) {
  return (
    <ul className="points">
      {points.map((point, i) => (
        <li key={point} data-beat={wait(i)} style={{ "--i": i } as CSSProperties}>
          {point.startsWith("✓ ") && <Tick />}
          <span>
            <Text>{point.replace("✓ ", "")}</Text>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** 손으로 그은 듯한 길. 좌표는 가로 1000 기준 */
function pathOf(mark: Mark, tall: number, pen: number) {
  const at = ([x, y]: [number, number]): [number, number] => [x * 10, (y / 100) * tall];
  if (mark.kind === "circle") {
    const [x, y] = at(mark.at);
    const [rx, ry] = at(mark.r);
    // 한 바퀴를 조금 넘겨 겹치게 그린다
    const spin = Array.from({ length: 72 }, (_, i) => {
      const turn = -2.2 + (i / 71) * 6.9;
      const wide = 1 + (i / 71) * 0.07;
      return `${(x + Math.cos(turn) * rx * wide).toFixed(1)} ${(y + Math.sin(turn) * ry * wide).toFixed(1)}`;
    });
    return `M${spin.join("L")}`;
  }
  if (mark.kind === "box") {
    const [x, y] = at(mark.at);
    const [w, h] = at(mark.size);
    return `M${x} ${y}h${w}v${h}h${-w}z`;
  }
  if (mark.kind === "line") {
    const dots = mark.points.map(at);
    if (!mark.curve || dots.length < 3) return `M${dots.map((dot) => dot.join(" ")).join("L")}`;
    return dots.slice(1).reduce((path, [x, y], i) => {
      const [before, from, after] = [dots[Math.max(0, i - 1)], dots[i], dots[Math.min(dots.length - 1, i + 2)]];
      return `${path}C${from[0] + (x - before[0]) / 6} ${from[1] + (y - before[1]) / 6} ${x - (after[0] - from[0]) / 6} ${y - (after[1] - from[1]) / 6} ${x} ${y}`;
    }, `M${dots[0].join(" ")}`);
  }
  const [x, y] = at(mark.at);
  if (mark.kind === "eye") return `M${x - pen * 7} ${y}Q${x} ${y - pen * 8} ${x + pen * 7} ${y}Q${x} ${y + pen * 8} ${x - pen * 7} ${y}M${x + pen * 1.7} ${y}a${pen * 1.7} ${pen * 1.7} 0 1 0 ${-pen * 3.4} 0a${pen * 1.7} ${pen * 1.7} 0 1 0 ${pen * 3.4} 0`;
  if (mark.kind === "check") return `M${x - pen * 3} ${y}l${pen * 2.4} ${pen * 3}l${pen * 4.6} ${-pen * 7}`;
  return `M${x - pen * 3} ${y - pen * 4}c0 ${-pen * 5} ${pen * 7} ${-pen * 5} ${pen * 7} 0c0 ${pen * 3} ${-pen * 3.5} ${pen * 3} ${-pen * 3.5} ${pen * 6.5}m0 ${pen * 3.4}v${pen * 0.3}`;
}
function headOf(mark: Mark, tall: number, pen: number) {
  if (mark.kind !== "line" || !mark.arrow) return;
  const [[ax, ay], [bx, by]] = mark.points.slice(-2).map(([x, y]) => [x * 10, (y / 100) * tall]);
  const angle = Math.atan2(by - ay, bx - ax);
  const wing = (turn: number) => `${(bx - Math.cos(angle + turn) * pen * 5).toFixed(1)} ${(by - Math.sin(angle + turn) * pen * 5).toFixed(1)}`;
  return `M${wing(0.55)}L${bx} ${by}L${wing(-0.55)}`;
}

function Moving({ motion }: { motion: Motion }) {
  if (motion === "swing" || motion === "basket")
    return (
      <>
        <Image src={`/talk/${motion}-bg.jpg`} alt="" fill unoptimized />
        <span className={motion}>
          <Image src={`/talk/${motion}-piece.webp`} alt="" fill unoptimized />
        </span>
      </>
    );
  if (motion === "skull" || motion === "skull-open")
    return (
      <span className="skull" data-open={motion === "skull-open" || undefined}>
        <Image src="/talk/skull.jpg" alt="" fill unoptimized />
      </span>
    );
  if (motion === "steam") return <span className="steam">{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</span>;
  if (motion === "weep") return <span className="weep">{[0, 1, 2, 3].map((i) => <i key={i} />)}</span>;
  return motion === "beam" ? <span className="beam" /> : null;
}

/** 이 화면에 보일 표시. keep이면 앞 화면의 것도 흐리게 남긴다 */
function marksOf(id: string, side?: 0 | 1): { mark: Mark; key: string; old: boolean }[] {
  const screen = screens[id];
  const shot = "shot" in screen ? screen.shot : "pair" in screen ? screen.pair[side ?? 0] : undefined;
  const before = shot?.keep ? marksOf(order[order.indexOf(id) - 1], side).map((item) => ({ ...item, old: true })) : [];
  return [...before, ...(shot?.marks ?? []).map((mark, i) => ({ mark, key: `${id}-${i}`, old: false }))];
}

function Picture({ id, shot, side, wait, area: [W, H] }: { id: string; shot: Shot; side?: 0 | 1; wait: Wait; area: [number, number] }) {
  const art: Art = arts[shot.art];
  const [x, y, zoom] = shot.cam ?? [50, 50, 1];
  const fit = Math.min((W * 0.94) / art.width, (H * 0.92) / art.height);
  const [w, h] = [art.width * fit, art.height * fit];
  // 다가갈 때 그림 밖 벽이 되도록 덜 보이게 붙든다
  const place = (center: number, size: number, room: number) => (size * zoom <= room ? (room - size * zoom) / 2 : Math.min(0, Math.max(room - size * zoom, room / 2 - (center / 100) * size * zoom)));
  const tall = (1000 * art.height) / art.width;
  const pen = Math.max(3.5, W * 0.0042) / ((w / 1000) * zoom);
  return (
    <div className="picture" style={{ width: px(W), height: px(H) }}>
      <div className="moving" data-slow={shot.slow} style={{ width: px(w), height: px(h), transform: `translate(${px(place(x, w, W))}, ${px(place(y, h, H))}) scale(${zoom})` }}>
        <div className="canvas" data-motion={shot.motion}>
          <Image className="base" src={art.src} alt={`${art.by}의 ${art.title}`} fill unoptimized />
          {shot.motion && <Moving motion={shot.motion} />}
          <svg viewBox={`0 0 1000 ${tall.toFixed(1)}`} aria-hidden="true" className={art.red && "red"}>
            {marksOf(id, side).map(({ mark, key, old }, i) => (
              <g key={key} className={old ? "old" : undefined} data-beat={old ? undefined : wait(i)} style={{ "--i": i } as CSSProperties}>
                {[pen * 2, pen].map((width, layer) => (
                  <path key={layer} pathLength={1} d={pathOf(mark, tall, pen)} strokeWidth={width} />
                ))}
                {headOf(mark, tall, pen) && <path className="head" d={headOf(mark, tall, pen)} strokeWidth={pen} />}
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

function Label({ art }: { art: Art }) {
  return (
    <header className="label">
      <h2>{art.title}</h2>
      <p>
        {art.by}, {art.year}
      </p>
      {art.at && (
        <p className="place">
          {museums[art.at].city} {museums[art.at].name}
        </p>
      )}
    </header>
  );
}

function Map({ on, hot: fixed = [], cam = [50, 50, 1], note, trail = [], step = 0, wait, area: [W, H] }: { /** 계보도를 덮은 장면이 어디까지 왔는지 */ step?: number; on: string[] | "all"; hot?: string[]; cam?: [number, number, number]; note?: string; trail?: string[]; wait: Wait; area: [number, number] }) {
  const at = Object.fromEntries(chart.map((stop) => [stop.id, stop]));
  // 지금까지 내려온 구간 수. 지나온 사조는 켜진 채로 남는다
  const legs = trail.slice(1).filter((_, i) => wait(i + 2) === "now").length;
  const hot = trail.length ? trail.filter((_, i) => (i === 0 ? wait(0) : i <= legs || (i === trail.length - 1 && wait(1) === "now"))) : fixed;
  const dot = (id: string) => [(at[id].x / 100) * W, (at[id].y / 100) * H * 0.948];
  const lit = (stop: string) => on === "all" || on.includes(stop);
  const [x, y] = cam;
  // 세로 화면에서 다가가면 양옆의 불 켜진 사조가 잘린다
  const zoom = W < H && hot.length > 1 ? 1 : cam[2];
  const shift = (center: number) => Math.min(0, Math.max(100 - 100 * zoom, 50 - center * zoom));
  return (
    <div className="tree" data-hop={step > 6 || undefined}>
      <div className="ground" style={{ transform: `translate(${shift(x)}%, ${shift(y)}%) scale(${zoom})` }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {chartLines.map(([from, to, against], i) => (
            <line key={from + to} x1={at[from].x} y1={at[from].y} x2={at[to].x} y2={at[to].y} className={[lit(from) && lit(to) ? "on" : "", against ? "against" : "", on !== "all" && hot.includes(to) && (hot.length < 3 || hot.includes(from)) ? "new" : ""].join(" ")} style={{ "--i": i } as CSSProperties} />
          ))}
        </svg>
        {trail.length > 0 && (
          <svg className="trail" viewBox={`0 0 ${W} ${H * 0.948}`} aria-hidden="true">
            {trail.slice(1).map((id, i) => (
              <path key={id} pathLength={1} d={`M${dot(trail[i]).join(" ")}L${dot(id).join(" ")}`} data-on={i < legs || undefined} />
            ))}
            <circle r={H * 0.016} data-on={legs > 0 || undefined} style={{ transform: `translate(${dot(trail[legs]).map((value) => `${value}px`).join(",")})` }} />
          </svg>
        )}
        {chart.map(({ id, era, label, year, x, y, image, crop }, i) => (
          <div key={id} className={["stop", image ? "" : "out", lit(id) ? "on" : "", hot.length || trail.length ? (hot.includes(id) ? "hot" : "calm") : ""].join(" ")} style={{ left: `${x}%`, top: `${y}%`, background: era && wallOf[era].wall, color: era && wallOf[era].ink, "--i": i } as CSSProperties}>
            {image && crop && <Crop image={images[image]} crop={crop} />}
            <span>
              <b>{label}</b>
              {year}
            </span>
            {image && step > (inParis.includes(id) ? 8 : 7) && <em data-city={inParis.includes(id) ? "파리" : "런던"}>{inParis.includes(id) ? "파리" : "런던"}</em>}
          </div>
        ))}
      </div>
      {note && <p className="note">{note}</p>}
    </div>
  );
}

/** 강연 화면 하나. line과 pace는 지금 읽는 자막과 읽는 시간(초)이다. caption이면 아래에 자막 자리를 비우고 그만큼 낮게 그린다 */
export default function Stage({ cue, line, pace, paused = false, caption }: { cue: Speech; line: number; pace: number; paused?: boolean; caption?: boolean }) {
  const { id, cues, tears } = cue;
  const reached = useReached(cue, line, pace, paused);
  const on = cues.map(({ from, until }) => reached(from) && !reached(until));
  const [W, full] = useWindow();
  const phone = W < full;
  const H = caption ? full * (phone ? 0.8 : 0.84) : full;
  const beat = (spots: (Spot | null)[]): Wait => (i) => (spots[i] ? (reached(spots[i]) ? "now" : "wait") : undefined);
  const [marks, points] = [beat(cue.marks), beat(cue.points)];
  const screen = screens[id];
  const step = cue.marks.filter((_, i) => marks(i) === "now").length;
  const era = wallOf[screen.wall];
  const style = { "--wall": era?.wall ?? "#fff", "--ink": era?.ink ?? "#10293a" } as CSSProperties;
  // 자료 그림이 설명 자리에 들어오면 설명 글이 비켜나고, 가운데 들어오면 뒤가 어두워진다
  const shown = (extras[id] ?? []).filter((_, i) => on[i]);
  const shade = shown.some((extra) => extra.shade);
  return (
    <div className="stage" data-wall={screen.wall} data-busy={shown.some(({ at }) => at[0] === 84.5) || undefined} style={style}>
      {"cover" in screen && (
        <div className="cover" key={screen.cover} data-cover={screen.cover}>
          {screen.cover === "open" && <ArtWall bitten={Math.max(0, step - 2)} area={phone ? [W, H * 0.54] : [W * 0.55, H]} />}
          <h1>
            조토<small>에서</small>
            <br />
            호크니<small>까지</small>
          </h1>
          {screen.cover === "open" ? (
            <p>
              <mark data-on={step > 0 || undefined}>30분</mark>에 보는 서양미술사 <mark data-on={step > 1 || undefined}>700년</mark>
            </p>
          ) : (
            <p>고맙습니다. 그림 앞에서 만나요.</p>
          )}
          <p className="brand">아트프렌즈 런던·파리 아트 투어</p>
        </div>
      )}
      {/* 장면에 덮여 있는 동안 그려 두고, 걷힐 때 새로 그려 네모가 하나씩 나타나게 한다 */}
      {"chart" in screen && <Map key={screen.opening && step < 6 ? "under" : "tree"} step={screen.opening ? step : 0} on={screen.chart} hot={screen.hot} cam={screen.cam} note={screen.note} trail={screen.trail} wait={marks} area={[W, H]} />}
      {"chart" in screen && screen.opening && <Opening step={step} />}
      {"board" in screen && (
        <div className="board" key={id} data-many={screen.board.length > 4 || undefined}>
          <h2>{screen.title}</h2>
          <ol>
            {screen.board.map((item, i) => item.startsWith("# ") ? (
              <li key={item} className="head" style={{ "--i": i } as CSSProperties}>{item.slice(2)}</li>
            ) : (
              <li key={item} data-beat={points(i)} style={{ "--i": i } as CSSProperties}>
                {screen.checked ? <Tick /> : <b>{i + 1}</b>}
                <span>
                  <Text>{item}</Text>
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
      {"shot" in screen && (
        <div className="single">
          <Picture key={screen.shot.art} id={id} shot={screen.shot} wait={marks} area={phone ? [W, H * 0.57] : [W * 0.69, H]} />
          <div className="side">
            <Label key={screen.shot.art} art={arts[screen.shot.art]} />
            <Points key={id} points={screen.points} wait={points} />
          </div>
        </div>
      )}
      {"pair" in screen && (
        <div className="pair">
          {screen.pair.map((shot, i) => (
            <div key={shot.art}>
              <Picture id={id} shot={shot} side={i as 0 | 1} wait={marks} area={[W / 2, H * (phone ? 0.64 : 0.72)]} />
              <Label art={arts[shot.art]} />
            </div>
          ))}
          <Points key={id} points={screen.points} wait={points} />
        </div>
      )}
      <div className="shade" data-on={shade || undefined} />
      {extras[id] && <Extras key={`${id}-extras`} id={id} on={on} seen={cues.map(({ stops = [] }) => stops.filter(reached).length)} phone={phone} area={[W, H]} />}
      {reached(tears) && <Tears />}
    </div>
  );
}
