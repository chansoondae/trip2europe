/**
 * 8박 10일 일정에서 베네치아를 뺀 7박 9일. 로마에서 시작하는 일정과 파리에서 시작하는 일정 두 가지다.
 * 장소 설명은 itinerary.ts, 호텔·식사·선택관광은 tours/*.json을 그대로 쓴다.
 * 두 일정 모두 트리니티항공 직항을 타고 수요일에 출발해 다음 주 목요일에 돌아온다. 방향은 한 주씩 번갈아 바뀐다.
 * 저녁에 도착하므로 첫날은 관광이 없다.
 * 파리→로마의 항공 시각(TW401, TW406)은 2025~2026년 여름 시간표에서 옮긴 예정 시각이다. 2027년 시간표가 나오면 고친다.
 * 요금은 아직 정해지지 않았다.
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
/** 첫 번째 호텔과 동급 호텔. 이름과 성급은 8박 10일과 같다. */
export type PlanHotel = Spot & {
  city: string;
  /** 나라 색. 일정표의 벽 색과 같다. */
  wall: "france" | "swiss" | "italy";
  others: Spot[];
  /** 시내 중심으로 삼은 곳 */
  center: Spot;
  /** 시내 중심과 함께 지도에 표시할 관광지 */
  sights?: Spot[];
};

/** 8박 10일에서 그 도시에 묵는 날 */
const HOME_DAY = { paris: 2, interlaken: 4, milan: 5, florence: 7, rome: 8 };
type City = keyof typeof HOME_DAY;
const homeDay = (day: number) => tours[0].days[day - 1];
/** TGV 리리아가 서는 리옹역에서 걸어가는 호텔 */
const parisHotels: Hotel[] = [
  { name: "이비스 파리 가르 드 리옹 디드로", nameEn: "ibis Paris Gare de Lyon Diderot", stars: 3 },
  { name: "이비스 스타일스 파리 가르 드 리옹 TGV", nameEn: "ibis Styles Paris Gare de Lyon TGV", stars: 3 },
  { name: "이비스 스타일스 파리 가르 드 리옹 바스티유", nameEn: "ibis Styles Paris Gare de Lyon Bastille", stars: 3 },
];
/**
 * 8박 10일의 호텔 목록. 파리는 따로 정한다. 인터라켄에는 시내에 있는 센트럴 콘티넨탈을 세 번째에 더하고, 피렌체는 몬테카티니의 호텔을 맨 앞에 두고 93km 떨어진 그랜드 호텔 테르메와 로마에 있는 아이 트리앙골리를 뺀다.
 * 로마는 바티칸에서 가까운 두 곳만 남긴다.
 */
const hotelsIn = (city: City): Hotel[] => {
  if (city === "paris") return parisHotels;
  const list = homeDay(HOME_DAY[city]).hotels;
  if (city === "interlaken") return list.toSpliced(2, 0, { name: "호텔 센트럴 콘티넨탈", nameEn: "Hotel Central Continental", stars: 3 });
  if (city === "rome") return list.filter(({ nameEn }) => ["ERGIFE PALACE", "BELSTAY ROMA AURELIA"].includes(nameEn));
  if (city === "florence") return list.filter(({ name, nameEn }) => nameEn !== "Grand Hotel Terme" && !name.includes("트리앙골리")).toSorted((a, b) => Number(b.nameEn.includes("Columbia")) - Number(a.nameEn.includes("Columbia")));
  return list;
};
const nameIn = (city: City) => hotelsIn(city)[0].name;

