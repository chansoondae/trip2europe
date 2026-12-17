/**
 * 홈 화면 일정에서 베네치아를 뺀 7박 9일. 로마에서 시작하는 일정과 파리에서 시작하는 일정 두 가지다.
 * 장소 설명은 itinerary.ts, 호텔·식사·선택관광은 tours/*.json을 그대로 쓴다.
 * 두 일정 모두 트리니티항공 직항을 타고 수요일에 출발해 다음 주 목요일에 돌아온다. 방향은 한 주씩 번갈아 바뀐다.
 * 저녁에 도착하므로 첫날은 관광이 없다.
 * 파리→로마의 항공 시각과 요금은 아직 정해지지 않았다.
 */
import type { Day, Flight, Hotel } from "@/lib/tour";
import { tours } from "@/lib/tour";
import { itinerary as home, type Place, type Plan } from "./itinerary";

/** 지도에 표시할 곳 */
export type Spot = {
  name: string;
  /** 구글 지도에서 찾을 이름과 주소 */
  query: string;
  /** 위도, 경도. 직선거리 계산에 쓴다. */
  at: [number, number];
  /** 너무 멀어 도시 지도의 첫 화면에는 넣지 않는다. 이름을 누르면 보인다. */
  far?: true;
};
/** 첫 번째 호텔과 동급 호텔. 이름과 성급은 홈 화면과 같다. */
export type PlanHotel = Spot & {
  city: string;
  others: Spot[];
  /** 시내 중심으로 삼은 곳 */
  center: Spot;
};

/** 홈 화면에서 그 도시에 묵는 날 */
const HOME_DAY = { paris: 2, interlaken: 4, milan: 5, florence: 7, rome: 8 };
type City = keyof typeof HOME_DAY;
const homeDay = (day: number) => tours[0].days[day - 1];
/** 홈 화면의 호텔 목록. 인터라켄에는 시내에 있는 센트럴 콘티넨탈을 세 번째에 더하고, 피렌체는 몬테카티니의 호텔을 맨 앞에 둔다. */
const hotelsIn = (city: City): Hotel[] => {
  const list = homeDay(HOME_DAY[city]).hotels;
  if (city === "interlaken") return list.toSpliced(2, 0, { name: "호텔 센트럴 콘티넨탈", nameEn: "Hotel Central Continental", stars: 3 });
  if (city === "florence") return list.toSorted((a, b) => Number(b.nameEn.includes("Columbia")) - Number(a.nameEn.includes("Columbia")));
  return list;
};
const nameIn = (city: City) => hotelsIn(city)[0].name;

