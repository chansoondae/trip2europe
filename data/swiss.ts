/**
 * 스위스 그랜드 투어 6박 8일. 2027년 7월 3일(토) 출발, 7월 10일(토) 귀국.
 * 하나투어 상품(EWP142270703LXB, 2026-12-23 확인)을 바탕으로 아래 일정을 바꿨다.
 * - 2일차: 취리히 관광 대신 루체른에서 유람선을 타고 가서 리기산에 오른다. 취리히는 6일차 저녁에 걷는다.
 * - 6일차: 라인 폭포 대신 융프라우 지역으로 한 번 더 가서 피르스트에 오른다. 이동 시간은 자동차 경로로 어림한 값이다.
 * - 4일차: 수네가에서 곤돌라로 블라우헤르트까지 더 올라간다.
 * - 5일차: 시옹성은 밖에서만 보고, 내부 관람 대신 라보 포도밭에 간다. 라보 구간 이동 시간은 자동차 경로로 어림한 값이다.
 * 스위스 사진은 차가운순대가 찍었다(own). 글래시어3000만 위키미디어 공용 사진이다(photo).
 * 요금은 아직 정해지지 않았다.
 */
import type { PlanHotel } from "@/data/plan-b";
import type { Plan } from "@/data/itinerary";
import type { Artwork } from "@/lib/art";
import type { Day, Flight, Hotel } from "@/lib/tour";
import bachalpsee from "@/public/photos/swiss/bachalpsee.jpg";
import cliffWalk from "@/public/photos/swiss/first-cliff-walk.jpg";
import gondola from "@/public/photos/swiss/first-gondola.jpg";
import limmat from "@/public/photos/swiss/zurich-limmat.jpg";
import tram from "@/public/photos/swiss/zurich-tram-night.jpg";
import airport from "@/public/photos/swiss/zurich-airport-train.jpg";
import bridge from "@/public/photos/swiss/lucerne-chapel-bridge.jpg";
import chillon from "@/public/photos/swiss/chillon-castle.jpg";
import freddie from "@/public/photos/swiss/montreux-freddie.jpg";
import lavaux from "@/public/photos/swiss/lavaux-vineyard-path.jpg";
import lavauxVillage from "@/public/photos/swiss/lavaux-village.jpg";
import montreux from "@/public/photos/swiss/montreux-boat.jpg";
import cross from "@/public/photos/swiss/rigi-summit-cross.jpg";
import cruise from "@/public/photos/swiss/lucerne-lake-cruise.jpg";
import eiger from "@/public/photos/swiss/grindelwald-eiger.jpg";
import flag from "@/public/photos/swiss/jungfraujoch-flag.jpg";
import lakeside from "@/public/photos/swiss/leisee-lakeside.jpg";
import leisee from "@/public/photos/swiss/leisee-matterhorn.jpg";
import lion from "@/public/photos/swiss/lucerne-lion-monument.jpg";
import meadow from "@/public/photos/swiss/rigi-meadow.jpg";
import peakWalk from "@/public/photos/swiss/glacier3000-peak-walk.jpg";
import rigi from "@/public/photos/swiss/rigi-kulm.jpg";
import snow from "@/public/photos/swiss/jungfraujoch-snow.jpg";
import stars from "@/public/photos/swiss/matterhorn-stars.jpg";
import stellisee from "@/public/photos/swiss/stellisee-matterhorn.jpg";
import summit from "@/public/photos/swiss/rigi-summit-tower.jpg";
import sunrise from "@/public/photos/swiss/matterhorn-sunrise.jpg";
import suspension from "@/public/photos/swiss/glacier3000-bridge.jpg";
import wing from "@/public/photos/swiss/swiss-air-wing.jpg";

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;

/** 명화 자리에 거는 명소 사진. 화면에는 사진 이름, 찍은 사람, 라이선스가 나온다. */
type Photo = Artwork;
const photo = (wall: Photo["wall"], image: Photo["image"], title: string, author: string, license: string, alt: string, note: string, file: string): Photo => ({
  match: title,
  wall,
  image,
  title,
  artist: `사진 ${author}`,
  year: license,
  alt,
  note,
  source: commons(file),
});

