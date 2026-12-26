"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { extras, type Extra } from "@/data/talk";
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
    const spots = [...cue.cues.flatMap(({ from, until }) => [from, until]), cue.tears].filter((spot) => spot?.[0] === line) as Spot[];
    const timers = spots.map(([, part]) => setTimeout(() => setBeat((now) => (now.key === key && now.part > part ? now : { key, part })), Math.max(0, (part - read.current.part) * pace * 1000 - EARLY)));
    return () => {
      timers.forEach(clearTimeout);
      if (pace) read.current.part += (Date.now() - start) / 1000 / pace;
    };
  }, [cue, key, line, pace, paused]);
  const part = beat.key === key ? beat.part : -1;
  return (spot?: Spot) => Boolean(spot) && (line > spot![0] || (line === spot![0] && part >= spot![1]));
}

/** 세로 화면에서는 그림 아래 설명 자리로 옮긴다 */
const place = ({ at: [x, y, w, h] }: Extra, phone: boolean) => (phone && x === 84.5 ? [y === 50 ? 50 : y < 50 ? 27 : 73, 78, y === 50 ? 62 : 42, 27] : phone && h < 100 ? [x, y, w, Math.min(h, 45)] : [x, y, w, h]);

/** 말하는 중간에 들어왔다 나가는 자료 그림들. 미리 받아 두려고 나오기 전에도 그려 둔다 */
export default function Extras({ id, on, phone }: { id: string; on: boolean[]; phone: boolean }) {
  return extras[id].map((extra, i) => {
    const { src, width, height, title, credit, from, look = "card" } = extra;
    const [x, y, w, h] = place(extra, phone);
    return (
      <figure key={extra.say} className="extra" data-look={look} data-from={from} data-on={on[i] || undefined} aria-hidden={!on[i]} style={{ left: `${x}%`, top: `${y}%`, "--w": w, "--h": h, "--ratio": width / height, "--i": i } as CSSProperties}>
        <div>
          <Image src={src} alt={title ?? ""} width={width} height={height} unoptimized loading="eager" />
          {title && (
            <figcaption>
              {title}
              {credit && <small>{credit}</small>}
            </figcaption>
          )}
        </div>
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