/** 동급 호텔 위치(구글 지도에서 확인). 여기에 없는 호텔은 지도에 나오지 않는다. */
const SPOTS: Record<string, Omit<Spot, "name">> = {
  "ibis Styles Parc des Expositions de Villepinte": { query: "ibis Styles Parc des Expositions de Villepinte, 54 Av. des Nations, 93420 Villepinte", at: [48.9723464, 2.5130049] },
  "Campanile Paris Est - Porte de Bagnolet": { query: "Campanile Prime Paris Porte De Bagnolet, 28 Av. du Général de Gaulle, 93170 Bagnolet", at: [48.865308, 2.415439] },
  "Essential by Dorint Interlaken": { query: "Essential by Dorint Interlaken, Rugenparkstrasse 8/10, 3800 Interlaken", at: [46.6815929, 7.8514765] },
  Eigerblick: { query: "Eigerblick Hotel Grindelwald, Tuftbach 2, 3818 Grindelwald", at: [46.6288119, 8.0233388], far: true },
  "HOTEL FALKEN WENGEN": { query: "Hotel Falken, Waldbort, 3823 Wengen", at: [46.6050464, 7.9239391], far: true },
  "Hotel Central Continental": { query: "Hotel Central Continental, Bahnhofstrasse 43, 3800 Interlaken", at: [46.6843269, 7.8506397] },
  "Just Hotel Lomazzo Fiera": { query: "Just Hotel Lomazzo, Via Ceresio 49, 22074 Lomazzo", at: [45.7098998, 9.0249575] },
  "UNAHOTELS Varese": { query: "UNA Hotels Varese, Via Francesco Albani 73, 21100 Varese", at: [45.834112, 8.8298894] },
  "HOTEL DELLA ROTONDA": { query: "Della Rotonda, Via Novara 53, 21047 Saronno", at: [45.6223494, 9.0169897] },
  "MERIDIANA COUNTRY": { query: "Hotel Meridiana Country, Via di Barberino 253, 50041 Calenzano", at: [43.9220044, 11.2053984] },
  "Grand Hotel Terme": { query: "Grand Hotel Terme, Piazza Italia 8, 53042 Chianciano Terme", at: [43.0445153, 11.8128753] },
  Charme: { query: "Charme Hotel, Via delle Badie 228/1, 59100 Prato", at: [43.8581226, 11.0981142] },
  "ERGIFE PALACE": { query: "Ergife Palace Hotel, Largo Lorenzo Mossa 8, 00165 Roma", at: [41.8920561, 12.4193217] },
  "BELSTAY ROMA AURELIA": { query: "BELSTAY ROMA AURELIA, Via Bogliasco 27, 00165 Roma", at: [41.8876424, 12.4002347] },
  "Mercure Eur Roma West": { query: "Mercure Roma West, Viale degli Eroi di Cefalonia 301, 00128 Roma", at: [41.7856706, 12.4345543] },
  "Best Western Hotel I Triangoli": { query: "Best Western Hotel I Triangoli, Via Ermanno Wolf Ferrari 285, 00124 Roma", at: [41.7528284, 12.3722396] },
};
/** 원본의 피렌체 목록에 있는 아이 트리앙골리는 로마에 있어 피렌체 지도에서 뺀다. */
const othersIn = (city: City): Spot[] =>
  hotelsIn(city)
    .slice(1)
    .filter(({ nameEn }) => nameEn in SPOTS && !(city === "florence" && nameEn.includes("Triangoli")))
    .map(({ name, nameEn }) => ({ name: name === nameEn ? "호텔 델라 로톤다" : name, ...SPOTS[nameEn] }));

export const hotels: Record<City, PlanHotel> = {
  paris: {
    city: "파리",
    name: nameIn("paris"),
    others: othersIn("paris"),
    query: "ibis Villepinte Parc des Expositions, A104 Sortie No2, 95972 Villepinte",
    at: [48.9665422, 2.5171992],
    center: { name: "노트르담 대성당", query: "Cathédrale Notre-Dame de Paris, Paris", at: [48.8529682, 2.3499021] },
  },
  interlaken: {
    city: "인터라켄",
    name: nameIn("interlaken"),
    others: othersIn("interlaken"),
    query: "The Guesthouse by The Hey Hotel, Höheweg 7, 3800 Interlaken",
    at: [46.6852934, 7.8549084],
    center: { name: "회에마테 공원", query: "Höhematte Park, Interlaken", at: [46.6864092, 7.8598769] },
  },
  milan: {
    city: "밀라노",
    name: nameIn("milan"),
    others: othersIn("milan"),
    query: "Hotel ibis Milano Fiera, Via Pirelli 4, 20045 Lainate",
    at: [45.5629911, 9.0308007],
    center: { name: "밀라노 두오모", query: "Duomo di Milano, Milano", at: [45.4642, 9.19] },
  },
  florence: {
    city: "피렌체",
    name: nameIn("florence"),
    others: othersIn("florence"),
    query: "Hotel Columbia Wellness Spa, Corso Roma 19, 51016 Montecatini Terme",
    at: [43.883817, 10.769358],
    center: { name: "피렌체 두오모", query: "Cattedrale di Santa Maria del Fiore, Firenze", at: [43.7731, 11.256] },
  },
  rome: {
    city: "로마",
    name: nameIn("rome"),
    others: othersIn("rome"),
    query: "SHG Hotel Antonella, Via Pontina km 28, 00071 Pomezia",
    at: [41.6836576, 12.4944592],
    center: { name: "판테온", query: "Pantheon, Piazza della Rotonda, Roma", at: [41.8986, 12.4769] },
  },
};

type PlanDay = {
  /** lib/art.ts의 match 값 */
  art?: string;
  hotel?: City;
  /** 항공사와 구간. 시각이 정해지면 day.flights를 쓴다. */
  air?: string;
  plan: Plan;
  day: Day;
};
export type PlanB = { title: string; lead: string; days: PlanDay[] };

