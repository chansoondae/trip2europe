import apr24 from "@/data/tours/2027-04-24.json";
import may15 from "@/data/tours/2027-05-15.json";
import may29 from "@/data/tours/2027-05-29.json";
import jun12 from "@/data/tours/2027-06-12.json";

export type Item = {
  type: "note" | "card" | "included" | "move" | "meal";
  title: string;
  menu?: string;
  special?: boolean;
};
export type Stop = { city: string; items: Item[] };
export type Airport = { time: string; date: string; city: string; code: string };
export type Flight = {
  airline: string;
  number: string;
  duration: string;
  from: Airport;
  to: Airport;
};
export type Option = {
  title: string;
  price: string | null;
  duration: string | null;
  alternative: string | null;
  minimum: string | null;
};
export type Hotel = { name: string; nameEn: string; stars: number; /** 예약이 끝난 호텔. "또는 동급"을 붙이지 않는다. */ confirmed?: true };
export type Day = {
  day: number;
  date: string;
  cities: string[];
  highlights: string[];
  flights: Flight[];
  stops: Stop[];
  options: Option[];
  hotels: Hotel[];
  meals: Partial<Record<"조식" | "중식" | "석식", { menu: string; special: boolean }>>;
};
type Price = { adult: number | null; child: number | null; infant: number | null };
export type Tour = {
  source: { url: string; code: string; scrapedAt: string };
  title: string;
  tags: string[];
  nights: string;
  airline: string | null;
  route: string;
  seats: number | null;
  minimum: number | null;
  ages: string | null;
  price: Price;
  localJoinPrice: Price | null;
  singleRoom: number | null;
  meeting: { time: string | null; place: string | null };
  included: { label: string; items: string[] }[];
  excluded: string[];
  days: Day[];
};

/**
 * 모든 출발일은 같은 일정으로 진행한다. 식사·숙소·선택관광은 5월 15일 상품을 기준으로 하고,
 * 날짜와 항공편만 출발일별 원본을 쓴다. (원본 4월 상품은 로마 일정이 다르다.)
 */
const base = may15 as Tour;
/** 인터라켄 시내가 아닌 호텔은 마을 이름을 붙여 보여 준다. tours/*.json은 다시 읽어 오면 덮어쓰므로 여기서 바꾼다. */
const HOTEL_NAMES: Record<string, string> = {
  Eigerblick: "아이거블릭, 그린델발트",
  "HOTEL FALKEN WENGEN": "호텔 팔켄, 벵겐",
  "HOTEL DELLA ROTONDA": "호텔 델라 로톤다",
};
const withCommonSchedule = (tour: Tour): Tour => ({
  ...tour,
  days: base.days.map((day, i) => ({
    ...day,
    hotels: day.hotels.map((hotel) => ({ ...hotel, name: HOTEL_NAMES[hotel.nameEn] ?? hotel.name })),
    date: tour.days[i].date,
    flights: tour.days[i].flights,
  })),
});

/** 출발일 순서. 새 출발일은 파일을 추가하고 여기에 한 줄 더한다. */
export const tours = ([apr24, may15, may29, jun12] as Tour[]).map(withCommonSchedule);

/** 주소에 쓰는 출발일. "2027-04-24" */
export const idOf = (tour: Tour) =>
  tour.days[0].flights[0].from.date.slice(0, 10).replaceAll(".", "-");

export const findTour = (id: string) => tours.find((tour) => idOf(tour) === id);

/** "04/24(토)" → "4월 24일(토)" */
export const longDate = (date: string) =>
  date.replace(/^0?(\d+)\/0?(\d+)/, "$1월 $2일");

export const won = (value: number) => `${value.toLocaleString("ko-KR")}원`;

/** "파리(2)-제네바-…" → 도시와 숙박 수. 숙박이 없으면 지나가는 도시다. */
const routeOf = (tour: Tour) =>
  tour.route.split("-").map((part) => {
    const match = part.match(/^(.+?)(?:\((\d)\))?$/);
    return { city: match?.[1] ?? part, nights: Number(match?.[2] ?? 0) };
  });

/** 도시 간 이동 시간(분). 일정 문구 "파리-제네바로 이동 (… 약 3시간18분 소요)"에서 읽는다. */
function transfer(tour: Tour, from: string, to: string) {
  const line = tour.days
    .flatMap((d) => d.stops.flatMap((s) => s.items))
    .find((i) => i.type === "move" && i.title.startsWith(`${from}-${to}`))?.title;
  const time = line?.match(/약\s*(?:(\d+)시간)?\s*(?:(\d+)분)?/);
  if (!line || !time) return null;
  return { by: line.includes("기차") ? "기차" : "버스", minutes: Number(time[1] ?? 0) * 60 + Number(time[2] ?? 0) };
}

/** 198 → "3h 20m". 이동 시간은 어림값이라 10분 단위로 맞춘다. */
const hours = (minutes: number) => {
  const rounded = Math.round(minutes / 10) * 10;
  return [rounded >= 60 && `${Math.floor(rounded / 60)}h`, rounded % 60 && `${rounded % 60}m`].filter(Boolean).join(" ");
};

export type Wall = "france" | "swiss" | "italy" | "germany";
const countries: { name: string; wall: Wall; cities: string[] }[] = [
  { name: "프랑스", wall: "france", cities: ["파리"] },
  { name: "스위스", wall: "swiss", cities: ["제네바", "루체른", "인터라켄"] },
  { name: "이탈리아", wall: "italy", cities: ["밀라노", "베네치아", "피렌체", "로마"] },
];

/** 묵는 도시마다 한 구간. from~to는 그 도시에서 보내는 일차다. */
export function staysOf(tour: Tour) {
  const route = routeOf(tour);
  const stays: { city: string; nights: number; from: number; to: number; moves: string[]; country?: string; wall?: Wall }[] = [];
  let moves = new Map<string, number>();
  route.forEach((stop, i) => {
    const move = i > 0 && transfer(tour, route[i - 1].city, stop.city);
    if (move) moves.set(move.by, (moves.get(move.by) ?? 0) + move.minutes);
    if (!stop.nights) return;
    const from = (stays.at(-1)?.to ?? 0) + 1;
    const country = countries.find((c) => c.cities.includes(stop.city));
    stays.push({
      ...stop,
      from,
      to: from + stop.nights - 1,
      moves: [...moves].map(([by, minutes]) => `${by} ${hours(minutes)}`),
      country: country?.name,
      wall: country?.wall,
    });
    moves = new Map();
  });
  // 마지막 도시에서는 비행기를 타는 날까지 머문다.
  const last = stays.at(-1);
  if (last) last.to = tour.days.length - 1;
  return stays;
}

const WEEK = "일월화수목금토";
/** "05월 14일 오후 21:50" → "5월 14일(금) 21:50" */
export function meetingTime(tour: Tour): string | null {
  const match = tour.meeting.time?.match(/(\d+)월\s*(\d+)일\s*(오전|오후)?\s*(\d+):(\d+)/);
  const year = tour.days[0].flights[0]?.from.date.slice(0, 4);
  if (!match || !year) return tour.meeting.time;
  const [, month, date, half, hour, minute] = match;
  const h = half === "오후" && Number(hour) < 12 ? Number(hour) + 12 : Number(hour);
  const weekday = WEEK[new Date(Date.UTC(+year, +month - 1, +date)).getUTCDay()];
  return `${+month}월 ${+date}일(${weekday}) ${h}:${minute}`;
}