/** 차가운순대가 찍은 사진. 화면에는 사진 이름과 찍은 곳이 나온다. */
const own = (image: Photo["image"], title: string, place: string, alt: string, note = "", more?: Photo["more"]): Photo => ({
  match: title,
  wall: "swiss",
  image,
  title,
  artist: place,
  year: "사진 차가운순대",
  alt,
  note,
  source: "차가운순대 촬영",
  more,
});

export const hero = own(stars, "별이 뜬 마테호른", "체르마트", "별이 가득한 밤하늘 아래 홀로 솟은 마테호른");

/** 이 여행에서 만나는 다섯 산. 가는 순서대로 적는다. 높이는 융프라우요흐는 역, 나머지는 정상이다. focus는 세로로 자를 때 남길 자리다. */
export const peaks = [
  { day: 2, name: "리기산", height: "1,798m", text: "유람선으로 호수를 건너고, 산악열차로 정상에 오릅니다.", image: meadow, focus: "94% 50%", alt: "구름바다가 내려다보이는 리기산 정상의 초록 풀밭" },
  { day: 3, name: "융프라우요흐", height: "3,454m", text: "유럽에서 가장 높은 기차역에서 만년설을 밟습니다.", image: flag, focus: "60% 50%", alt: "융프라우요흐 설원의 스위스 국기 옆에서 하늘을 올려다보는 여행자" },
  { day: 4, name: "마테호른", height: "4,478m", text: "블라우헤르트에 올라 호수에 비친 모습을 만납니다.", image: sunrise, focus: "52% 50%", alt: "봉우리 끝만 아침 햇살로 붉게 물든 마테호른" },
  { day: 5, name: "글래시어3000", height: "2,971m", text: "봉우리와 봉우리를 잇는 출렁다리를 건넙니다.", image: peakWalk, focus: "50% 40%", alt: "건너편 봉우리의 스위스 국기를 향해 뻗은 글래시어3000의 출렁다리", credit: "사진 Guy Delsaut, CC BY-SA 4.0" },
  { day: 6, name: "피르스트", height: "2,168m", text: "절벽을 따라 놓인 길에서 아이거를 마주 봅니다.", image: cliffWalk, focus: "20% 50%", alt: "절벽 바깥으로 뻗은 피르스트 클리프 워크와 맞은편의 아이거" },
];

const air = "스위스항공";
const outbound: Flight = {
  airline: air,
  number: "LX0123",
  duration: "13시간 10분",
  from: { time: "09:35", date: "7월 3일", city: "인천", code: "ICN" },
  to: { time: "15:45", date: "7월 3일", city: "취리히", code: "ZRH" },
};
const inbound: Flight = {
  airline: air,
  number: "LX0122",
  duration: "11시간 30분",
  from: { time: "13:20", date: "7월 9일", city: "취리히", code: "ZRH" },
  to: { time: "07:50", date: "7월 10일", city: "다음 날 인천", code: "ICN" },
};

/** 호텔. 위치는 오픈스트리트맵에서 주소로 찾았다. */
const hotel = (name: string, nameEn: string, stars: number): Hotel => ({ name, nameEn, stars });
const HOTELS = {
  zurich: hotel("인터시티호텔 취리히 공항", "IntercityHotel Zurich Airport", 4),
  lucerne: hotel("홀리데이 인 익스프레스 루체른 크리엔스", "Holiday Inn Express Luzern - Kriens", 3.5),
  interlaken: hotel("호텔 베르너호프", "Hotel Bernerhof", 3),
  sion: hotel("홀리데이 인 익스프레스 & 스위트 시옹", "Holiday Inn Express & Suites Sion", 3),
  bern: hotel("홀리데이 인 베른 웨스트사이드", "Holiday Inn Bern - Westside", 4),
};
type Stay = keyof typeof HOTELS;