/** 홈 화면 원고에서 그날 그 도시의 장소만 가져온다. */
const placesOf = (day: number, city: string): Place[] => home[day].stops.find((stop) => stop.city === city)?.places ?? [];

type Draft = {
  cities: string[];
  art?: string;
  hotel?: City;
  air?: string;
  flights?: Flight[];
  plan: Plan;
  /** 조식, 중식, 석식 순서. 빈 문자열은 표시하지 않는다. */
  meals: [string, string, string];
  /** 선택관광을 가져올 홈 화면의 일차 */
  optionsFrom?: number;
};
const build = (drafts: Draft[]): PlanDay[] =>
  drafts.map(({ cities, art, hotel, air, flights, plan, meals, optionsFrom }, i) => ({
    art,
    hotel,
    air,
    plan,
    day: {
      day: i + 1,
      date: "",
      cities,
      highlights: [],
      flights: flights ?? [],
      stops: [],
      options: optionsFrom ? homeDay(optionsFrom).options : [],
      hotels: hotel ? hotelsIn(hotel) : [],
      meals: Object.fromEntries(
        (["조식", "중식", "석식"] as const).flatMap((name, j) => (meals[j] ? [[name, { menu: meals[j], special: false }]] : [])),
      ),
    },
  }));

const WESTERN = "현지식[양식]";
const arrival: Draft = {
  cities: ["인천"],
  plan: { summary: "인천국제공항에 도착합니다. 여행이 끝나는 날입니다.", stops: [] },
  meals: ["기내식", "", ""],
};
/** 홈 화면 1–2일차의 파리 장소를 적은 순서대로 고른다. */
const parisPlaces = (...names: string[]) =>
  names
    .flatMap((name) => [...placesOf(2, "파리"), ...placesOf(1, "파리")].filter((place) => place.name.includes(name)));

/** 인터라켄에 도착한 오후 */
const interlakenFree: Place[] = [
  { name: "자유 시간", mode: "자유 시간", text: "인터라켄 시내와 회에마테 공원을 각자 둘러봅니다." },
];

