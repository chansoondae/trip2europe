"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import views from "@/data/londonparis-views.json";
import { type Point, place, projector, spanOf } from "@/lib/map-sheet";
import britishMuseum from "@/public/photos/londonparis-tour/british-museum-great-court.jpg";
import manetBar from "@/public/photos/londonparis-tour/courtauld-gallery-manet-bar-folies-bergere.jpg";
import londonBase from "@/public/photos/londonparis-tour/map-london.jpg";
import parisBase from "@/public/photos/londonparis-tour/map-paris.jpg";
import relief from "@/public/photos/londonparis-tour/map-london-paris.jpg";
import dufy from "@/public/photos/londonparis-tour/paris-modern-art-museum-dufy.jpg";
import notreDame from "@/public/photos/londonparis-tour/paris-notre-dame-facade.jpg";
import sacreCoeur from "@/public/photos/londonparis-tour/montmartre-sacre-coeur.jpg";
import serpentine from "@/public/photos/londonparis-tour/serpentine-zaha-hadid-extension.jpg";
import sunflowers from "@/public/photos/londonparis-tour/national-gallery-van-gogh-sunflowers.jpg";
import lilies from "@/public/photos/londonparis-tour/orangerie-monet-water-lilies-visitors.jpg";
import clock from "@/public/photos/londonparis-tour/orsay-clock.jpg";
import arc from "@/public/photos/londonparis-tour/paris-arc-de-triomphe.jpg";
import eiffel from "@/public/photos/londonparis-tour/paris-eiffel-night.jpg";
import louvre from "@/public/photos/londonparis-tour/louvre-pyramid-courtyard.jpg";
import hockney from "@/public/photos/londonparis-tour/tate-britain-hockney.jpg";
import rothko from "@/public/photos/londonparis-tour/tate-modern-rothko.jpg";
import swing from "@/public/photos/londonparis-tour/wallace-collection-fragonard-swing.jpg";

type Sight = {
  name: string;
  day: number;
  /** 실제 위치 */
  at: Point;
  /** 도시 지도에서 사진을 놓을 자리(1000칸) */
  spot: Point;
  /** 전체 지도에도 보일 곳이면 그 자리 */
  far?: Point;
  image: StaticImageData;
  focus?: string;
};
type City = { name: string; days: string; at: Point; base: StaticImageData; side: "left" | "right"; sights: Sight[]; waters: { name: string; at: Point }[] };

const CITIES: Record<keyof typeof views, City> = {
  london: {
    name: "런던",
    days: "1–4",
    at: [51.5085, -0.1285],
    base: londonBase,
    side: "right",
    sights: [
      { name: "영국박물관", day: 2, at: [51.5194, -0.127], spot: [370, 125], far: [470, 80], image: britishMuseum },
      { name: "내셔널 갤러리", day: 2, at: [51.5089, -0.1283], spot: [345, 660], far: [125, 180], image: sunflowers },
      { name: "테이트 브리튼", day: 3, at: [51.4911, -0.1278], spot: [640, 795], image: hockney },
      { name: "코톨드 갤러리", day: 3, at: [51.5117, -0.1174], spot: [690, 165], image: manetBar, focus: "62% 50%" },
      { name: "테이트 모던", day: 3, at: [51.5076, -0.0994], spot: [870, 680], far: [735, 115], image: rothko },
      { name: "서펜타인 갤러리", day: 4, at: [51.507, -0.1697], spot: [125, 640], image: serpentine, focus: "60% 50%" },
      { name: "월리스 컬렉션", day: 4, at: [51.5175, -0.153], spot: [125, 300], far: [130, 415], image: swing, focus: "50% 58%" },
    ],
    waters: [{ name: "템스강", at: [51.4975, -0.1228] }],
  },
  paris: {
    name: "파리",
    days: "4–8",
    at: [48.8611, 2.338],
    base: parisBase,
    side: "right",
    sights: [
      { name: "루브르 박물관", day: 5, at: [48.8611, 2.338], spot: [885, 350], far: [870, 520], image: louvre, focus: "50% 80%" },
      { name: "노트르담 대성당", day: 5, at: [48.853, 2.3499], spot: [880, 790], image: notreDame, focus: "50% 45%" },
      { name: "오르세미술관", day: 6, at: [48.86, 2.3266], spot: [645, 790], far: [650, 875], image: clock },
      { name: "파리 시립 현대미술관", day: 6, at: [48.8644, 2.2977], spot: [175, 560], image: dufy },
      { name: "에펠탑", day: 6, at: [48.8584, 2.2945], spot: [400, 790], far: [415, 830], image: eiffel, focus: "50% 45%" },
      { name: "오랑주리미술관", day: 7, at: [48.8638, 2.3227], spot: [590, 285], far: [880, 775], image: lilies, focus: "40% 70%" },
      { name: "개선문", day: 7, at: [48.8738, 2.295], spot: [320, 150], image: arc, focus: "56% 50%" },
      { name: "몽마르트", day: 7, at: [48.8867, 2.3431], spot: [745, 115], image: sacreCoeur },
    ],
    waters: [{ name: "센강", at: [48.8632, 2.3105] }],
  },
};
type Key = keyof typeof CITIES;
const KEYS = Object.keys(CITIES) as Key[];