const stay = (key: Stay, city: string, address: string, at: [number, number], center: PlanHotel["center"]): PlanHotel => ({
  city,
  wall: "swiss",
  name: HOTELS[key].name,
  query: `${HOTELS[key].nameEn}, ${address}`,
  at,
  others: [],
  center,
});
export const hotels: Record<Stay, PlanHotel> = {
  zurich: stay("zurich", "취리히", "Flughofstrasse 63, 8153 Rümlang", [47.4518164, 8.5391234], { name: "그로스뮌스터", query: "Grossmünster, Zürich", at: [47.3701214, 8.5439115] }),
  lucerne: stay("lucerne", "루체른", "Am Mattenhof 16, 6010 Kriens", [47.0268334, 8.2999016], { name: "카펠교", query: "Kapellbrücke, Luzern", at: [47.0518334, 8.307713] }),
  interlaken: stay("interlaken", "인터라켄", "Bahnhofstrasse 16, 3800 Interlaken", [46.6841405, 7.8522234], { name: "인터라켄 서역", query: "Interlaken West", at: [46.6827908, 7.851602] }),
  sion: stay("sion", "시옹", "Avenue de Tourbillon 18, 1950 Sion", [46.2285844, 7.3621575], { name: "시옹 구시가지", query: "Rue du Grand-Pont, Sion", at: [46.2344148, 7.3604416] }),
  bern: stay("bern", "베른", "Riedbachstrasse 96, 3027 Bern", [46.944141, 7.3740913], { name: "치트글로게 시계탑", query: "Zytglogge, Bern", at: [46.9479474, 7.4477951] }),
};

type Draft = {
  date: string;
  cities: string[];
  brief: string;
  photo?: Photo;
  hotel?: Stay;
  flights?: Flight[];
  air?: string;
  plan: Plan;
  /** 조식, 중식, 석식. 빈 문자열은 표시하지 않는다. */
  meals: [string, string, string];
};

const WESTERN = "현지식[양식]";
const KOREAN = "현지식[한식]";
const CHINESE = "현지식[중식]";
const FREE_MEAL = "자유식";
const swissHotelNote = "스위스는 에어컨이 없는 호텔이 많습니다.";
const altitude = "해발 3,000m 안팎이라 고산병 증세가 나타날 수 있으니 천천히 걸어 주세요.";
const weather = "날씨에 따라 일정이 바뀌거나 다른 전망대로 갈 수 있습니다.";