/** 동급 호텔 위치(구글 지도에서 확인). 여기에 없는 호텔은 지도에 나오지 않는다. */
const SPOTS: Record<string, Omit<Spot, "name">> = {
  "ibis Styles Paris Gare de Lyon TGV": { query: "ibis Styles Paris Gare de Lyon TGV, 28 bis Boulevard Diderot, 75012 Paris", at: [48.845916, 2.375592] },
  "ibis Styles Paris Gare de Lyon Bastille": { query: "ibis Styles Paris Gare de Lyon Bastille, 52 Avenue Ledru-Rollin, 75012 Paris", at: [48.848135, 2.372013] },
  "Essential by Dorint Interlaken": { query: "Essential by Dorint Interlaken, Rugenparkstrasse 8/10, 3800 Interlaken", at: [46.6815929, 7.8514765] },
  Eigerblick: { query: "Eigerblick Hotel Grindelwald, Tuftbach 2, 3818 Grindelwald", at: [46.6288119, 8.0233388], far: true },
  "HOTEL FALKEN WENGEN": { query: "Hotel Falken, Waldbort, 3823 Wengen", at: [46.6050464, 7.9239391], far: true },
  "Hotel Central Continental": { query: "Hotel Central Continental, Bahnhofstrasse 43, 3800 Interlaken", at: [46.6843269, 7.8506397] },
  "Just Hotel Lomazzo Fiera": { query: "Just Hotel Lomazzo, Via Ceresio 49, 22074 Lomazzo", at: [45.7098998, 9.0249575] },
  "UNAHOTELS Varese": { query: "UNA Hotels Varese, Via Francesco Albani 73, 21100 Varese", at: [45.834112, 8.8298894] },
  "HOTEL DELLA ROTONDA": { query: "Della Rotonda, Via Novara 53, 21047 Saronno", at: [45.6223494, 9.0169897] },
  "MERIDIANA COUNTRY": { query: "Hotel Meridiana Country, Via di Barberino 253, 50041 Calenzano", at: [43.9220044, 11.2053984] },
  Charme: { query: "Charme Hotel, Via delle Badie 228/1, 59100 Prato", at: [43.8581226, 11.0981142] },
  "ERGIFE PALACE": { query: "Ergife Palace Hotel, Largo Lorenzo Mossa 8, 00165 Roma", at: [41.8920561, 12.4193217] },
  "BELSTAY ROMA AURELIA": { query: "BELSTAY ROMA AURELIA, Via Bogliasco 27, 00165 Roma", at: [41.8876424, 12.4002347] },
};
const othersIn = (city: City): Spot[] =>
  hotelsIn(city)
    .slice(1)
    .filter(({ nameEn }) => nameEn in SPOTS)
    .map(({ name, nameEn }) => ({ name, ...SPOTS[nameEn] }));

export const hotels: Record<City, PlanHotel> = {
  paris: {
    city: "파리",
    wall: "france",
    name: nameIn("paris"),
    others: othersIn("paris"),
    query: "ibis Paris Gare de Lyon Diderot 12ème, 31 bis Boulevard Diderot, 75012 Paris",
    at: [48.846341, 2.376621],
    center: { name: "노트르담 대성당", query: "Cathédrale Notre-Dame de Paris, Paris", at: [48.8529682, 2.3499021] },
    sights: [{ name: "리옹역", query: "Gare de Lyon, Paris", at: [48.8443818, 2.3748001] }],
  },
  interlaken: {
    city: "인터라켄",
    wall: "swiss",
    name: nameIn("interlaken"),
    others: othersIn("interlaken"),
    query: "The Guesthouse by The Hey Hotel, Höheweg 7, 3800 Interlaken",
    at: [46.6852934, 7.8549084],
    center: { name: "회에마테 공원", query: "Höhematte Park, Interlaken", at: [46.6864092, 7.8598769] },
  },
  milan: {
    city: "밀라노",
    wall: "italy",
    name: nameIn("milan"),
    others: othersIn("milan"),
    query: "Hotel ibis Milano Fiera, Via Pirelli 4, 20045 Lainate",
    at: [45.5629911, 9.0308007],
    center: { name: "밀라노 두오모", query: "Duomo di Milano, Milano", at: [45.4642, 9.19] },
  },
  florence: {
    city: "피렌체",
    wall: "italy",
    name: nameIn("florence"),
    others: othersIn("florence"),
    query: "Hotel Columbia Wellness Spa, Corso Roma 19, 51016 Montecatini Terme",
    at: [43.883817, 10.769358],
    center: { name: "피렌체 두오모", query: "Cattedrale di Santa Maria del Fiore, Firenze", at: [43.7731, 11.256] },
  },
  rome: {
    city: "로마",
    wall: "italy",
    name: nameIn("rome"),
    others: othersIn("rome"),
    ...SPOTS["ERGIFE PALACE"],
    center: { name: "콜로세움", query: "Colosseo, Piazza del Colosseo, Roma", at: [41.8902102, 12.4922309] },
    sights: [{ name: "바티칸", query: "Basilica di San Pietro, Città del Vaticano", at: [41.9021667, 12.4539367] }],
  },
};