/** 중심과 축척은 scripts/londonparis-map.mjs와 같아야 한다. */
const far = projector([50.2, 1.1], 0.024);
/** 유로스타가 지나는 곳. 세인트판크라스, 에브스플리트, 애슈퍼드, 터널 양 끝, 릴, 파리 북역 */
const rail = ([[51.531, -0.126], [51.443, 0.321], [51.143, 0.875], [51.097, 1.155], [50.922, 1.781], [50.62, 3.02], [49.85, 2.83], [48.881, 2.355]] as Point[]).map(far);
const TUNNEL = 3;
/** 점들을 부드럽게 잇는 곡선에서 from번째부터 to번째까지 */
function curve(from: number, to: number) {
  let d = `M${rail[from]}`;
  for (let i = from; i < to; i++) {
    const [a, b, c, e] = [rail[Math.max(0, i - 1)], rail[i], rail[i + 1], rail[Math.min(rail.length - 1, i + 2)]];
    const near = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const next = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += `C${[...near, ...next, ...c].map((n) => n.toFixed(1)).join(" ")}`;
  }
  return d;
}
const over = [curve(0, TUNNEL), curve(TUNNEL + 1, rail.length - 1)];

function Photos({ sights, small }: { sights: { sight: Sight; spot: Point; seen?: boolean }[]; small?: true }) {
  return sights.map(({ sight: { name, day, image, focus }, spot, seen }) => (
    <a key={name} className="sight" data-seen={seen || undefined} href={`#day-${day}`} style={place(spot)} aria-label={`${name}, ${day}일차 일정 보기`}>
      <Image src={image} alt="" sizes={small ? "240px" : "280px"} style={{ objectPosition: focus }} />
      <span>
        <b>{name}</b>
        {day}일차
      </span>
    </a>
  ));
}