const drafts: Draft[] = [
  {
    date: "7월 3일(토)",
    cities: ["인천", "취리히"],
    brief: "스위스항공 직항으로 취리히 도착",
    photo: own(wing, "노을 속의 스위스항공", "취리히", "노을이 물든 활주로 위로 뻗은 스위스항공 비행기 날개", "취리히까지 갈아타지 않고 갑니다."),
    hotel: "zurich",
    flights: [outbound],
    plan: {
      summary: "스위스항공 직항으로 오후에 취리히에 도착해, 공항 가까운 호텔에서 쉽니다.",
      stops: [{ city: "취리히", places: [{ name: "호텔 도착", text: "관광 없이 호텔로 들어가 쉽니다." }] }],
      notes: ["오전 6시 35분 인천공항 제1여객터미널 3층에서 만날 예정입니다."],
    },
    meals: ["", "기내식", "샌드위치 도시락"],
  },
  {
    date: "7월 4일(일)",
    cities: ["취리히", "리기산", "루체른"],
    brief: "유람선 타고 리기산으로, 루체른 시내",
    photo: own(rigi, "리기산 정상", "리기 쿨름", "스위스 국기가 걸린 리기산 정상의 호텔과 산책로", "정상까지 산악열차가 다닙니다. 맑은 날에는 호수와 알프스 봉우리가 한눈에 들어옵니다.", [
      own(cruise, "유람선에서 건배", "루체른 호수", "유람선 뒤편에서 스위스 국기와 산, 호수를 배경으로 든 샴페인 잔"),
    ]),
    hotel: "lucerne",
    plan: {
      summary: "유람선으로 호수를 건너 ‘산의 여왕’ 리기산에 오릅니다. 오후에는 호수의 도시 루체른을 걷습니다.",
      stops: [
        {
          city: "리기산",
          arrive: "취리히에서 루체른까지 전용 차량으로 약 1시간",
          places: [
            {
              name: "루체른 호수 유람선",
              mode: "요금 포함",
              text: "루체른에서 배를 타고 리기산 아래 비츠나우까지 약 1시간 갑니다.",
            },
            {
              name: "리기산 등정",
              main: true,
              mode: "요금 포함",
              text: "비츠나우에서 산악열차로 오르내립니다. 고산병 걱정이 없는 높이라 첫날 오르기 좋습니다.",
              photos: [
                { image: summit, alt: "파란 하늘 아래 빨간 송신탑과 흰 호텔이 선 리기산 정상과 산책로", label: "리기산 정상" },
                { image: meadow, alt: "구름바다가 내려다보이는 리기산 정상의 초록 풀밭", label: "리기산의 풀밭" },
                { image: cross, alt: "나무 십자가가 선 리기산 전망대에서 알프스를 바라보는 사람들", label: "정상의 전망대" },
              ],
            },
          ],
        },
        {
          city: "루체른",
          arrive: "비츠나우에서 전용 차량으로 약 40분",
          places: [
            { name: "카펠교", main: true, mode: "외관 관람", text: "지붕 덮인 나무다리입니다. 다리 안쪽 천장에 옛 그림이 걸려 있습니다.", photos: [{ image: bridge, alt: "로이스강을 건너는 카펠교와 팔각 물탑, 강가의 옛 건물들", label: "카펠교와 물탑" }, { image: lion, alt: "바위 절벽에 새긴 죽어 가는 사자 조각과 그 앞의 연못", label: "빈사의 사자상" }] },
            { name: "빈사의 사자상", mode: "외관 관람", text: "프랑스 혁명 때 전사한 스위스 용병을 기리는 암벽 조각입니다." },
            { name: "무제크 성벽과 구시가지", mode: "외관 관람", text: "옛 성벽과 벽화가 그려진 집들을 둘러봅니다." },
            { name: "자유 시간", mode: "자유 시간", text: "구시가지와 호숫가에서 1~2시간을 보냅니다." },
          ],
        },
      ],
      notes: ["루체른 시내에서는 소지품을 잘 챙겨 주세요.", swissHotelNote],
    },
    meals: ["호텔식", WESTERN, WESTERN],
  },
  {
    date: "7월 5일(월)",
    cities: ["루체른", "그린델발트", "인터라켄"],
    brief: "융프라우요흐 등정, 그린델발트",
    photo: own(snow, "융프라우요흐 설원", "융프라우요흐", "스위스 국기가 휘날리는 융프라우요흐 설원에 선 여행자들", "해발 3,454m, 유럽에서 가장 높은 기차역이 있는 곳입니다. 7월에도 눈을 밟습니다.", [
      own(eiger, "아이거 아래 그린델발트", "그린델발트", "눈 덮인 아이거 아래 초록 언덕에 나무집이 모여 있는 그린델발트 마을"),
    ]),
    hotel: "interlaken",
    plan: {
      summary: "아이거 익스프레스와 산악열차로 유럽의 지붕 융프라우요흐에 오르고, 알프스 마을 그린델발트와 인터라켄에서 시간을 보냅니다.",
      stops: [
        {
          city: "그린델발트",
          arrive: "루체른에서 전용 차량으로 약 1시간 30분",
          places: [
            { name: "융프라우요흐", main: true, mode: "요금 포함", text: "아이거 익스프레스 케이블카와 산악열차로 오릅니다. 스핑크스 전망대까지 왕복 약 4~5시간 걸립니다." },
            { name: "그린델발트 마을", mode: "자유 시간", text: "아이거가 올려다보이는 마을에서 약 1시간을 보냅니다." },
          ],
        },
        {
          city: "인터라켄",
          arrive: "그린델발트에서 전용 차량으로 약 30분",
          places: [{ name: "자유 시간", mode: "자유 시간", text: "저녁 식사 전까지 시내를 둘러봅니다. 호텔도 시내에 있습니다." }],
        },
      ],
      dishes: { 석식: "삼겹살 또는 불고기 구이" },
      notes: [weather, altitude, swissHotelNote],
    },
    meals: ["호텔식", FREE_MEAL, KOREAN],
  },
  {
    date: "7월 6일(화)",
    cities: ["인터라켄", "체르마트", "시옹"],
    brief: "수네가와 블라우헤르트, 마테호른 호수 하이킹",
    photo: own(stellisee, "스텔리 호수에 비친 마테호른", "블라우헤르트", "두 바위 사이로 잔잔한 스텔리 호수에 거꾸로 비친 마테호른", "바람이 없고 맑은 날에는 해발 4,478m 봉우리가 호수에 그대로 비칩니다.", [
      own(sunrise, "아침 햇살을 받은 마테호른", "체르마트", "봉우리 끝만 아침 햇살로 붉게 물든 마테호른"),
    ]),
    hotel: "sion",
    plan: {
      summary: "자동차가 다니지 않는 산악 마을 체르마트에서 퐁뒤를 먹고, 수네가를 지나 블라우헤르트까지 올라 마테호른이 비치는 호수를 걷습니다.",
      stops: [
        {
          city: "체르마트",
          arrive: "인터라켄에서 태쉬까지 전용 차량으로 약 4시간 30분, 열차로 약 10분",
          places: [
            { name: "블라우헤르트와 스텔리 호수 하이킹", main: true, mode: "요금 포함", text: "푸니쿨라로 수네가까지, 곤돌라로 해발 2,571m 블라우헤르트까지 오릅니다. 스텔리 호수까지 걸어서 다녀오는 데 약 1시간 걸립니다." },
            {
              name: "수네가 전망대와 라이제 호수",
              mode: "요금 포함",
              text: "내려오는 길에 들러 마테호른을 한 번 더 봅니다.",
              photos: [
                { image: leisee, alt: "라이제 호수의 뗏목에 선 아이들과 호수에 비친 마테호른", label: "라이제 호수" },
                { image: lakeside, alt: "마테호른이 보이는 옥빛 라이제 호숫가", label: "호숫가 쉼터" },
              ],
            },
            { name: "반호프 거리와 성 마우리티우스 성당", mode: "외관 관람", text: "체르마트의 중심 거리와 마을 성당입니다." },
          ],
        },
        { city: "시옹", arrive: "태쉬까지 열차로 약 10분, 전용 차량으로 약 1시간 30분", places: [] },
      ],
      dishes: { 중식: "치즈 퐁뒤" },
      notes: ["버스로 오래 가는 날입니다.", "등산화와 편한 옷차림이 좋습니다.", "도착 시간과 곤돌라 운행에 따라 걷는 길이 짧아질 수 있습니다.", "날씨가 나빠 걷기 어려우면 체르마트에서 자유 시간을 보냅니다.", swissHotelNote],
    },
    meals: ["호텔식", WESTERN, WESTERN],
  },
  {
    date: "7월 7일(수)",
    cities: ["시옹", "레디아블르레", "몽트뢰", "라보", "베른"],
    brief: "글래시어3000, 몽트뢰, 라보 포도밭",
    photo: {
      ...photo("swiss", suspension, "글래시어3000의 피크 워크", "Abhi018", "CC BY-SA 4.0", "구름 위 바위 봉우리를 향해 뻗은 출렁다리 피크 워크", "두 봉우리를 잇는 길이 107m의 다리입니다. 맑은 날에는 마테호른과 몽블랑까지 보입니다.", "Suspension footbride at Scex Rouge (view to summit), Ormont-Dessus, Aigle District, canton Vaud, Switzerland 2015.jpg"),
      more: [own(lavaux, "라보 포도밭과 레만 호수", "라보", "레만 호수를 따라 비탈에 펼쳐진 라보 포도밭과 산책길")],
    },
    hotel: "bern",
    plan: {
      summary: "케이블카로 글래시어3000에 올라 전망대에서 점심을 먹고, 레만 호숫가의 몽트뢰를 지나 유네스코 세계유산 라보 포도밭을 걷습니다.",
      stops: [
        {
          city: "레디아블르레",
          arrive: "시옹에서 전용 차량으로 약 1시간 30분",
          places: [{ name: "글래시어3000과 피크 워크", main: true, mode: "요금 포함", text: "대형 케이블카로 올라 봉우리와 봉우리를 잇는 출렁다리를 건넙니다." }],
        },
        {
          city: "몽트뢰",
          arrive: "레디아블르레에서 전용 차량으로 약 1시간",
          places: [
            {
              name: "몽트뢰 호숫가와 시옹성",
              mode: "외관 관람",
              text: "호수 위에 선 시옹성을 밖에서 보고, 프레디 머큐리 동상이 있는 호숫가를 걷습니다.",
              photos: [
                { image: chillon, alt: "레만 호수 바위 위에 선 시옹성과 돌 방파제에서 노는 아이들", label: "시옹성" },
                { image: montreux, alt: "몽트뢰 앞 옥빛 레만 호수를 지나는 증기선", label: "몽트뢰와 레만 호수" },
                { image: freddie, alt: "레만 호수를 향해 주먹을 든 프레디 머큐리 동상의 뒷모습", label: "프레디 머큐리 동상" },
              ],
            },
          ],
        },
        {
          city: "라보",
          arrive: "몽트뢰에서 전용 차량으로 약 30분",
          places: [
            {
              name: "라보 포도밭",
              main: true,
              mode: "외관 관람",
              text: "레만 호수를 내려다보는 비탈에 계단처럼 이어진 포도밭으로, 유네스코 세계유산입니다. 포도밭 사이 길을 걷습니다.",
              photos: [{ image: lavauxVillage, alt: "포도밭 너머로 레만 호수가 보이는 라보의 마을", label: "포도밭 마을" }],
            },
          ],
        },
        { city: "베른", arrive: "라보에서 전용 차량으로 약 1시간 30분", places: [] },
      ],
      dishes: { 중식: "글래시어3000 전망대 레스토랑" },
      notes: [weather, altitude, swissHotelNote],
    },
    meals: ["호텔식", WESTERN, CHINESE],
  },
  {
    date: "7월 8일(목)",
    cities: ["베른", "그린델발트", "취리히"],
    brief: "피르스트와 바흐알프 호수, 취리히 저녁 산책",
    photo: own(bachalpsee, "바흐알프 호수", "그린델발트 피르스트", "바흐알프 호숫가 긴 의자에 앉아 설산을 바라보는 네 사람", "피르스트에서 걸어서 만나는 산 위의 호수입니다.", [
      own(limmat, "리마트강과 취리히 구시가지", "취리히", "리마트강 왼쪽에 그로스뮌스터의 쌍둥이 탑, 오른쪽에 프라우뮌스터의 초록 첨탑이 보이는 취리히"),
    ]),
    hotel: "zurich",
    plan: {
      summary: "마지막 산은 피르스트입니다. 융프라우 지역으로 한 번 더 가서 아이거를 마주 보고 걷고, 저녁에는 취리히를 산책합니다.",
      stops: [
        {
          city: "그린델발트",
          arrive: "베른에서 전용 차량으로 약 1시간 30분",
          places: [
            {
              name: "피르스트와 클리프 워크",
              main: true,
              mode: "요금 포함",
              text: "곤돌라로 약 25분 올라 해발 2,168m 전망대에 섭니다. 절벽을 따라 놓인 길에서 아이거를 마주 봅니다.",
              photos: [
                { image: cliffWalk, alt: "절벽 바깥으로 뻗은 피르스트 클리프 워크와 맞은편의 아이거", label: "클리프 워크" },
                { image: gondola, alt: "아이거를 배경으로 피르스트를 오르는 곤돌라", label: "피르스트 곤돌라" },
              ],
            },
            { name: "바흐알프 호수 하이킹", text: "호수까지 걸어서 다녀오는 데 약 2시간 걸립니다. 걷지 않는 분은 피르스트에서 자유 시간을 보냅니다." },
          ],
        },
        {
          city: "취리히",
          arrive: "그린델발트에서 전용 차량으로 약 2시간 30분",
          places: [
            {
              name: "취리히 저녁 산책",
              mode: "외관 관람",
              text: "저녁을 먹고 그로스뮌스터와 린덴호프, 반호프슈트라세를 걷습니다. 7월에는 밤 9시 무렵까지 밝습니다.",
              photos: [{ image: tram, alt: "가로등이 켜진 취리히 밤거리를 달리는 트램", label: "밤의 반호프슈트라세" }],
            },
          ],
        },
      ],
      dishes: { 석식: "김치찌개와 제육볶음" },
      notes: [weather, "등산화와 편한 옷차림이 좋습니다.", "저녁 산책은 도착 시간에 따라 짧아질 수 있습니다."],
    },
    meals: ["호텔식", WESTERN, KOREAN],
  },
  {
    date: "7월 9일(금)",
    cities: ["취리히"],
    brief: "귀국 비행기",
    photo: own(airport, "취리히 공항의 열차", "취리히 공항", "스위스 관광 문구가 붙은 취리히 공항 터미널 열차 안"),
    flights: [inbound],
    plan: { summary: "호텔에서 아침을 먹고 공항으로 가서, 오후 1시 20분 직항편으로 돌아옵니다.", stops: [] },
    meals: ["호텔식", "기내식", "기내식"],
  },
  {
    date: "7월 10일(토)",
    cities: ["인천"],
    brief: "아침에 인천 도착",
    air: `${air} LX0122`,
    plan: { summary: "오전 7시 50분 인천국제공항에 도착합니다. 여행이 끝나는 날입니다.", stops: [] },
    meals: ["", "", ""],
  },
];

