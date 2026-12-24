/**
 * 첫 화면의 파리·로마 8박 10일. 하나투어 상품(EWP161270515QRM, 2026-12-23 확인)의 일정을 따른다.
 * 2–5일차만 다르다. 2일차에는 루브르와 오르세를 모두 보고, 3일차에는 루체른 대신 라우터브루넨과 뮈렌(상황에 따라 라보)으로 간다.
 * 4일차는 자유 일정 대신 스위스 전문가 차가운순대와 융프라우 투어를 한다.
 * 5일차에는 그린델발트 피르스트에 오르고 밀라노는 시내를 보지 않고 잠만 잔다.
 * 장소 설명은 itinerary.ts, 항공편·호텔·식사·선택관광은 tours/*.json에서 가져온다.
 * 카타르항공으로 도하를 거쳐 가며, 토요일 새벽에 출발해 다음다음 월요일에 돌아온다.
 */
import { type Airport, type Day, findTour, type Hotel, longDate, meetingTime, type Tour } from "@/lib/tour";
import { itinerary, type Plan } from "./itinerary";
import { photos } from "./photos";

/** 지도에 표시할 곳. 이 아래 두 형식은 /swiss와 /swissart의 호텔 지도가 쓴다. */
export type Spot = {
  name: string;
  /** 구글 지도에서 찾을 이름과 주소 */
  query: string;
  /** 위도, 경도. 직선거리 계산에 쓴다. */
  at: [number, number];
  /** 너무 멀어 도시 지도의 첫 화면에는 넣지 않는다. 이름을 누르면 보인다. */
  far?: true;
};
/** 첫 번째 호텔과 동급 호텔. 이름과 성급은 tours/*.json과 같다. */
export type PlanHotel = Spot & {
  city: string;
  /** 나라 색. 일정표의 벽 색과 같다. */
  wall: "france" | "swiss" | "italy" | "germany" | "belgium" | "netherlands" | "spain" | "britain";
  others: Spot[];
  /** 시내 중심으로 삼은 곳 */
  center: Spot;
  /** 시내 중심과 함께 지도에 표시할 관광지 */
  sights?: Spot[];
};

/** 모든 회차가 함께 쓰는 요금(원). 싱글차지는 1인 객실 사용료다. */
export const price = { adult: 4_990_000, single: 800_000 };

/** 첫 화면에서 받는 출발일. 더하려면 lib/tour.ts의 tours에 있는 날짜를 한 줄 넣는다. */
const schedule = ["2027-05-15", "2027-05-29"];
const tourOn = (id: string): Tour => {
  const tour = findTour(id);
  if (!tour) throw new Error(`data/tours에 ${id} 출발 자료가 없습니다.`);
  return tour;
};

/** 일차마다 핵심 일정, 그림(lib/art.ts의 match 값) */
const outline: { brief: string; route?: string[]; art?: string }[] = [
  { brief: "오후에 파리 도착, 에펠탑, 개선문, 샹젤리제 거리", art: "파리" },
  { brief: "루브르, 오르세, 트로카데로 광장, 센강 유람선", art: "루브르 박물관" },
  { brief: "TGV Lyria로 제네바까지, 뮈렌(또는 라보)", route: ["파리", "제네바", "뮈렌"], art: "툰 호수" },
  { brief: "차가운순대와 함께하는 융프라우 투어", art: "인터라켄" },
  { brief: "그린델발트 피르스트, 오후에 밀라노 숙소로", art: "밀라노" },
  { brief: "산 마르코 광장, 탄식의 다리", art: "베네치아" },
  { brief: "피렌체 두오모, 미켈란젤로 광장", art: "피렌체" },
  { brief: "바티칸 박물관, 성 베드로 대성당", art: "바티칸 박물관" },
  { brief: "콜로세움, 포로 로마노, 트레비 분수, 오후 비행기", art: "포로 로마노" },
  { brief: "오후에 인천 도착" },
];

/** 원본의 피렌체 호텔 목록에서 피렌체와 멀리 떨어진 두 곳을 뺀다. 테르메는 93km 밖에, 아이 트리앙골리는 로마에 있다. */
const FAR_FROM_FLORENCE = ["Grand Hotel Terme", "Best Western Hotel I Triangoli"];
const hotelsOf = ({ day, hotels }: Day): Hotel[] => (day === 7 ? hotels.filter(({ nameEn }) => !FAR_FROM_FLORENCE.includes(nameEn)) : hotels);

export type PlanDay = {
  brief: string;
  /** 한눈에 보기에 적는 도시. 없으면 day.cities를 쓴다. */
  route?: string[];
  /** lib/art.ts의 match 값 */
  art?: string;
  plan: Plan;
  day: Day;
};
export type PlanB = { title: string; days: PlanDay[] };

/** 각자 사 먹는 식사. 원본의 "불포함"을 이렇게 바꿔 적는다. 화면에 붉은색으로 나온다. */
const FREE_MEAL = "자유식";

/** 원본은 인천공항을 "서울"로 적는다. */
const atIncheon = (airport: Airport): Airport => (airport.code === "ICN" ? { ...airport, city: "인천" } : airport);

