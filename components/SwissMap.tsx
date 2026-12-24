import Image, { type StaticImageData } from "next/image";
import { peaks } from "@/data/swiss";
import chillon from "@/public/photos/swiss/chillon-castle.jpg";
import gruyeres from "@/public/photos/swiss/gruyeres-castle.jpg";
import relief from "@/public/photos/swiss/map-relief.jpg";
import rhine from "@/public/photos/swiss/rhine-falls-rock.jpg";

/** 지도 좌표는 가로세로 1000칸이다. 바탕 그림은 사방으로 더 넓다. 중심과 축척은 scripts/swiss-map.mjs와 같아야 한다. */
const CENTER: Point = [46.86, 7.78];
const SPAN = 0.0087;
type Point = [number, number];
const mercator = ([lat, lng]: Point): Point => [(lng + 180) / 360, (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2];
const [cx, cy] = mercator(CENTER);
// 서버와 브라우저의 소수점 끝자리가 달라지지 않게 반올림한다.
const project = (at: Point): Point => {
  const [x, y] = mercator(at);
  return [Math.round((500 + ((x - cx) / SPAN) * 1000) * 10) / 10, Math.round((500 + ((y - cy) / SPAN) * 1000) * 10) / 10];
};
const place = ([x, y]: Point) => ({ left: `${x / 10}%`, top: `${y / 10}%` });

const at = {
  zurich: project([47.3769, 8.5417]),
  rigi: project([47.0567, 8.4853]),
  lucerne: project([47.0502, 8.3093]),
  grindelwald: project([46.6242, 8.0414]),
  jungfrau: project([46.5475, 7.9851]),
  interlaken: project([46.6863, 7.8632]),
  zermatt: project([46.0207, 7.7491]),
  gornergrat: project([45.9835, 7.7847]),
  sion: project([46.2331, 7.3606]),
  chillon: project([46.4142, 6.9275]),
  gruyeres: project([46.5842, 7.0823]),
  bern: project([46.948, 7.4474]),
  rhine: project([47.6779, 8.6155]),
};
type Key = keyof typeof at;

/** 가는 순서와 선이 휘는 정도. 실제 도로가 아니라 순서를 보여 주는 선이다. */
const legs: [Key, Key, number][] = [
  ["zurich", "rigi", 0.16],
  ["rigi", "lucerne", 0.4],
  ["lucerne", "grindelwald", -0.14],
  ["grindelwald", "interlaken", -0.35],
  ["interlaken", "zermatt", 0.12],
  ["zermatt", "sion", 0.2],
  ["sion", "chillon", 0.2],
  ["chillon", "gruyeres", 0.2],
  ["gruyeres", "bern", 0.16],
  ["bern", "rhine", 0.18],
  ["rhine", "zurich", 0.25],
];
const curves = legs.map(([from, to, bend]) => {
  const [x1, y1] = at[from];
  const [x2, y2] = at[to];
  const [dx, dy] = [x2 - x1, y2 - y1];
  const [mx, my] = [(x1 + x2) / 2 - dy * bend, (y1 + y2) / 2 + dx * bend];
  return {
    d: `M${x1} ${y1}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2}`,
    // 짧은 구간에는 화살표를 넣지 않는다.
    arrow: Math.hypot(dx, dy) > 90 && `translate(${((x1 + x2 + 2 * mx) / 4).toFixed(1)} ${((y1 + y2 + 2 * my) / 4).toFixed(1)}) rotate(${((Math.atan2(dy, dx) * 180) / Math.PI).toFixed(1)})`,
  };
});

type Side = "left" | "right";
/** 묵는 도시. 번호는 묵는 일차, day는 눌렀을 때 갈 일정이다. */
const cities: { key: Key; name: string; nights?: string; day: number; side: Side }[] = [
  { key: "zurich", name: "취리히", nights: "1·6", day: 6, side: "right" },
  { key: "lucerne", name: "루체른", nights: "2", day: 2, side: "left" },
  { key: "interlaken", name: "인터라켄", nights: "3", day: 3, side: "left" },
  { key: "sion", name: "시옹", nights: "4", day: 4, side: "right" },
  { key: "bern", name: "베른", nights: "5", day: 5, side: "left" },
  { key: "grindelwald", name: "그린델발트", day: 3, side: "right" },
  { key: "zermatt", name: "체르마트", day: 4, side: "left" },
];

/** 사진으로 보여 줄 명소와 사진을 놓을 자리 */
const peak = (i: number, key: Key, spot: Point) => ({ key, spot, day: peaks[i].day, name: peaks[i].name, note: peaks[i].height, image: peaks[i].image, focus: peaks[i].focus });
const sights: { key: Key; spot: Point; day: number; name: string; note?: string; image: StaticImageData; focus: string }[] = [
  peak(0, "rigi", [872, 420]),
  peak(1, "jungfrau", [856, 660]),
  peak(2, "gornergrat", [660, 872]),
  { key: "chillon", spot: [112, 785], day: 5, name: "시옹성", image: chillon, focus: "62% 50%" },
  { key: "gruyeres", spot: [142, 505], day: 5, name: "그뤼에르", image: gruyeres, focus: "72% 60%" },
  { key: "rhine", spot: [540, 112], day: 6, name: "라인 폭포", image: rhine, focus: "62% 60%" },
];

/** 알프스 지형 위에 이동 순서와 묵는 도시, 명소 사진을 얹은 전체 지도. 누르면 그날 일정으로 간다. */
export default function SwissMap() {
  return (
    <div className="swissmap" role="region" aria-label="전체 경로와 명소 지도">
      <div className="sheet">
        <Image src={relief} alt="" sizes="(max-width: 900px) 210vw, 125vw" placeholder="blur" />
        <svg viewBox="0 0 1000 1000" aria-hidden="true">
          {curves.map(({ d }) => (
            <path key={d} className="casing" d={d} />
          ))}
          <path className="ride" d={`M${at.grindelwald}L${at.jungfrau}M${at.zermatt}L${at.gornergrat}`} />
          {curves.map(({ d, arrow }) => (
            <g key={d}>
              <path className="line" d={d} />
              {arrow && <path className="arrow" d="M-10-11 12 0-10 11-5 0Z" transform={arrow} />}
            </g>
          ))}
          {sights.map(({ key, spot }) => (
            <path key={key} className="leader" d={`M${at[key]}L${spot}`} />
          ))}
        </svg>
        {sights.map(({ key }) => (
          <i key={key} className="dot" style={place(at[key])} />
        ))}
        {cities.map(({ key, name, nights, day, side }) => (
          <a key={key} className={`city ${side}`} href={`#day-${day}`} style={place(at[key])} aria-label={`${name}, ${nights ? `${nights.replace("·", "일차와 ")}일차 숙박, ` : ""}${day}일차 일정 보기`}>
            {nights ? <b>{nights}</b> : <i className="dot" />}
            <span>{name}</span>
          </a>
        ))}
        {sights.map(({ key, spot, day, name, note, image, focus }) => (
          <a key={key} className="sight" href={`#day-${day}`} style={place(spot)} aria-label={`${name}, ${day}일차 일정 보기`}>
            <Image src={image} alt="" sizes="240px" style={{ objectPosition: focus }} />
            <span>
              <b>{name}</b>
              {note ?? `${day}일차`}
            </span>
          </a>
        ))}
      </div>
      <p>
        지형 Terrain Tiles(EU-DEM, SRTM), 국경과 호수 ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">
          OpenStreetMap
        </a>
      </p>
    </div>
  );
}