export type SwissDay = { brief: string; photo?: Photo; hotel?: Stay; air?: string; plan: Plan; day: Day };

export const swiss = {
  title: "스위스 그랜드 투어",
  nights: "6박 8일",
  start: "2027년 7월 3일(토)",
  back: "2027년 7월 10일(토)",
  days: drafts.map(({ date, cities, brief, photo, hotel, flights, air, plan, meals }, i): SwissDay => ({
    brief,
    photo,
    hotel,
    air,
    plan,
    day: {
      day: i + 1,
      date,
      cities,
      highlights: [],
      flights: flights ?? [],
      stops: [],
      options: [],
      hotels: hotel ? [HOTELS[hotel]] : [],
      meals: Object.fromEntries(
        (["조식", "중식", "석식"] as const).flatMap((name, j) => (meals[j] ? [[name, { menu: meals[j], special: false }]] : [])),
      ),
    },
  })),
};

/** 같은 호텔에 이어서 묵는 날을 묶는다. */
export const stays = swiss.days
  .reduce<{ hotel: PlanHotel; from: number; to: number }[]>((list, { hotel }, i) => {
    const last = list.at(-1);
    if (!hotel) return list;
    if (last?.hotel === hotels[hotel]) last.to = i + 1;
    else list.push({ hotel: hotels[hotel], from: i + 1, to: i + 1 });
    return list;
  }, [])
  .map(({ hotel, from, to }) => ({ hotel, days: from === to ? `${from}일차` : `${from}–${to}일차` }));