type PlanDay = {
  brief: string;
  /** lib/art.ts의 match 값 */
  art?: string;
  hotel?: City;
  /** 항공사와 구간. 시각이 정해지면 day.flights를 쓴다. */
  air?: string;
  plan: Plan;
  day: Day;
};
export type PlanB = { title: string; lead: string; days: PlanDay[] };

/** 8박 10일 원고에서 그날 그 도시의 장소만 가져온다. */
const placesOf = (day: number, city: string): Place[] => home[day].stops.find((stop) => stop.city === city)?.places ?? [];

type Draft = {
  cities: string[];
  /** 한눈에 보기에 쓰는 핵심 일정 */
  brief: string;
  art?: string;
  hotel?: City;
  air?: string;
  flights?: Flight[];
  plan: Plan;
  /** 조식, 중식, 석식 순서. 빈 문자열은 표시하지 않는다. */
  meals: [string, string, string];
};
const build = (drafts: Draft[]): PlanDay[] =>
  drafts.map(({ cities, brief, art, hotel, air, flights, plan, meals }, i) => ({
    brief,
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
      options: [],
      hotels: hotel ? hotelsIn(hotel) : [],
      meals: Object.fromEntries(
        (["조식", "중식", "석식"] as const).flatMap((name, j) => (meals[j] ? [[name, { menu: meals[j], special: false }]] : [])),
      ),
    },
  }));

const WESTERN = "현지식[양식]";
/** 각자 사 먹는 식사. 화면에 붉은색으로 나온다. */
const FREE_MEAL = "자유식";
const flightNote = "항공 시각은 예정이며, 항공사 일정이 확정되면 바뀔 수 있습니다.";
const arrival: Draft = {
  cities: ["인천"],
  brief: "오후에 인천 도착",
  plan: { summary: "인천국제공항에 도착합니다. 여행이 끝나는 날입니다.", stops: [] },
  meals: ["기내식", "", ""],
};
/** 파리에서 하루에 보는 세 곳. 두 방향이 함께 쓴다. */
const parisStops: Plan["stops"] = [
  {
    city: "파리",
    places: [
      { name: "루브르 박물관", main: true, mode: "내부 관람, 입장료 포함", text: "〈모나리자〉와 〈밀로의 비너스〉가 있는 박물관입니다. 가이드와 함께 대표작을 둘러봅니다." },
      { name: "오르세 미술관", main: true, mode: "내부 관람, 입장료 포함", text: "옛 기차역을 고친 미술관으로, 모네와 르누아르, 반 고흐의 그림이 모여 있습니다." },
      { name: "에펠탑", main: true, mode: "외관 관람", text: "1889년 만국박람회 때 세운 철탑입니다. 탑이 잘 보이는 곳에서 사진을 찍습니다." },
    ],
  },
];
const parisNotes = [
  "루브르와 오르세는 사전 예약으로 진행하며, 예약 시간에 따라 관광 순서가 바뀔 수 있습니다.",
  "오르세는 밖에서 설명을 들은 뒤 안에서는 수신기를 쓰며 자유롭게 관람합니다.",
  "단체 예약이 어렵거나 휴관하면 다른 미술관으로 바뀔 수 있습니다.",
  "전시실 사정에 따라 볼 수 있는 작품이 달라질 수 있습니다.",
];