/** 2일차. 원본은 루브르와 오르세 중 한 곳만 보지만, 여기서는 두 곳을 모두 본다. */
const parisDay: Plan = {
  summary: "루브르와 오르세를 모두 보고 에펠탑과 센강까지, 온전히 파리에서 보내는 하루입니다.",
  stops: [
    {
      city: "파리",
      places: [
        { name: "루브르 박물관", main: true, mode: "내부 관람, 입장료 포함", text: "〈모나리자〉와 〈밀로의 비너스〉가 있는 박물관입니다. 가이드와 함께 대표작을 둘러봅니다." },
        { name: "오르세 미술관", main: true, mode: "내부 관람, 입장료 포함", text: "옛 기차역을 고친 미술관으로, 모네와 르누아르, 반 고흐의 그림이 모여 있습니다." },
        ...itinerary[2].stops[0].places.filter(({ name }) => !name.includes("오르세")),
      ],
    },
  ],
  notes: [
    "루브르와 오르세는 사전 예약으로 진행하며, 예약 시간에 따라 관광 순서가 바뀔 수 있습니다.",
    ...(itinerary[2].notes ?? []).filter((note) => !note.includes("두 곳 모두") && !note.startsWith("루브르는") && !note.includes("수신기")),
  ],
};

/** 3일차. 원본의 루체른 대신 라우터브루넨으로 바로 가서 뮈렌에 오른다. */
const murrenDay: Plan = {
  ...itinerary[3],
  summary: "아침 고속열차로 국경을 넘어 폭포의 마을 라우터브루넨으로 갑니다. 절벽 위 마을 뮈렌에 올라 알프스를 마주합니다.",
  stops: [
    ...itinerary[3].stops.filter(({ city }) => city === "제네바"),
    {
      city: "라우터브루넨",
      arrive: "제네바에서 전용 차량으로 약 3시간",
      places: [
        { name: "라우터브루넨 마을", main: true, text: "깎아지른 절벽 사이에 놓인 골짜기 마을입니다. 높이 약 300m의 슈타우프바흐 폭포가 마을 바로 옆으로 떨어집니다." },
      ],
    },
    {
      city: "뮈렌",
      arrive: "라우터브루넨에서 케이블카와 산악열차로 이동",
      places: [
        { name: "뮈렌", main: true, mode: "요금 포함", text: "해발 약 1,640m 절벽 위에 있는 마을입니다. 아이거, 묀히, 융프라우 세 봉우리를 마주 보며 걷습니다." },
      ],
    },
    {
      city: "또는 라보",
      arrive: "현지 상황에 따라 라우터브루넨과 뮈렌 대신 가는 곳",
      places: [
        { name: "라보 포도밭", main: true, text: "레만 호수를 내려다보는 비탈에 계단처럼 이어진 포도밭으로, 유네스코 세계유산입니다. 제네바에서 전용 차량으로 약 1시간 걸립니다." },
      ],
    },
    { city: "인터라켄", arrive: "전용 차량으로 이동", places: [] },
  ],
  notes: ["날씨와 케이블카, 산악열차 운행 등 현지 상황에 따라 라우터브루넨과 뮈렌 대신 라보로 갈 수 있습니다.", ...(itinerary[3].notes ?? [])],
};

/** 4일차. 원본의 자유 일정 대신 차가운순대가 하루 동안 안내한다. */
const jungfrauDay: Plan = {
  summary: "스위스 전문가 차가운순대와 함께 아이거, 묀히, 융프라우 세 봉우리를 가까이에서 만나는 하루입니다.",
  stops: [
    {
      city: "인터라켄",
      places: [
        { name: "차가운순대와 함께하는 융프라우 투어", main: true, mode: "요금 포함", text: "스위스 전문가 차가운순대가 그날 날씨와 상황에 맞는 코스를 골라 하루 동안 안내합니다." },
        { name: "융프라우 VIP 패스", mode: "요금 포함", text: "융프라우요흐를 한 번 왕복하고, 이 지역의 산악열차와 케이블카를 탈 수 있는 패스입니다." },
      ],
    },
  ],
  notes: [
    "투어 코스는 날씨, 눈 상태, 일행의 체력에 따라 바뀔 수 있습니다.",
    "걷기 편한 신발과 바람막이 같은 겉옷을 준비해 주세요.",
    ...(itinerary[4].notes ?? []),
  ],
};

