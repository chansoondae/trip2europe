"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { eras } from "@/data/arthistory";
import { length, lines } from "@/data/reel";
import { arts, type ArtId } from "@/data/talk";

/* 모든 움직임은 소리의 지금 시각 t(초)로만 정한다. 어디로 건너뛰어도 그 순간의 화면이 똑같이 나온다 */

const u = (value: number) => `calc(${value.toFixed(2)} * var(--u))`;
const at = Object.fromEntries(Object.entries(lines).map(([name, [start]]) => [name, start])) as Record<keyof typeof lines, number>;
const end = (name: keyof typeof lines) => lines[name][1];
/** from부터 span초 동안 0에서 1로 부드럽게 */
const ease = (t: number, from: number, span = 0.6) => {
  const x = Math.min(1, Math.max(0, (t - from) / span));
  return 1 - (1 - x) ** 3;
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** 그림의 어디를(가로, 세로 0~1) 얼마나 넓게(그림 폭의 몇 배) 보여 줄지 */
type Look = [x: number, y: number, wide: number];
type Key = [from: number, look: Look, span?: number];
const lookAt = (t: number, first: Look, keys: Key[]) => keys.reduce<Look>((now, [from, to, span = 0.8]) => { const k = ease(t, from, span); return [0, 1, 2].map((i) => mix(now[i], to[i], k)) as Look; }, first);

type Ring = { at: [number, number]; r: [number, number]; from: number };
function Art({ id, src, size, t, look: [x, y, wide], top = 0, tall = 1400, rings = [], dim = 0, children }: { id: ArtId; /** 움직이는 부분을 뺀 배경 */ src?: string; /** src의 크기가 원래 그림과 다를 때 */ size?: [number, number]; t: number; look: Look; top?: number; tall?: number; rings?: Ring[]; dim?: number; children?: ReactNode }) {
  const { title, by } = arts[id];
  const [width, height] = size ?? [arts[id].width, arts[id].height];
  const W = 1080 / wide;
  const H = (W * height) / width;
  const place = (center: number, size: number, room: number) => (size < room ? (room - size) / 2 : Math.min(0, Math.max(room - size, room / 2 - center * size)));
  return (
    <div className="art" style={{ top: u(top), height: u(tall) }}>
      <div style={{ left: u(place(x, W, 1080)), top: u(place(y, H, tall)), width: u(W), height: u(H) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src ?? arts[id].src} alt={`${by}의 ${title}`} style={{ filter: dim ? `brightness(${1 - dim})` : undefined }} />
        {children}
        <svg className="pen" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          {rings.map(({ at: [cx, cy], r: [rx, ry], from }) => {
            const k = ease(t, from, 0.5);
            return k > 0 && [18, 9].map((pen) => <ellipse key={`${from}-${pen}`} cx={cx * W} cy={cy * H} rx={rx * W} ry={ry * H} pathLength={1} strokeDasharray={`${k} 2`} strokeWidth={pen} stroke={pen === 18 ? "rgb(0 0 0 / .45)" : "#ffe14a"} />);
          })}
        </svg>
      </div>
    </div>
  );
}

/** 말에 맞춰 튀어나오는 큰 글씨. 끝나는 때가 되면 사라진다 */
function Big({ t, from, until = 999, top = 236, size, children }: { t: number; from: number; until?: number; top?: number; size?: number; children: string }) {
  if (t < from || t >= until) return null;
  const k = ease(t, from, 0.22);
  return (
    <h2 style={{ top: u(top), fontSize: size && u(size), transform: `scale(${mix(1.25, 1, k)})`, opacity: k }}>
      {children.split("\n").map((row) => <span key={row}>{row}</span>)}
    </h2>
  );
}
const Chip = ({ id }: { id: ArtId }) => <p className="chip">{arts[id].by}, {arts[id].title}</p>;

/** 옆에서 봐야 보이는 해골. 0이면 그림 속 길게 늘어난 모습, 1이면 바로 선 모습 */
function Skull({ look: [x, y, wide], open }: { look: Look; open: number }) {
  const W = 1080 / wide;
  const H = (W * arts.holbein.height) / arts.holbein.width;
  const [cx, cy] = [540 - Math.min(0, Math.max(1080 - W, 540 - x * W)), 900 - Math.min(0, Math.max(1400 - H, 700 - y * H))];
  const w = mix(W * 0.603, 620, open);
  const h = mix((W * 0.603) / 4.878, 838, open);
  return (
    <div className="skull" style={{ left: u(mix(W * 0.4625, cx, open) - w / 2), top: u(mix(H * 0.8835, cy, open) - h / 2), width: u(w), height: u(h), transform: `rotate(${mix(-25.43, 0, open)}deg)`, opacity: Math.min(1, open * 8), boxShadow: open < 0.9 ? "none" : undefined }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/talk/skull.jpg" alt="" />
    </div>
  );
}

const quiz = end("die2") + 0.12;
const mona = end("man2") + 0.15;
const face = end("brain2") + 0.12;
const year = end("paint2") + 0.12;
const pool = end("urinal") + 0.2;
const trailer = end("weeks2") + 0.2;
const last = end("before4") + 0.15;
const tiles: ArtId[] = ["sunflowers", "mona", "ear", "swing", "liberty", "lily", "arnolfini", "emmaus", "weeping", "raphael", "rembrandt", "manet"];

function Tiles({ t, dim }: { t: number; dim: number }) {
  return (
    <div className="tiles" style={{ filter: `brightness(${dim})`, transform: `translateY(${u(-t * 14)}) scale(1.04)` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {tiles.map((id) => <img key={id} src={arts[id].src} alt="" style={{ objectPosition: "50% 25%" }} />)}
    </div>
  );
}

type Scene = { from: number; era: string; draw: (t: number) => ReactNode };
const scenes: Scene[] = [
  {
    from: 0, era: "flanders",
    draw: (t) => {
      const look = lookAt(t, [0.455, 0.95, 0.64], [[0.1, [0.455, 0.95, 0.54], 1.1]]);
      const open = ease(t, at.skull - 0.15, 0.55) - ease(t, at.side2, 0.6) + ease(t, at.die - 0.1, 0.5);
      return (
        <>
          <Art id="holbein" t={t} look={look} dim={open * 0.72} rings={t < at.skull - 0.15 ? [{ at: [0.46, 0.88], r: [0.24, 0.115], from: -1 }] : []}>
            <Skull look={look} open={open} />
          </Art>
          <Big t={t} from={-1} until={at.skull - 0.05}>{"이 얼룩,\n뭐로 보이세요?"}</Big>
          <Big t={t} from={at.skull} until={at.side2}>해골!</Big>
          <Big t={t} from={at.side2} until={at.die}>일부러 쭈욱</Big>
          <Big t={t} from={at.die2}>누구나 죽는다</Big>
          {t >= at.skull && <Chip id="holbein" />}
        </>
      );
    },
  },
  {
    from: quiz, era: "rococo",
    draw: (t) => (
      <>
        <Art id="swing" src="/talk/swing-bg.jpg" t={t} look={lookAt(t, [0.5, 0.5, 0.98], [[at.shoe - 0.1, [0.25, 0.53, 0.48]], [at.lover, [0.2, 0.8, 0.52]], [at.man, [0.84, 0.75, 0.5]], [at.man2 - 0.1, [0.86, 0.73, 0.3], 0.4]])} rings={[{ at: [0.225, 0.54], r: [0.045, 0.036], from: at.shoe }, { at: [0.17, 0.82], r: [0.14, 0.085], from: at.lover2 }, { at: [0.85, 0.735], r: [0.075, 0.05], from: at.man + 0.7 }]}>
          <div className="piece" style={{ left: "23.962%", top: "44%", width: "52.023%", height: "36%", transformOrigin: "77% -52.8%", transform: `rotate(${(Math.sin((t - quiz) * 1.6) * 4.5).toFixed(3)}deg)` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/talk/swing-piece.webp" alt="" />
          </div>
        </Art>
        <Big t={t} from={quiz} until={at.shoe}>{"날아간 신발\n찾아보세요"}</Big>
        <Big t={t} from={at.shoe} until={at.lover}>찾았다!</Big>
        <Big t={t} from={at.lover2} until={at.man}>몰래 온 애인</Big>
        <Big t={t} from={at.man2}>아무것도 모름</Big>
        <Chip id="swing" />
      </>
    ),
  },
  {
    from: mona, era: "florence",
    draw: (t) => (
      <>
        <Art id="mona" t={t} look={lookAt(t, [0.47, 0.2, 0.66], [[mona, [0.47, 0.2, 0.6], 0.6], [at.lips + 0.1, [0.455, 0.305, 0.27], 0.9], [at.noanswer, [0.46, 0.25, 0.44], 1.2], [at.brain2, [0.46, 0.24, 0.5], 2]])} />
        <Big t={t} from={mona} until={at.noline} top={1020}>{"웃는 걸까,\n아닐까?"}</Big>
        <Big t={t} from={at.noline} until={at.noanswer} top={1150}>선이 없다</Big>
        <Big t={t} from={at.noanswer} top={1020}>{"정답을\n안 그렸다"}</Big>
        <Chip id="mona" />
      </>
    ),
  },
  {
    from: face, era: "baroque",
    draw: (t) => (
      <>
        <Art id="rembrandt" t={t} look={lookAt(t, [0.47, 0.3, 0.72], [[face + 0.1, [0.46, 0.27, 0.36], 3]])} />
        <Big t={t} from={at.paint2} top={1020}>{"물감이 그대로\n주름"}</Big>
        <Chip id="rembrandt" />
      </>
    ),
  },
  {
    from: year, era: "surrealism",
    draw: (t) => (
      <>
        {t >= at.this && <Art id="duchamp" t={t} look={lookAt(t, [0.52, 0.5, 0.74], [[at.this, [0.5, 0.5, 0.8], 0.3], [at.urinal - 0.05, [0.5, 0.56, 0.62], 0.4]])} top={520} tall={880} />}
        <Big t={t} from={year} until={at.this} top={620} size={230}>1917년</Big>
        <Big t={t} from={at.this} until={at.urinal}>{"미술관에\n이게?"}</Big>
        <Big t={t} from={at.urinal} size={200}>변기!</Big>
        {t >= at.this && <Chip id="duchamp" />}
      </>
    ),
  },
  {
    from: pool, era: "contemporary",
    draw: (t) => (
      <>
        <Art id="hockney" t={t} look={lookAt(t, [0.48, 0.48, 0.6], [[at.splash, [0.49, 0.62, 0.42], 1.2], [at.weeks, [0.48, 0.48, 0.58], 2.4]])} top={420} tall={980} rings={[{ at: [0.49, 0.63], r: [0.09, 0.13], from: at.splash + 0.2 }]} />
        <Big t={t} from={at.seconds} until={at.weeks2} size={170}>딱 2초를</Big>
        <Big t={t} from={at.weeks2} size={170}>2주 동안</Big>
        <Chip id="hockney" />
      </>
    ),
  },
  {
    from: trailer, era: "gothic",
    draw: (t) => {
      const skull: Look = [0.455, 0.95, 0.54];
      return t < at.before ? (
        <>
          <div className="art" style={{ top: 0, height: u(1400) }}><Tiles t={t - trailer} dim={0.55} /></div>
          <Big t={t} from={trailer + 0.1} top={560}>{"여기까지는\n예고편"}</Big>
        </>
      ) : t < at.before2 ? <Art id="mona" t={t} look={[0.455, 0.3, mix(0.34, 0.28, (t - at.before) / 1.3)]} />
      : t < at.before3 ? <Art id="holbein" t={t} look={skull} dim={0.72}><Skull look={skull} open={ease(t, at.before2, 0.4)} /></Art>
      : t < at.before4 ? <Art id="rembrandt" t={t} look={[0.46, 0.27, mix(0.42, 0.36, (t - at.before3) / 1.6)]} />
      : (
        <>
          <Art id="lily" src="/photos/londonparis-tour/orangerie-monet-water-lilies-visitors.jpg" size={[966, 645]} t={t} look={[0.5, 0.5, mix(1, 0.92, (t - at.before4) / 2)]} top={520} tall={720} />
          <Big t={t} from={at.before4}>{"진짜는\n그 앞에서"}</Big>
        </>
      );
    },
  },
  {
    from: last, era: "gothic",
    draw: (t) => (
      <>
        <div className="art" style={{ top: 0, height: u(720) }}><Tiles t={t - last} dim={1} /></div>
        <div className="end">
          <h2>{["유럽 아트 투어", "미리 보기"].map((row) => <span key={row}>{row}</span>)}</h2>
          <p>조토에서 호크니까지, 30분 강연</p>
          <p>europearttour.com</p>
        </div>
      </>
    ),
  },
];

/** 카페에 달린 실제 댓글. 글은 그대로 두고 별명은 첫 글자만 보인다. left, bottom은 쌓이는 자리 */
type Said = { from: number; name: string; text: string; left?: number; bottom?: number };
const chats: Said[] = [
  { from: at.die + 0.2, name: "노", text: "와우!!!!" },
  { from: at.die2 - 0.1, name: "리", text: "대박! 감사합니다." },
  { from: at.lover2 + 0.7, name: "우", text: "ㅎㅎㅎ" },
  { from: at.this + 0.55, name: "느", text: "대~~~~~~~~~~~박", left: 550, bottom: 450 },
  { from: at.weeks2 + 0.5, name: "폴", text: "우와!!! 역시 아프의 일타강사~" },
  { from: at.withme + 1.7, name: "파", text: "앜 오프라인에서 뵙고 싶은데요 ㅋㅋㅋㅋㅋ", bottom: 690 },
  { from: at.withme + 3.1, name: "하", text: "글 보자마자 남편이 먼데? 하더니 같이 재밌게 잘 들었습니다^^", bottom: 690 },
];
const stay = 3.2;
const paints = ["#0b74a6", "#c8102e", "#1f5140", "#8c2420", "#3a2a63", "#b4551d"];
const chatEnd = (from: number) => (from > at.withme ? 99 : Math.min(from + stay, ...[mona, pool].filter((cut) => cut > from)));

function Chats({ t }: { t: number }) {
  const on = chats.filter(({ from }) => t >= from && t < chatEnd(from));
  return on.map(({ from, name, text, left = 60, bottom = 1296 }, i) => {
    const k = ease(t, from, 0.3);
    // 새 댓글이 오면 앞의 것이 한 칸 올라간다
    const lift = on.slice(i + 1).reduce((sum, next) => sum + ease(t, next.from, 0.3) * (next.text.length > 26 ? 172 : 124), 0);
    return (
      <div key={from} className="chat" style={{ left: u(left), top: u(bottom), transform: `translateY(calc(-100% + ${u((1 - k) * 60 - lift)}))`, opacity: k * (1 - ease(t, chatEnd(from) - 0.25, 0.25)) }}>
        <i style={{ background: paints[name.charCodeAt(0) % paints.length] }}>{name}</i>
        <p>
          <small>{name}** · 아트프렌즈 카페</small>
          {text}
        </p>
      </div>
    );
  });
}

export default function Reel() {
  const audio = useRef<HTMLAudioElement>(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    let next = requestAnimationFrame(function step() {
      setT(audio.current?.currentTime ?? 0);
      next = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(next);
  }, [playing]);
  const toggle = () => (audio.current?.paused ? audio.current.play().catch(() => {}) : audio.current?.pause());
  const now = scenes.findLastIndex(({ from }) => t >= from);
  // 다음 장면이 아래에서 밀고 올라온다
  const come = now ? ease(t, scenes[now].from, 0.28) : 1;
  const said = Object.entries(lines).findLast(([, [start]]) => t >= start - 0.05)?.[1];
  return (
    <main className="reel-room">
      <div className="reel" onClick={toggle}>
        {scenes.map(({ from, era, draw }, i) => {
          if (i !== now && !(i === now - 1 && come < 1)) return null;
          const { wall, ink } = eras.find(({ id }) => id === era)!;
          return (
            <section key={from} style={{ "--wall": wall, "--ink": ink, transform: i === now && come < 1 ? `translateY(${((1 - come) * 100).toFixed(2)}%)` : undefined } as CSSProperties}>
              {draw(t)}
              {i === now && said && t < said[1] + 0.5 && said[0] >= from - 0.1 && <p className="line">{said[2]}</p>}
            </section>
          );
        })}
        <Chats t={t} />
        {!playing && (
          <button aria-label="재생">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </button>
        )}
      </div>
      <audio ref={audio} src="/talk/reel.m4a" preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onSeeked={(event) => setT(Math.min(length, event.currentTarget.currentTime))} />
    </main>
  );
}