/** 스위스 전문가가 인터라켄에 도착하는 날부터 떠나는 날까지 사흘을 함께한다. 두 방향이 함께 쓴다. */
const swissGuide = "스위스 전문가 차가운순대";
const hikingDay: Plan = {
  summary: `${swissGuide}와 함께 걸으며 아이거, 묀히, 융프라우 3봉을 제대로 느껴 봅니다.`,
  stops: [
    {
      city: "인터라켄",
      places: [
        { name: "융프라우 하이킹", main: true, text: `${swissGuide}가 융프라우, 피르스트, 멘리헨, 하더 쿨름, 뮈렌 등에서 그날 상황에 맞는 코스를 골라 안내합니다.` },
        ...placesOf(4, "인터라켄")
          .filter(({ name }) => name.includes("VIP 패스"))
          .map(({ name }): Place => ({ name, mode: "요금 포함", text: "융프라우요흐를 한 번 왕복하고, 이 지역의 산악열차와 케이블카를 탈 수 있는 패스입니다." })),
      ],
    },
  ],
  notes: [
    "하이킹은 날씨, 눈 상태, 일행의 체력에 따라 코스가 바뀌거나 취소될 수 있습니다.",
    "걷기 편한 신발과 바람막이 같은 겉옷을 준비해 주세요.",
    // 융프라우요흐 좌석은 여행사가 예약하므로 손님에게 안내하지 않는다.
    ...(home[4].notes ?? []).filter((note) => !note.includes("좌석을 예약")),
  ],
};
/** 스위스에 도착한 오후. 두 방향이 함께 쓴다. */
const swissArrival: Place[] = [
  { name: "그린델발트 탐방", main: true, text: `아이거 북벽 바로 아래에 있는 산악 마을입니다. ${swissGuide}와 함께 둘러봅니다.` },
  { name: swissGuide, text: "오늘부터 모레까지 사흘 동안 함께합니다. 내일은 융프라우 하이킹을 합니다." },
];

/** 벤츠 밴 투어는 8박 10일에서는 선택관광이지만 여기서는 요금에 포함한다. */
const romeCity: Place[] = [
  { name: "로마 벤츠 투어", main: true, mode: "요금 포함", text: "벤츠 밴을 타고 약 3시간 동안 콜로세움에서 트레비 분수까지 로마 시내를 편하게 둘러봅니다." },
  ...placesOf(9, "로마").map((place): Place => ({ ...place, main: undefined })),
];
const vatican = placesOf(8, "로마").map((place): Place =>
  place.name.startsWith("바티칸 박물관") ? { ...place, mode: "내부 관람, 우선 입장권 포함" } : place,
);
/** "개별 선택"은 원하는 사람만 가고 입장료를 각자 낸다. */
const optionalNote = "‘개별 선택’으로 표시한 곳은 원하는 분만 가며, 입장료는 각자 냅니다.";
/** 자유 시간 바로 앞에 개별 선택 장소를 넣는다. */
const withOptional = (places: Place[], ...optional: Place[]): Place[] => [
  ...places.filter(({ mode }) => mode !== "자유 시간"),
  ...optional,
  ...places.filter(({ mode }) => mode === "자유 시간"),
];
const operaMuseum: Place = {
  name: "두오모 오페라 박물관",
  mode: "개별 선택",
  text: "미켈란젤로가 말년에 깎은 〈반디니의 피에타〉와 기베르티의 〈천국의 문〉 원본이 있습니다.",
};
const bellTower: Place = {
  name: "조토의 종탑",
  mode: "개별 선택",
  text: "414개의 계단을 올라 두오모의 붉은 돔을 바로 옆에서 봅니다.",
};
const towerNote = "종탑은 시간을 정해 미리 예약해야 하며, 승강기가 없습니다.";
/** 밀라노는 시내를 보지 않고 잠만 잔다. */
const milanHotel: Place = { name: "호텔 도착", text: "시내 관광 없이 숙소로 바로 들어가 저녁을 먹고 쉽니다." };
const milanNotes = ["숙박 도시는 근처의 다른 도시로 바뀔 수 있습니다.", "밀라노 도착 시간은 도로 사정에 따라 늦어질 수 있습니다."];
const uffizi: Place = {
  name: "우피치 미술관",
  main: true,
  mode: "내부 관람, 입장료 포함",
  text: "보티첼리의 〈비너스의 탄생〉과 〈프리마베라〉가 있는, 르네상스 미술을 대표하는 미술관입니다.",
};