/** 5일차. 원본의 밀라노 시내 관광 대신 오전에 피르스트에 오르고, 밀라노에서는 저녁을 먹고 잠만 잔다. */
const firstDay: Plan = {
  summary: "오전에는 그린델발트에서 피르스트에 오릅니다. 오후에는 알프스를 넘어 이탈리아 밀라노로 갑니다.",
  stops: [
    {
      city: "그린델발트",
      arrive: "인터라켄에서 전용 차량으로 약 30분",
      places: [
        { name: "피르스트", main: true, mode: "요금 포함", text: "그린델발트에서 곤돌라를 타고 오르는 해발 2,168m의 전망대입니다. 아이거와 베터호른이 눈앞에 펼쳐집니다." },
      ],
    },
    {
      city: "밀라노",
      arrive: "그린델발트에서 전용 차량으로 약 4시간 30분",
      places: [{ name: "호텔 도착", text: "시내 관광 없이 저녁을 먹고 숙소에서 쉽니다." }],
    },
  ],
  dishes: { 석식: "이탈리아 정통 피자" },
  notes: [
    "피르스트는 날씨와 곤돌라 운행 사정에 따라 다른 곳으로 바뀔 수 있습니다.",
    "밀라노 도착 시간은 도로 사정에 따라 늦어질 수 있습니다.",
    "숙박 도시는 근처의 다른 도시로 바뀔 수 있습니다.",
  ],
};

/** 원본과 일정이 다른 날 */
const CHANGED: Record<number, Plan> = { 2: parisDay, 3: murrenDay, 4: jungfrauDay, 5: firstDay };
/** 원본에서 지나는 도시를 바꾼 날 */
const CITIES: Record<number, string[]> = {
  3: ["파리", "제네바", "라우터브루넨", "뮈렌", "인터라켄"],
  5: ["인터라켄", "그린델발트", "밀라노"],
};
/** 5일차는 원본의 점심(현지식)과 저녁(불포함)을 맞바꾼다. */
const mealsOf = ({ day, meals }: Day): Day["meals"] => (day === 5 ? { ...meals, 중식: meals.석식, 석식: meals.중식 } : meals);

/** 원본의 긴 선택관광 이름을 줄여 적는다. */
const OPTION_NAMES: Record<string, string> = {
  "루체른 유람선 투어": "루체른 유람선",
  "베네치아 대운하(수상택시) 투어": "베네치아 수상택시",
};

/** 융프라우요흐 좌석은 여행사가 예약하므로 손님에게 안내하지 않는다. */
const planOf = (day: number): Plan => {
  const plan = CHANGED[day] ?? itinerary[day];
  return {
    ...plan,
    stops: plan.stops.map((stop) => ({ ...stop, places: stop.places.map((place) => ({ ...place, photos: photos[day]?.[place.name] })) })),
    notes: plan.notes?.filter((note) => !note.includes("좌석을 예약")),
  };
};

/** 새벽 1시 20분 비행기라 전날 밤에 모인다. 하나투어 원본은 밤 9시 50분이지만 아트프렌즈는 밤 11시로 한다. */
const MEET = "밤 11시";
/** "5월 14일(금)" */
const eveOf = (tour: Tour): string => meetingTime(tour)?.split(" ").slice(0, 2).join(" ") ?? "출발 전날";

/** 1일차 맨 앞에 인천공항 집합을 넣는다. */
const withMeeting = (tour: Tour, plan: Plan): Plan => ({
  ...plan,
  summary: `전날 ${MEET}까지 인천공항에 모여 새벽 비행기를 탑니다. 도하를 거쳐 오후에 파리에 도착하고, 첫 저녁은 프랑스 전통 요리입니다.`,
  stops: [
    {
      city: "인천",
      places: [
        {
          name: "인천공항 집합",
          main: true,
          mode: "전날 밤 11시까지",
          text: `비행기가 ${longDate(tour.days[0].date)} 새벽 1시 20분에 떠나므로, 실제로는 전날인 ${eveOf(tour)} ${MEET}까지 인천공항 제1여객터미널로 오셔야 합니다.`,
        },
      ],
    },
    ...plan.stops.map((stop, i) => (i === 0 ? { ...stop, arrive: "도하에서 갈아타고 오후 2시 25분 도착" } : stop)),
  ],
});

const daysOf = (tour: Tour): PlanDay[] =>
  tour.days.map((day, i) => ({
    ...outline[i],
    plan: day.day === 1 ? withMeeting(tour, planOf(1)) : planOf(day.day),
    day: {
      ...day,
      date: longDate(day.date),
      cities: CITIES[day.day] ?? day.cities,
      // 루체른은 일정에서 뺐지만 유람선은 선택관광으로 남겨 둔다.
      options: day.options.map((option) => ({ ...option, title: OPTION_NAMES[option.title] ?? option.title })),
      flights: day.flights.map((flight) => ({ ...flight, from: atIncheon(flight.from), to: atIncheon(flight.to) })),
      hotels: hotelsOf(day),
      meals: Object.fromEntries(
        Object.entries(mealsOf(day)).map(([name, meal]) => [name, meal.menu === "불포함" ? { ...meal, menu: FREE_MEAL } : meal]),
      ),
    },
  }));

export const departures = schedule.map((id, i) => {
  const tour = tourOn(id);
  const days = daysOf(tour);
  return {
    title: "파리 → 로마",
    id,
    round: `${i + 1}차`,
    start: days[0].day.date,
    back: days[days.length - 1].day.date,
    /** 공항에서 만나는 때. 새벽 비행기라 출발 전날 밤이다. */
    meeting: `${eveOf(tour)} ${MEET}`,
    days,
  };
});
