import type { StaticImageData } from "next/image";
import florence from "@/public/art/florence.jpg";
import jungfrau from "@/public/art/jungfrau.jpg";
import lucerne from "@/public/art/lucerne.jpg";
import milan from "@/public/art/milan.jpg";
import paris from "@/public/art/paris.jpg";
import renoir from "@/public/art/renoir.jpg";
import rome from "@/public/art/rome.jpg";
import thun from "@/public/art/thun.jpg";
import vatican from "@/public/art/vatican.jpg";
import venice from "@/public/art/venice.jpg";
import type { Tour } from "./tour";

export type Artwork = {
  /** 일정의 도시명 또는 관광지명에 이 단어가 있으면 그날의 작품으로 걸린다. */
  match: string;
  wall: "france" | "swiss" | "italy" | "germany" | "belgium" | "netherlands" | "spain" | "britain";
  image: StaticImageData;
  oval?: boolean;
  title: string;
  artist: string;
  year: string;
  alt: string;
  note: string;
  /** 이미지 출처 기록용. 화면에는 나오지 않는다. */
  source: string;
  /** 같은 미술관의 다른 작품. 큰 그림 아래에 나란히 작게 건다. */
  more?: (Pick<Artwork, "image" | "title" | "artist" | "year" | "alt" | "source"> & { /** 저작권이 있어 흐리게 만든 파일. 누르면 source에서 원본을 본다. */ blurred?: true })[];
};

const commons = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;

export const hero: Artwork = {
  match: "",
  wall: "france",
  image: paris,
  title: "파리의 거리, 비 오는 날",
  artist: "귀스타브 카유보트",
  year: "1877",
  alt: "우산을 쓴 사람들이 비에 젖은 파리의 넓은 교차로를 걷는 그림",
  note: "",
  source: commons("Gustave Caillebotte - Paris Street, Rainy Day - 1964.336 - Art Institute of Chicago.jpg"),
};