const romeToParis: Draft[] = [
  {
    cities: ["인천", "로마"],
    brief: "저녁에 로마 도착",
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
    brief: "바티칸, 성 베드로 대성당, 로마 벤츠 투어",
    art: "바티칸 박물관",
    hotel: "rome",
    plan: {
      summary: "바티칸 박물관과 성 베드로 대성당 안으로 들어간 뒤, 고대 로마의 한가운데를 걷습니다.",
      stops: [{ city: "로마", places: [...vatican, ...romeCity] }],
      notes: home[8].notes?.filter((note) => !note.includes("저녁 메뉴")),
    },
    meals: ["호텔식", WESTERN, FREE_MEAL],
  },
  {
    cities: ["로마", "피렌체"],
    brief: "우피치 미술관, 피렌체 두오모",
    art: "피렌체",
    hotel: "florence",
    plan: {
      ...home[7],
      summary: "르네상스가 시작된 도시입니다. 우피치에서 보티첼리의 그림을 보고, 언덕에서 피렌체를 내려다봅니다.",
      // 우피치는 월요일에 쉰다. 이 날은 금요일이라 볼 수 있다.
      stops: [{ city: "피렌체", arrive: "로마에서 전용 차량으로 약 3시간 30분", places: [uffizi, ...placesOf(7, "피렌체")] }],
      notes: ["우피치 미술관은 사전 예약으로 진행하며, 예약 시간에 따라 관광 순서가 바뀔 수 있습니다.", ...(home[7].notes ?? [])],
    },
    meals: ["호텔식 또는 도시락", WESTERN, "호텔식"],
  },
  {
    cities: ["피렌체", "밀라노"],
    brief: "피렌체 자유 시간, 저녁에 밀라노 숙소로",
    art: "밀라노",
    hotel: "milan",
    plan: {
      summary: "다시 피렌체로 나가 골목과 광장을 천천히 즐기고, 저녁에 밀라노 숙소로 바로 들어갑니다.",
      stops: [
        {
          city: "피렌체",
          places: [
            { name: "피렌체에서 보내는 자유 시간", main: true, text: "전날 보지 못한 곳을 찾아가거나, 가죽 시장과 골목의 공방을 둘러봅니다." },
            operaMuseum,
            bellTower,
          ],
        },
        { city: "밀라노", arrive: "피렌체에서 전용 차량으로 이동", places: [milanHotel] },
      ],
      notes: [optionalNote, towerNote, ...milanNotes],
    },
    meals: ["호텔식", FREE_MEAL, "호텔식"],
  },
  {
    cities: ["밀라노", "인터라켄"],
    brief: "알프스를 넘어 스위스로, 그린델발트 탐방",
    art: "툰 호수",
    hotel: "interlaken",
    plan: {
      summary: "알프스를 넘어 스위스로 들어갑니다. 오후에는 아이거 아래 마을 그린델발트를 둘러봅니다.",
      stops: [{ city: "인터라켄", arrive: "밀라노에서 전용 차량으로 약 4시간", places: swissArrival }],
      dishes: { 석식: home[3].dishes?.석식 },
      notes: ["호텔은 스위스의 다른 지역으로 바뀔 수 있습니다."],
    },
    meals: ["호텔식", FREE_MEAL, WESTERN],
  },
  {
    cities: ["인터라켄"],
    brief: "차가운순대와 융프라우 하이킹",
    art: "인터라켄",
    hotel: "interlaken",
    plan: hikingDay,
    meals: ["호텔식", FREE_MEAL, "현지식[한식]"],
  },
  {
    cities: ["인터라켄", "바젤", "파리"],
    brief: "오전까지 그린델발트, TGV Lyria로 파리까지",
    art: "파리",
    hotel: "paris",
    plan: {
      summary: `${swissGuide}와 함께하는 마지막 날입니다. 오전까지 그린델발트를 즐기고, 바젤에서 저녁 열차를 타고 파리로 갑니다.`,
      stops: [
        {
          city: "인터라켄",
          places: [{ name: "오전까지 그린델발트", main: true, text: `${swissGuide}와 함께 아이거 아래 마을에서 스위스의 마지막 오전을 보냅니다.` }],
        },
        {
          city: "바젤",
          arrive: "인터라켄에서 전용 차량으로 이동",
          places: [
            { name: "TGV Lyria 9230", mode: "요금 포함", text: "바젤 18:34 출발, 파리 21:37 도착 예정입니다." },
          ],
        },
        { city: "파리", arrive: "바젤에서 TGV Lyria로 3시간 3분", places: [{ name: "호텔 도착", text: "리옹역에 내려 호텔까지 걸어갑니다." }] },
      ],
      notes: ["열차 시간은 현지 사정에 따라 바뀔 수 있습니다."],
    },
    meals: ["호텔식", WESTERN, FREE_MEAL],
  },
  {
    cities: ["파리"],
    brief: "루브르, 오르세, 에펠탑, 저녁 비행기",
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
      summary: "루브르에서 오르세, 에펠탑까지. 파리의 대표 세 곳을 하루에 보고 공항으로 갑니다.",
      stops: parisStops,
      notes: [...parisNotes, "저녁 비행기 시간에 맞춰 관람 시간이 줄어들 수 있습니다."],
    },
    meals: ["호텔식", FREE_MEAL, "기내식"],
  },
  {
    ...arrival,
    air: "트리니티항공 TW402",
    plan: { ...arrival.plan, summary: "오후 3시 40분 인천국제공항에 도착합니다. 여행이 끝나는 날입니다." },
  },
];

