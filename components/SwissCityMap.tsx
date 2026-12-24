import Image, { type StaticImageData } from "next/image";
import views from "@/data/swiss-views.json";
import { hotels, peaks } from "@/data/swiss";
import { type Point, place, projector, spanOf } from "@/lib/map-sheet";
import bernBase from "@/public/photos/swiss/map-bern.jpg";
import interlakenBase from "@/public/photos/swiss/map-interlaken.jpg";
import lucerneBase from "@/public/photos/swiss/map-lucerne.jpg";
import sionBase from "@/public/photos/swiss/map-sion.jpg";
import zurichBase from "@/public/photos/swiss/map-zurich.jpg";
import rosengarten from "@/public/photos/swiss/bern-old-town.jpg";
import untertor from "@/public/photos/swiss/bern-untertor-bridge.jpg";
import zytglogge from "@/public/photos/swiss/bern-zytglogge.jpg";
import eiger from "@/public/photos/swiss/grindelwald-eiger.jpg";
import railway from "@/public/photos/swiss/jungfrau-railway.jpg";
import chapelBridge from "@/public/photos/swiss/lucerne-chapel-bridge.jpg";
import lion from "@/public/photos/swiss/lucerne-lion-monument.jpg";
import musegg from "@/public/photos/swiss/lucerne-musegg-wall.jpg";
import airport from "@/public/photos/swiss/zurich-airport-train.jpg";
import limmat from "@/public/photos/swiss/zurich-limmat.jpg";
import grossmunster from "@/public/photos/swiss/zurich-night-grossmunster.jpg";
import tram from "@/public/photos/swiss/zurich-tram-night.jpg";

export type SwissCity = keyof typeof hotels;
type Side = "left" | "right" | "below";
type City = {
  base: StaticImageData;
  /** 묵는 일차 */
  nights: string;
  /** 호텔 이름을 놓을 쪽 */
  side: Side;
  /** at은 실제 위치, spot은 사진을 놓을 자리(1000칸) */
  sights: { name: string; day: number; at: Point; spot: Point; image: StaticImageData; focus?: string }[];
  /** 사진 없이 이름만 적는 곳 */
  names?: { name: string; at: Point; side: Side }[];
  /** 호수와 강 이름 */
  waters: { name: string; at: Point }[];
  /** 산악열차와 케이블카로 가는 길 */
  ride?: Point[];
};

const GRINDELWALD: Point = [46.6242, 8.0414];
const SCHEIDEGG: Point = [46.5852, 7.9613];
const JUNGFRAUJOCH: Point = [46.5475, 7.9851];

/** 위치는 오픈스트리트맵에서 찾았다. */
const CITIES: Record<SwissCity, City> = {
  zurich: {
    base: zurichBase,
    nights: "1·6",
    side: "below",
    sights: [
      { name: "취리히 공항", day: 7, at: [47.4501, 8.5619], spot: [830, 170], image: airport },
      { name: "그로스뮌스터", day: 6, at: [47.3701, 8.5439], spot: [770, 590], image: grossmunster, focus: "88% 50%" },
      { name: "리마트강", day: 6, at: [47.3699, 8.5425], spot: [810, 815], image: limmat, focus: "20% 60%" },
      { name: "반호프슈트라세", day: 6, at: [47.3723, 8.5384], spot: [225, 740], image: tram },
    ],
    waters: [{ name: "취리히호", at: [47.3555, 8.5445] }],
  },
  lucerne: {
    base: lucerneBase,
    nights: "2",
    side: "right",
    sights: [
      { name: "빈사의 사자상", day: 2, at: [47.0584, 8.3109], spot: [800, 110], image: lion },
      { name: "무제크 성벽", day: 2, at: [47.0551, 8.3072], spot: [200, 275], image: musegg },
      { name: "카펠교", day: 2, at: [47.0518, 8.3077], spot: [230, 570], image: chapelBridge, focus: "60% 50%" },
    ],
    waters: [
      { name: "루체른 호수", at: [47.0445, 8.3335] },
      { name: "로이스강", at: [47.0592, 8.2935] },
    ],
  },
  interlaken: {
    base: interlakenBase,
    nights: "3",
    side: "below",
    sights: [
      { name: "그린델발트", day: 3, at: GRINDELWALD, spot: [880, 670], image: eiger },
      { name: "클라이네 샤이덱", day: 3, at: SCHEIDEGG, spot: [230, 510], image: railway },
      { name: "융프라우요흐", day: 3, at: JUNGFRAUJOCH, spot: [350, 775], image: peaks[1].image, focus: peaks[1].focus },
    ],
    waters: [
      { name: "툰호", at: [46.683, 7.755] },
      { name: "브리엔츠호", at: [46.7135, 7.945] },
    ],
    ride: [GRINDELWALD, SCHEIDEGG, JUNGFRAUJOCH],
  },
  sion: {
    base: sionBase,
    nights: "4",
    side: "right",
    sights: [],
    names: [{ name: "시옹 구시가지", at: hotels.sion.center.at, side: "left" }],
    waters: [{ name: "론강", at: [46.2358, 7.3733] }],
  },
  bern: {
    base: bernBase,
    nights: "5",
    side: "right",
    sights: [
      { name: "장미 공원", day: 5, at: [46.952, 7.4603], spot: [610, 240], image: rosengarten, focus: "60% 60%" },
      { name: "치트글로게 시계탑", day: 5, at: hotels.bern.center.at, spot: [610, 720], image: zytglogge },
      { name: "운터토어 다리", day: 5, at: [46.9494, 7.4585], spot: [860, 700], image: untertor, focus: "40% 60%" },
    ],
    waters: [{ name: "아레강", at: [46.9705, 7.408] }],
  },
};

/** 전체 지도와 같은 화풍으로 그린 도시 확대 지도. 예정 호텔과 그 도시에서 보는 곳을 얹는다. 사진을 누르면 그날 일정으로 간다. */
export default function SwissCityMap({ city }: { city: SwissCity }) {
  const { base, nights, side, sights, names = [], waters, ride } = CITIES[city];
  const { center, km } = views[city];
  const project = projector(center as Point, spanOf(km, center[0]));
  const hotel = hotels[city];
  return (
    <div className="swissmap cityview" role="region" aria-label={`${hotel.city}의 예정 호텔과 명소 지도`}>
      <div className="sheet">
        <Image src={base} alt="" sizes="(max-width: 900px) 210vw, 125vw" placeholder="blur" />
        <svg viewBox="0 0 1000 1000" aria-hidden="true">
          {ride && <path className="ride" d={`M${ride.map((at) => project(at)).join("L")}`} />}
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
        {names.map(({ name, at, side }) => (
          <div key={name} className={`city ${side}`} style={place(project(at))}>
            <i className="dot" />
            <span>{name}</span>
          </div>
        ))}
        {sights.map(({ name, day, spot, image, focus }) => (
          <a key={name} className="sight" href={`#day-${day}`} style={place(spot)} aria-label={`${name}, ${day}일차 일정 보기`}>
            <Image src={image} alt="" sizes="240px" style={{ objectPosition: focus }} />
            <span>
              <b>{name}</b>
              {day}일차
            </span>
          </a>
        ))}
        <div className={`city inn ${side}`} style={place(project(hotel.at))}>
          <b>{nights}</b>
          <span>
            <small>예정 호텔</small>
            {hotel.name}
          </span>
        </div>
      </div>
      <p>
        지형 Terrain Tiles, 지도 ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">
          OpenStreetMap
        </a>
      </p>
    </div>
  );
}