/** 앞에 있을수록 먼저 고른다. 관광지를 도시보다 앞에 둔다. */
const artworks: Artwork[] = [
  {
    match: "루브르 박물관",
    wall: "france",
    image: renoir,
    title: "물랭 드 라 갈레트의 무도회",
    artist: "오귀스트 르누아르",
    year: "1876",
    alt: "햇빛이 얼룩지는 야외 무도회장에서 춤추고 이야기하는 파리 사람들을 그린 그림",
    note: "몽마르트르의 일요일 오후, 나무 사이로 든 햇빛이 춤추는 사람들 위에 떨어집니다. 오르세 미술관의 소장품입니다.",
    source: commons("Auguste Renoir - Dance at Le Moulin de la Galette - Google Art Project.jpg"),
  },
  {
    match: "바티칸 박물관",
    wall: "italy",
    image: vatican,
    oval: true,
    title: "콘클라베 기간의 성 베드로 광장 열주",
    artist: "위베르 로베르",
    year: "1769년경",
    alt: "높은 돌기둥이 늘어선 성 베드로 광장의 회랑과 그 아래 사람들을 그린 그림",
    note: "로베르는 1754년부터 이탈리아에 머물며 공부했습니다. 이 그림은 1758년에 그린 드로잉을 바탕으로 했습니다.",
    source: "https://clevelandart.org/art/1976.97.1",
  },
  {
    match: "루체른",
    wall: "swiss",
    image: lucerne,
    title: "푸른 리기산, 해돋이",
    artist: "J. M. W. 터너",
    year: "1842",
    alt: "새벽빛 속에 푸르게 솟은 리기산과 잔잔한 루체른 호수를 그린 수채화",
    note: "루체른 호수 건너로 보이는 리기산입니다. 터너는 같은 산을 시간대에 따라 푸른색, 붉은색, 어두운색으로 나누어 그렸습니다.",
    source: commons("Blue Rigi painting.jpg"),
  },
  {
    match: "피렌체",
    wall: "italy",
    image: florence,
    title: "피렌체 풍경",
    artist: "토머스 콜",
    year: "1837",
    alt: "언덕 위에서 내려다본 해 질 무렵의 피렌체와 아르노강 풍경화",
    note: "콜은 1831년 해 지기 직전의 피렌체를 연필로 스케치했고, 6년 뒤 뉴욕 작업실에서 이 유화로 옮겼습니다.",
    source: "https://clevelandart.org/art/1961.39",
  },
  {
    match: "베네치아",
    wall: "italy",
    image: venice,
    title: "베네치아 산 마르코 광장",
    artist: "카날레토",
    year: "18세기",
    alt: "산 마르코 대성당과 종탑이 보이는 넓은 광장에 사람들이 오가는 그림",
    note: "정면에 산 마르코 대성당과 종탑이 있습니다. 일정에서 바로 이 광장에 섭니다.",
    source: commons("Canaletto - The Piazza San Marco in Venice - Google Art Project.jpg"),
  },
  {
    match: "밀라노",
    wall: "italy",
    image: milan,
    title: "밀라노 두오모 광장",
    artist: "안젤로 인간니",
    year: "1838",
    alt: "19세기 밀라노 두오모 광장과 대성당을 그린 그림",
    note: "갤러리아가 들어서기 전의 두오모 광장입니다. 장사꾼과 나들이 나온 사람들로 북적입니다.",
    source: commons("Piazza Duomo in Milan (1838), by Angelo Inganni.jpg"),
  },
  {
    match: "포로 로마노",
    wall: "italy",
    image: rome,
    title: "현대 로마, 캄포 바치노",
    artist: "J. M. W. 터너",
    year: "1839",
    alt: "안개 같은 빛에 잠긴 포로 로마노의 유적과 멀리 보이는 콜로세움 그림",
    note: "캄포 바치노는 ‘소 치는 들판’이라는 뜻으로, 발굴되기 전 포로 로마노를 부르던 이름입니다.",
    source: commons("JMW Turner - Modern Rome - Campo Vacino.jpg"),
  },
  {
    match: "인터라켄",
    wall: "swiss",
    image: jungfrau,
    title: "이젠플루에서 바라본 융프라우",
    artist: "페르디난트 호들러",
    year: "1902",
    alt: "푸른 하늘 아래 솟은 융프라우를 그린 세로로 긴 유화",
    note: "이젠플루는 인터라켄 남쪽 산비탈에 있는 작은 마을입니다. 스위스 화가 호들러는 이곳에서 본 융프라우를 화폭에 담았습니다.",
    source: commons("Hodler - Die Jungfrau von der Isenfluh aus.jpeg"),
  },
];

/** B안에만 나오는 작품 */
const extras: Artwork[] = [
  {
    ...hero,
    match: "파리",
    note: "비에 젖은 넓은 교차로를 파리 사람들이 우산을 쓰고 걷습니다.",
  },
  {
    match: "툰 호수",
    wall: "swiss",
    image: thun,
    title: "슈토크호른 산맥과 툰 호수",
    artist: "페르디난트 호들러",
    year: "1904",
    alt: "노을빛이 비친 잔잔한 툰 호수와 그 뒤로 이어지는 푸른 산맥을 그린 유화",
    note: "인터라켄은 ‘호수 사이’라는 뜻입니다. 서쪽이 이 그림 속 툰 호수, 동쪽이 브리엔츠 호수입니다.",
    source: commons("Hodler - Thunersee mit Stockhornkette,1904.jpg"),
  },
];
export const findArt = (match: string) => [...extras, ...artworks].find((a) => a.match === match);

/** 날마다 한 점씩, 같은 작품이 두 번 걸리지 않게 배정한다. */
export function artByDay(tour: Tour) {
  const result = new Map<number, Artwork>();
  const used = new Set<Artwork>();
  for (const day of tour.days) {
    const places = [...day.highlights, ...day.cities.slice(day.cities.length > 1 ? 1 : 0)];
    const art = artworks.find((a) => !used.has(a) && places.some((p) => p.includes(a.match)));
    if (!art) continue;
    result.set(day.day, art);
    used.add(art);
  }
  return result;
}