const parisToRome: Draft[] = [
  {
    cities: ["인천", "파리"],
    brief: "저녁에 파리 도착",
    art: "파리",
    hotel: "paris",
    flights: [
      {
        airline: "트리니티항공",
        number: "TW401",
        duration: "15시간",
        from: { time: "10:10", date: "수요일", city: "인천", code: "ICN" },
        to: { time: "18:10", date: "수요일", city: "파리", code: "CDG" },
      },
    ],
    plan: {
      summary: "트리니티항공 직항으로 파리에 갑니다. 저녁에 도착해 관광 없이 호텔로 이동해 쉽니다.",
      stops: [],
      notes: [flightNote],
    },
    meals: ["", "기내식", "기내식"],
  },
  {
    cities: ["파리"],
    brief: "루브르, 오르세, 에펠탑",
    art: "루브르 박물관",
    hotel: "paris",
    plan: {
      summary: "루브르에서 오르세, 에펠탑까지. 파리의 대표 세 곳을 하루에 봅니다.",
      stops: parisStops,
      dishes: { 석식: home[1].dishes?.석식 },
      notes: parisNotes,
    },
    meals: ["호텔식", FREE_MEAL, WESTERN],
  },
  {
    cities: ["파리", "로잔", "인터라켄"],
    brief: "TGV Lyria로 로잔까지, 그린델발트 탐방",
    art: "툰 호수",
    hotel: "interlaken",
    plan: {
      summary: "아침 열차로 국경을 넘어 로잔으로 갑니다. 오후에는 아이거 아래 마을 그린델발트를 둘러봅니다.",
      stops: [
        {
          city: "로잔",
          arrive: "파리에서 TGV Lyria로 3시간 43분",
          places: [{ name: "TGV Lyria 9261", mode: "요금 포함", text: "호텔에서 걸어서 리옹역으로 갑니다. 파리 07:54 출발, 로잔 11:37 도착 예정입니다." }],
        },
        { city: "인터라켄", arrive: "로잔에서 전용 차량으로 이동", places: swissArrival },
      ],
      dishes: { 석식: home[3].dishes?.석식 },
      notes: ["열차 시간은 현지 사정에 따라 바뀔 수 있습니다.", "호텔은 스위스의 다른 지역으로 바뀔 수 있습니다."],
    },
    meals: ["호텔식 또는 도시락", FREE_MEAL, WESTERN],
  },
  {
    cities: ["인터라켄"],
    brief: "차가운순대와 융프라우 하이킹",
    art: "인터라켄",
    hotel: "interlaken",
    plan: hikingDay,
    meals: ["호텔식", FREE_MEAL, "현지식[한식]"],
  },
  {
    cities: ["인터라켄", "밀라노"],
    brief: "오전까지 스위스, 저녁에 밀라노 숙소로",
    art: "밀라노",
    hotel: "milan",
    plan: {
      summary: "오전까지 스위스를 마음껏 즐기고, 알프스를 넘어 저녁에 밀라노 숙소로 바로 들어갑니다.",
      stops: [
        {
          city: "인터라켄",
          places: [
            {
              name: "오전까지 스위스 즐기기",
              main: true,
              text: `${swissGuide}와 함께하는 마지막 날입니다. 그날 상황에 맞는 코스를 골라 다닌 뒤 밀라노로 출발합니다.`,
            },
          ],
        },
        {
          city: "밀라노",
          arrive: "인터라켄에서 전용 차량으로 약 4시간",
          places: [milanHotel],
        },
      ],
      notes: milanNotes,
    },
    meals: ["호텔식", FREE_MEAL, "호텔식"],
  },
  {
    cities: ["밀라노", "피렌체"],
    brief: "피렌체 두오모, 미켈란젤로 광장",
    art: "피렌체",
    hotel: "florence",
    // 늘 월요일이라 우피치와 아카데미아가 쉰다. 월요일에 여는 두오모 오페라 박물관과 종탑을 본다.
    plan: {
      ...home[7],
      summary: "르네상스가 시작된 도시입니다. 두오모 주변을 걷고, 원하는 분은 미켈란젤로의 피에타를 보거나 종탑에 오릅니다.",
      stops: [
        {
          city: "피렌체",
          arrive: "밀라노에서 전용 차량으로 이동",
          places: withOptional(placesOf(7, "피렌체"), operaMuseum, bellTower),
        },
      ],
      notes: [
        optionalNote,
        towerNote,
        ...(home[7].notes ?? []),
      ],
      // 스테이크는 다음 날 점심에 먹는다.
      dishes: undefined,
    },
    meals: ["호텔식", FREE_MEAL, "호텔식"],
  },
  // 7일차는 늘 화요일이라 전날 쉰 우피치를 연다.
  {
    cities: ["피렌체", "로마"],
    brief: "우피치 미술관, 티본 스테이크, 저녁에 로마로",
    art: "포로 로마노",
    hotel: "rome",
    plan: {
      summary: "오전에 우피치에서 보티첼리를 만나고, 티본 스테이크로 점심을 먹은 뒤 로마로 내려갑니다.",
      stops: [
        { city: "피렌체", places: [uffizi] },
        {
          city: "로마",
          arrive: "피렌체에서 전용 차량으로 약 3시간 30분",
          places: [{ name: "호텔 도착", text: "저녁 무렵 도착해 관광 없이 쉽니다." }],
        },
      ],
      dishes: { 중식: "피오렌티나 티본 스테이크" },
      notes: ["우피치 미술관은 사전 예약으로 진행하며, 예약 시간에 따라 출발 시간이 바뀔 수 있습니다."],
    },
    meals: ["호텔식", WESTERN, FREE_MEAL],
  },
  // 8일차는 늘 수요일이다. 오전에는 교황 알현으로 대성당이 닫힐 수 있어 로마 시내를 먼저 본다.
  // 6월 2일(5월 26일 출발)은 republicDay에서 순서를 바꾼다.
  {
    cities: ["로마"],
    brief: "로마 벤츠 투어, 바티칸, 저녁 비행기",
    art: "바티칸 박물관",
    flights: [
      {
        airline: "트리니티항공",
        number: "TW406",
        duration: "11시간 55분",
        from: { time: "21:15", date: "수요일", city: "로마", code: "FCO" },
        to: { time: "16:10", date: "목요일", city: "다음 날 인천", code: "ICN" },
      },
    ],
    plan: {
      summary: "오전에는 로마 시내를, 오후에는 바티칸을 둘러보고 공항으로 갑니다.",
      stops: [{ city: "로마", places: [...romeCity, ...vatican] }],
      notes: [
        ...(home[8].notes ?? []).filter((note) => !note.includes("저녁 메뉴") && !note.includes("오전과 오후")),
        "수요일 오전에 교황 알현 행사가 있으면 대성당은 행사가 끝난 뒤에 들어갑니다.",
        flightNote,
        "비행기 시간이나 국경일 도로 통제에 따라 관광 순서와 장소가 바뀔 수 있습니다.",
      ],
    },
    meals: ["호텔식", WESTERN, "기내식"],
  },
  {
    ...arrival,
    air: "트리니티항공 TW406",
    plan: { ...arrival.plan, summary: "오후 4시 10분 인천국제공항에 도착할 예정입니다. 여행이 끝나는 날입니다." },
  },
];