const romeToParis: Draft[] = [
  {
    cities: ["인천", "로마"],
    art: "포로 로마노",
    hotel: "rome",
    flights: [
      {
        airline: "트리니티항공",
        number: "TW405",
        duration: "13시간 35분",
        from: { time: "12:40", date: "수요일", city: "인천", code: "ICN" },
        to: { time: "19:15", date: "수요일", city: "로마", code: "FCO" },
      },
    ],
    plan: { summary: "트리니티항공 직항으로 로마에 갑니다. 저녁에 도착해 관광 없이 호텔로 이동해 쉽니다.", stops: [] },
    meals: ["", "기내식", "기내식"],
  },
  {
    cities: ["로마"],
    art: "바티칸 박물관",
    hotel: "rome",
    plan: {
      summary: "바티칸 박물관과 성 베드로 대성당 안으로 들어간 뒤, 고대 로마의 한가운데를 걷습니다.",
      stops: [{ city: "로마", places: [...placesOf(8, "로마"), ...placesOf(9, "로마")] }],
      dishes: { 석식: home[8].dishes?.석식 },
      notes: home[8].notes,
    },
    meals: ["호텔식", WESTERN, "현지식[한식]"],
    optionsFrom: 9,
  },
  {
    cities: ["로마", "피렌체"],
    art: "피렌체",
    hotel: "florence",
    plan: {
      ...home[7],
      stops: [{ city: "피렌체", arrive: "로마에서 전용 차량으로 약 3시간 30분", places: placesOf(7, "피렌체") }],
    },
    meals: ["호텔식 또는 도시락", WESTERN, "불포함"],
  },
  {
    cities: ["피렌체", "밀라노"],
    art: "밀라노",
    hotel: "milan",
    plan: {
      ...home[5],
      summary: "북쪽으로 올라가, 오후는 밀라노 한복판에서 자유롭게 보냅니다.",
      stops: [{ city: "밀라노", arrive: "피렌체에서 전용 차량으로 이동", places: placesOf(5, "밀라노") }],
    },
    meals: ["호텔식", WESTERN, "불포함"],
  },
  {
    cities: ["밀라노", "인터라켄"],
    art: "툰 호수",
    hotel: "interlaken",
    plan: {
      summary: "알프스를 넘어 스위스로 들어갑니다. 오후는 두 호수 사이의 마을 인터라켄에서 쉽니다.",
      stops: [{ city: "인터라켄", arrive: "밀라노에서 전용 차량으로 약 4시간", places: interlakenFree }],
      dishes: { 석식: home[3].dishes?.석식 },
      notes: ["호텔은 스위스의 다른 지역으로 바뀔 수 있습니다."],
    },
    meals: ["호텔식", WESTERN, WESTERN],
  },
  { cities: ["인터라켄"], art: "인터라켄", hotel: "interlaken", plan: home[4], meals: ["호텔식", "불포함", "불포함"] },
  {
    cities: ["인터라켄", "루체른", "바젤", "파리"],
    art: "루체른",
    hotel: "paris",
    plan: {
      summary: "호수의 도시 루체른을 걷고, 바젤에서 저녁 열차를 타고 파리로 갑니다.",
      stops: [
        { city: "루체른", arrive: "인터라켄에서 전용 차량으로 약 1시간 30분", places: placesOf(3, "루체른") },
        {
          city: "바젤",
          arrive: "루체른에서 전용 차량으로 이동",
          places: [{ name: "TGV Lyria 9230", mode: "요금 포함", text: "바젤 18:34 출발, 파리 21:37 도착 예정입니다. 저녁은 도시락으로 먹습니다." }],
        },
        { city: "파리", arrive: "바젤에서 TGV Lyria로 3시간 3분", places: [] },
      ],
      notes: ["열차 시간은 현지 사정에 따라 바뀔 수 있습니다."],
    },
    meals: ["호텔식", WESTERN, "도시락"],
    optionsFrom: 3,
  },
  {
    cities: ["파리"],
    art: "루브르 박물관",
    flights: [
      {
        airline: "트리니티항공",
        number: "TW402",
        duration: "12시간 20분",
        from: { time: "20:20", date: "수요일", city: "파리", code: "CDG" },
        to: { time: "15:40", date: "목요일", city: "다음 날 인천", code: "ICN" },
      },
    ],
    plan: {
      summary: "오전에는 미술관, 오후에는 에펠탑과 센강. 관광을 마치고 공항으로 갑니다.",
      stops: [
        {
          city: "파리",
          places: [
            ...parisPlaces("루브르", "안젤리나", "트로카데로", "유람선"),
            ...parisPlaces("샹젤리제", "개선문").map((place): Place => ({ ...place, mode: "차창 관람" })),
          ],
        },
      ],
      dishes: { 중식: home[1].dishes?.석식 },
      notes: [...(home[2].notes ?? []).filter((note) => !note.startsWith("자유 시간")), ...(home[1].notes ?? [])],
    },
    meals: ["호텔식", WESTERN, "기내식"],
  },
  {
    ...arrival,
    air: "트리니티항공",
    plan: { ...arrival.plan, summary: "오후 3시 40분 인천국제공항에 도착합니다. 여행이 끝나는 날입니다." },
  },
];

