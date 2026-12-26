"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CAFES, CAREER } from "@/components/Guide";
import { Zoomed } from "@/components/LondonParisMap";
import Voyage from "@/components/talk/Voyage";
import { extras, guidePhotos, type Extra } from "@/data/talk";
import type { Speech, Spot } from "@/lib/talk";

/** 말보다 조금 먼저 들어와야 말할 때 자리에 와 있다 */
const EARLY = 350;

/** 지금 읽는 말이 어디까지 왔는지 따라가며, 그 때가 지났는지 답한다. pace는 이 자막을 읽는 시간(초), paused면 그대로 기다린다 */
export function useReached(cue: Speech, line: number, pace: number, paused: boolean) {
  const key = `${cue.id}-${line}`;
  const [beat, setBeat] = useState({ key, part: -1 });
  // 이 자막을 어디까지 읽었는지. 멈췄다 이어 가면 남은 만큼만 기다린다
  const read = useRef({ key, part: 0 });
  useEffect(() => {
    if (read.current.key !== key) read.current = { key, part: 0 };
    if (paused) return;
    const start = Date.now();
    const spots = [...cue.cues.flatMap(({ from, until, stops = [] }) => [from, until, ...stops]), cue.tears, ...cue.marks, ...cue.points].filter((spot) => spot?.[0] === line) as Spot[];
    const timers = spots.map(([, part]) => setTimeout(() => setBeat((now) => (now.key === key && now.part > part ? now : { key, part })), Math.max(0, (part - read.current.part) * pace * 1000 - EARLY)));
    return () => {
      timers.forEach(clearTimeout);
      if (pace) read.current.part += (Date.now() - start) / 1000 / pace;
    };
  }, [cue, key, line, pace, paused]);
  const part = beat.key === key ? beat.part : -1;
  return (spot?: Spot | null) => Boolean(spot) && (line > spot![0] || (line === spot![0] && part >= spot![1]));
}

/** 세로 화면에서는 그림 아래 설명 자리로 옮긴다 */
const place = ({ at: [x, y, w, h] }: Extra, phone: boolean) => (phone && x === 84.5 ? [y === 50 ? 50 : y < 50 ? 27 : 73, 78, y === 50 ? 62 : 42, 27] : phone && h < 100 ? [x, y, w, Math.min(h, 45)] : [x, y, w, h]);

/** 투어 페이지의 가이드 소개를 멀리서도 읽히게 줄인 것 */
const GuideCard = () => (
  <div className="intro">
    <div>
      <h2>가이드 차가운순대</h2>
      <p>런던에서 2년 살았고, 지금은 미술 여행 모임 아트프렌즈를 운영합니다.</p>
      <dl>
        {CAREER.map(({ label, items }) => (
          <div key={label}>
            <dt>{label}</dt>
            {items.map((item) => (
              <dd key={item}>{item}</dd>
            ))}
          </div>
        ))}
        <div>
          <dt>카페</dt>
          <dd>{CAFES.map(({ name, members }) => `${name} ${members}`).join(", ")}</dd>
        </div>
      </dl>
      <p className="bye">고맙습니다. 그림 앞에서 만나요.</p>
      <p>europearttour.com/londonparis</p>
    </div>
    <ul>
      {guidePhotos.map(({ src, title }, i) => (
        <li key={src} style={{ "--i": i } as CSSProperties}>
          <Image src={src} alt="" width={800} height={800} unoptimized loading="eager" />
          {title}
        </li>
      ))}
    </ul>
  </div>
);

/** 음악 이야기를 할 때 그림 위로 떠오르는 음표 */
const Notes = () => (
  <div className="melody" aria-hidden="true">
    {[6, 52, 27, 64, 15, 41, 58, 33, 9, 48].map((x, i) => (
      <svg key={x} viewBox="0 0 40 40" style={{ left: `${x}%`, "--i": i, fill: ["#ffe14a", "#fff", "#7fd0ff"][i % 3] } as CSSProperties}>
        <path d={i % 2 ? "M14 5l20-3v25a6 5 0 1 1-4-4.7V11l-12 2v18a6 5 0 1 1-4-4.7z" : "M18 3h4c1 7 10 7 9 17c-2-5-5-6-9-6v17a7 5.5 0 1 1-4-5z"} />
      </svg>
    ))}
  </div>
);

/** 말하는 중간에 들어왔다 나가는 자료 그림들. 미리 받아 두려고 나오기 전에도 그려 둔다 */
export default function Extras({ id, on, seen, phone, area }: { id: string; on: boolean[]; /** 지도마다 지금까지 말한 곳의 수 */ seen: number[]; phone: boolean; area: [number, number] }) {
  return extras[id].map((extra, i) => {
    const { src, width, height, title, credit, from, map, ring, stops = [], look = map ? "map" : "card" } = extra;
    // 세로 화면에서 홀로 나오는 길쭉한 그림은 설명을 아래가 아니라 옆에 둔다
    const row = phone && extra.at[0] === 84.5 && extra.at[1] === 50 && width / height < 0.9 && (look === "card" || look === "cut");
    const [x, y, w, h] = row ? [50, 78.5, 48, 36] : place(extra, phone);
    return (
      <figure key={extra.say} className="extra" data-look={look} data-row={row || undefined} data-from={from} data-on={on[i] || undefined} aria-hidden={!on[i]} style={{ left: `${x}%`, top: `${y}%`, "--w": w, "--h": h, "--ratio": width / height, "--i": i } as CSSProperties}>
        {look === "guide" ? (
          <GuideCard />
        ) : look === "notes" ? (
          <Notes />
        ) : look === "voyage" ? (
          <Voyage seen={seen[i]} phone={phone} area={area} />
        ) : map ? (
          <div className="sightmap" inert>
            <Zoomed city={map} seen={stops.slice(0, seen[i]).map(([, name]) => name)} />
            <figcaption>{title}</figcaption>
          </div>
        ) : (
        <div>
          <Image src={src} alt={title ?? ""} width={width} height={height} unoptimized loading="eager" />
          {ring && <i className="ring" style={{ left: `${ring[0]}%`, marginTop: `${ring[1]}%`, width: `${ring[2]}%`, paddingTop: `${ring[3]}%` }} />}
          {title && (
            <figcaption>
              {title}
              {credit && <small>{credit}</small>}
            </figcaption>
          )}
        </div>
        )}
      </figure>
    );
  });
}

/** 눈물이 화면을 타고 흐른다 */
export const Tears = () => (
  <div className="tears" aria-hidden="true">
    {[14, 31, 46, 58, 73, 88].map((x, i) => (
      <i key={x} style={{ left: `${x}%`, "--i": i } as CSSProperties} />
    ))}
  </div>
);