const plans = {
  parisToRome: { title: "파리 → 로마", lead: "파리 2박, 로마 1박", days: build(parisToRome) },
  romeToParis: { title: "로마 → 파리", lead: "로마 2박, 파리 1박", days: build(romeToParis) },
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

/**
 * 5월 26일 출발의 8일차는 6월 2일 공화국 기념일이다. 오전에 콜로세움 주변이 행진으로 통제되어
 * 이 출발만 오전에 바티칸을, 오후에 로마 시내를 본다.
 */
const republicDay = (item: PlanDay): PlanDay => ({
  ...item,
  brief: "바티칸, 로마 벤츠 투어, 저녁 비행기",
  plan: {
    ...item.plan,
    summary: "오전에는 바티칸을, 오후에는 로마 시내를 둘러보고 공항으로 갑니다.",
    stops: [{ city: "로마", places: [...vatican, ...romeCity] }],
    notes: ["이날은 이탈리아 공화국 기념일이라 도로 통제에 따라 벤츠 투어 코스가 바뀔 수 있습니다.", ...(item.plan.notes ?? [])],
  },
});

export const departures = schedule.map(([id, key]) => {
  const plan: PlanB = plans[key];
  return {
    ...plan,
    id,
    start: dateAfter(id, 0),
    back: dateAfter(id, plan.days.length - 1),
    days: plan.days
      .map((item, i) => (id === "2027-05-26" && i === 7 ? republicDay(item) : item))
      .map((item, i) => ({ ...item, day: { ...item.day, date: dateAfter(id, i) } })),
  };
});