/** 해협을 건너는 유로스타와 두 도시의 볼거리를 얹은 전체 지도 */
export function Whole({ pick }: { pick?: (key: Key) => void }) {
  const sights = KEYS.flatMap((key) => CITIES[key].sights.flatMap((sight) => (sight.far ? [{ sight, spot: sight.far, from: far(CITIES[key].at) }] : [])));
  return (
    <div className="swissmap" role="region" aria-label="런던과 파리 전체 지도">
      <div className="sheet">
        <Image src={relief} alt="" sizes="(max-width: 900px) 210vw, 125vw" placeholder="blur" />
        <svg viewBox="0 0 1000 1000" aria-hidden="true">
          {sights.map(({ sight, spot, from }) => (
            <path key={sight.name} className="leader" d={`M${from}L${spot}`} />
          ))}
          {over.map((d) => (
            <path key={d} className="casing" d={d} />
          ))}
          <path className="tunnel" d={curve(TUNNEL, TUNNEL + 1)} />
          {over.map((d) => (
            <path key={d} className="line" d={d} />
          ))}
        </svg>
        <em style={place([610, 232])}>북해</em>
        <em style={place(far([50.05, -0.6]))}>영국 해협</em>
        <div className="rail" style={place(far([51.13, 1.5]))}>
          <b>유로스타</b> 해저 터널로 약 2시간 20분
        </div>
        <Photos sights={sights} small />
        {KEYS.map((key) => {
          const { name, days, at, side } = CITIES[key];
          return (
            <button key={key} type="button" className={`city ${side}`} style={place(far(at))} onClick={() => pick?.(key)} aria-label={`${name}, ${days}일차, 확대해서 보기`}>
              <b>{days}</b>
              <span>{name}</span>
            </button>
          );
        })}
      </div>
      <p>지형 Terrain Tiles, 해안선과 강 Natural Earth</p>
    </div>
  );
}

/** 도시 하나를 확대한 지도. seen에 든 곳은 도드라져 보인다 */
export function Zoomed({ city, seen = [] }: { city: Key; seen?: string[] }) {
  const { name, base, sights, waters } = CITIES[city];
  const { center, km } = views[city];
  const project = projector(center as Point, spanOf(km, center[0]));
  return (
    <div className="swissmap cityview" role="region" aria-label={`${name}에서 보는 곳 지도`}>
      <div className="sheet">
        <Image src={base} alt="" sizes="(max-width: 900px) 210vw, 125vw" placeholder="blur" />
        <svg viewBox="0 0 1000 1000" aria-hidden="true">
          {sights.map(({ name, at, spot }) => (
            <path key={name} className="leader" d={`M${project(at)}L${spot}`} />
          ))}
        </svg>
        {waters.map(({ name, at }) => (
          <em key={name} style={place(project(at))}>
            {name}
          </em>
        ))}
        {sights.map(({ name, at }) => (
          <i key={name} className="dot" style={place(project(at))} />
        ))}
        <Photos sights={sights.map((sight) => ({ sight, spot: sight.spot, seen: seen.includes(sight.name) }))} />
      </div>
      <p>
        지도 OpenFreeMap © OpenMapTiles,{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">
          OpenStreetMap
        </a>
      </p>
    </div>
  );
}

/** 런던과 파리에서 보는 곳을 직접 그린 지도에 보여 준다. 도시를 누르면 그 도시로 다가간다. */
export default function LondonParisMap({ title }: { title: string }) {
  const [picked, setPicked] = useState<Key | null>(null);
  return (
    <section id="map" className="hotels sightmap" aria-labelledby="map-title">
      <header>
        <h2 id="map-title">{title} 지도</h2>
        <p className="note">도시를 누르면 그곳에서 보는 미술관과 명소가 크게 보입니다. 사진을 누르면 그날 일정으로 갑니다.</p>
      </header>
      <ol className="stays">
        {KEYS.map((key) => {
          const { name, days, sights } = CITIES[key];
          const open = picked === key;
          return (
            <li key={key} className={key === "london" ? "wall-britain" : "wall-france"}>
              <button type="button" className="stay" aria-expanded={open} onClick={() => setPicked(open ? null : key)}>
                <span>{days}일차</span>
                <b>{name}</b>
                <span>{sights.map((sight) => sight.name).join(", ")}</span>
              </button>
              {open && (
                <div className="choices">
                  <ol>
                    {sights.map((sight) => (
                      <li key={sight.name}>
                        <b>{sight.name}</b>
                        <a href={`#day-${sight.day}`}>{sight.day}일차 일정</a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="map">
        {picked ? <Zoomed key={picked} city={picked} /> : <Whole pick={setPicked} />}
        {picked && (
          <button type="button" className="whole" onClick={() => setPicked(null)}>
            전체 지도
          </button>
        )}
      </div>
    </section>
  );
}