const parisToRome: Draft[] = [
  {
    cities: ["인천", "파리"],
    art: "파리",
    hotel: "paris",
    air: "트리니티항공 직항, 인천에서 파리",
    plan: { summary: "직항으로 파리에 갑니다. 저녁 무렵 도착해 관광 없이 호텔로 이동해 쉽니다.", stops: [] },
    meals: ["", "기내식", "기내식"],
  },
  {
    cities: ["파리"],
    art: "루브르 박물관",
    hotel: "paris",
    plan: { ...home[2], dishes: { 석식: home[1].dishes?.석식 } },
    meals: ["호텔식", WESTERN, WESTERN],
  },
  {
    cities: ["파리", "로잔", "인터라켄"],
    art: "툰 호수",
    hotel: "interlaken",
    plan: {
      summary: "아침 열차로 국경을 넘어 로잔으로 갑니다. 오후는 두 호수 사이의 마을 인터라켄에서 쉽니다.",
      stops: [
        {
          city: "로잔",
          arrive: "파리에서 TGV Lyria로 3시간 43분",
          places: [{ name: "TGV Lyria 9261", mode: "요금 포함", text: "파리 07:54 출발, 로잔 11:37 도착 예정입니다. 점심은 도시락으로 먹습니다." }],
        },
        { city: "인터라켄", arrive: "로잔에서 전용 차량으로 이동", places: interlakenFree },
      ],
      dishes: { 석식: home[3].dishes?.석식 },
      notes: ["열차 시간은 현지 사정에 따라 바뀔 수 있습니다.", "호텔은 스위스의 다른 지역으로 바뀔 수 있습니다."],
    },
    meals: ["호텔식 또는 도시락", "도시락", WESTERN],
  },
  { cities: ["인터라켄"], art: "인터라켄", hotel: "interlaken", plan: home[4], meals: ["호텔식", "불포함", "불포함"] },
  { cities: ["인터라켄", "밀라노"], art: "밀라노", hotel: "milan", plan: home[5], meals: ["호텔식", WESTERN, "불포함"] },
  {
    cities: ["밀라노", "피렌체"],
    art: "피렌체",
    hotel: "florence",
    plan: { ...home[7], stops: [{ city: "피렌체", arrive: "밀라노에서 전용 차량으로 이동", places: placesOf(7, "피렌체") }] },
    meals: ["호텔식", WESTERN, "불포함"],
  },
  // 8일차는 늘 수요일이다. 6월 2일 공화국 기념일에 콜로세움 주변이 통제되므로 콜로세움을 앞날에 본다.
  {
    cities: ["피렌체", "로마"],
    art: "포로 로마노",
    hotel: "rome",
    plan: {
      summary: "로마로 내려와 콜로세움에서 트레비 분수까지, 고대 로마의 한가운데를 걷습니다.",
      stops: [{ city: "로마", arrive: "피렌체에서 전용 차량으로 약 3시간 30분", places: placesOf(9, "로마") }],
      dishes: home[8].dishes,
      notes: home[8].notes?.filter((note) => note.includes("저녁 메뉴")),
    },
    meals: ["호텔식 또는 도시락", WESTERN, "현지식[한식]"],
    optionsFrom: 9,
  },
  {
    cities: ["로마"],
    art: "바티칸 박물관",
    air: "트리니티항공 직항, 로마에서 인천",
    plan: {
      summary: "바티칸 박물관과 성 베드로 대성당 안으로 들어간 뒤, 공항으로 갑니다.",
      stops: [{ city: "로마", places: placesOf(8, "로마") }],
      notes: [
        ...(home[8].notes ?? []).filter((note) => !note.includes("저녁 메뉴") && !note.includes("오전과 오후")),
        "수요일 오전에 교황 알현 행사가 있으면 대성당은 행사가 끝난 뒤에 들어갑니다.",
      ],
    },
    meals: ["호텔식", WESTERN, "기내식"],
  },
  { ...arrival, air: "트리니티항공" },
];

const plans = {
  parisToRome: { title: "파리 → 로마", lead: "파리에서 2박, 로마에서 1박", days: build(parisToRome) },
  romeToParis: { title: "로마 → 파리", lead: "로마에서 2박, 파리에서 1박", days: build(romeToParis) },
} satisfies Record<string, PlanB>;

/** 출발일에서 며칠 뒤의 날짜. 예: 5월 14일(금) */
function dateAfter(start: string, days: number) {
  const date = new Date(`${start}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return `${date.getUTCMonth() + 1}월 ${date.getUTCDate()}일(${"일월화수목금토"[date.getUTCDay()]})`;
}

/** 출발일을 더하려면 여기에 한 줄 넣는다. 파리 리옹역 공사(5월 6–9, 15–16, 22–23일)에 열차를 타지 않는지 확인한다. */
const schedule: [start: string, plan: keyof typeof plans][] = [
  ["2027-05-12", "parisToRome"],
  ["2027-05-19", "romeToParis"],
  ["2027-05-26", "parisToRome"],
  ["2027-06-02", "romeToParis"],
];

export const departures = schedule.map(([id, key]) => {
  const plan: PlanB = plans[key];
  return {
    ...plan,
    id,
    start: dateAfter(id, 0),
    back: dateAfter(id, plan.days.length - 1),
    days: plan.days.map((item, i) => ({ ...item, day: { ...item.day, date: dateAfter(id, i) } })),
  };
});
