/**
 * 스위스 그랜드 투어 6박 8일. 2027년 7월 3일(토) 출발, 7월 10일(토) 귀국.
 * 하나투어 상품(EWP142270703LXA, 2026-12-24 확인) 일정을 그대로 따른다.
 * 스위스 사진은 차가운순대가 찍었다(own). 라인 폭포만 위키미디어 공용 사진이다(photo).
 * 요금은 아직 정해지지 않았다.
 */
import type { PlanHotel } from "@/data/plan-b";
import type { Plan } from "@/data/itinerary";
import type { Artwork } from "@/lib/art";
import type { Day, Flight, Hotel } from "@/lib/tour";
import limmat from "@/public/photos/swiss/zurich-limmat.jpg";
import nightChurch from "@/public/photos/swiss/zurich-night-grossmunster.jpg";
import nightRiver from "@/public/photos/swiss/zurich-night-limmat.jpg";
import tram from "@/public/photos/swiss/zurich-tram-night.jpg";
import airport from "@/public/photos/swiss/zurich-airport-train.jpg";
import bridge from "@/public/photos/swiss/lucerne-chapel-bridge.jpg";
import chillon from "@/public/photos/swiss/chillon-castle.jpg";
import freddie from "@/public/photos/swiss/montreux-freddie.jpg";
import montreux from "@/public/photos/swiss/montreux-boat.jpg";
import cross from "@/public/photos/swiss/rigi-summit-cross.jpg";
import eiger from "@/public/photos/swiss/grindelwald-eiger.jpg";
import railway from "@/public/photos/swiss/jungfrau-railway.jpg";
import ice from "@/public/photos/swiss/jungfraujoch-ice-palace.jpg";
import snowfield from "@/public/photos/swiss/jungfraujoch-snowfield.jpg";
import flag from "@/public/photos/swiss/jungfraujoch-flag.jpg";
import lion from "@/public/photos/swiss/lucerne-lion-monument.jpg";
import meadow from "@/public/photos/swiss/rigi-meadow.jpg";
import rigi from "@/public/photos/swiss/rigi-kulm.jpg";
import snow from "@/public/photos/swiss/jungfraujoch-snow.jpg";
import stars from "@/public/photos/swiss/matterhorn-stars.jpg";
import summit from "@/public/photos/swiss/rigi-summit-tower.jpg";
import ebs from "@/public/photos/swiss/gornergrat-ebs.jpg";
import kbs from "@/public/photos/swiss/gornergrat-kbs.jpg";
import frame from "@/public/photos/swiss/gornergrat-photo-frame.jpg";
import golden from "@/public/photos/swiss/matterhorn-golden.jpg";
import hikers from "@/public/photos/swiss/riffelsee-hikers.jpg";
import sunrise from "@/public/photos/swiss/matterhorn-sunrise.jpg";
import wing from "@/public/photos/swiss/swiss-air-wing.jpg";
import bern from "@/public/photos/swiss/bern-aare.jpg";
import oldTown from "@/public/photos/swiss/bern-old-town.jpg";
import untertor from "@/public/photos/swiss/bern-untertor-bridge.jpg";
import alphorn from "@/public/photos/swiss/gruyeres-alphorn.jpg";
import street from "@/public/photos/swiss/gruyeres-main-street.jpg";
import musegg from "@/public/photos/swiss/lucerne-musegg-wall.jpg";
import gruyeres from "@/public/photos/swiss/gruyeres-castle.jpg";
import rhinefalls from "@/public/photos/swiss/rhine-falls.jpg";
import rhineBoat from "@/public/photos/swiss/rhine-falls-boat.jpg";
import rhineRock from "@/public/photos/swiss/rhine-falls-rock.jpg";
import worth from "@/public/photos/swiss/rhine-falls-worth-castle.jpg";
import train from "@/public/photos/swiss/gornergrat-train.jpg";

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

/** 이 여행에서 만나는 세 산. 가는 순서대로 적는다. 높이는 융프라우요흐는 역, 리기산은 정상, 고르너그라트는 전망대다. focus는 세로로 자를 때 남길 자리다. */
export const peaks = [
  { day: 2, name: "리기산", height: "1,798m", text: "케이블카와 산악열차로 ‘산의 여왕’에 오릅니다.", image: meadow, focus: "94% 50%", alt: "구름바다가 내려다보이는 리기산 정상의 초록 풀밭" },
  { day: 3, name: "융프라우요흐", height: "3,454m", text: "유럽에서 가장 높은 기차역에서 만년설을 밟습니다.", image: flag, focus: "60% 50%", alt: "융프라우요흐 설원의 스위스 국기 옆에서 하늘을 올려다보는 여행자" },
  { day: 4, name: "고르너그라트", height: "3,089m", text: "산악열차로 올라 마테호른을 마주 봅니다.", image: train, focus: "50% 60%", alt: "마테호른을 배경으로 돌다리를 건너는 고르너그라트 산악열차" },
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
    brief: "리기산 등정, 루체른 시내",
    photo: own(rigi, "리기산 정상", "리기 쿨름", "스위스 국기가 걸린 리기산 정상의 호텔과 산책로", "케이블카와 산악열차로 오르내립니다. 맑은 날에는 호수와 알프스 봉우리가 한눈에 들어옵니다."),
    hotel: "lucerne",
    plan: {
      summary: "‘산의 여왕’ 리기산에 올라 산 중턱에서 점심을 먹고, 오후에는 호수의 도시 루체른을 걷습니다.",
      stops: [
        {
          city: "리기산",
          arrive: "취리히에서 비츠나우까지 전용 차량으로 약 1시간 30분",
          places: [
            {
              name: "리기산 등정",
              main: true,
              mode: "요금 포함",
              text: "케이블카와 산악열차로 약 2시간 30분 동안 다녀옵니다. 고산병 걱정이 없는 높이라 첫날 오르기 좋습니다.",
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
          arrive: "베기스에서 전용 차량으로 약 1시간",
          places: [
            { name: "카펠교", main: true, mode: "외관 관람", text: "지붕 덮인 나무다리입니다. 다리 안쪽 천장에 옛 그림이 걸려 있습니다.", photos: [{ image: bridge, alt: "로이스강을 건너는 카펠교와 팔각 물탑, 강가의 옛 건물들", label: "카펠교와 물탑" }, { image: lion, alt: "바위 절벽에 새긴 죽어 가는 사자 조각과 그 앞의 연못", label: "빈사의 사자상" }, { image: musegg, alt: "풀밭과 나무 사이로 길게 이어지는 무제크 성벽과 산책길", label: "무제크 성벽" }] },
            { name: "빈사의 사자상", mode: "외관 관람", text: "프랑스 혁명 때 전사한 스위스 용병을 기리는 암벽 조각입니다." },
            { name: "무제크 성벽과 구시가지", mode: "외관 관람", text: "옛 성벽과 벽화가 그려진 집들을 둘러봅니다." },
            { name: "자유 시간", mode: "자유 시간", text: "구시가지와 호숫가에서 2시간 안쪽으로 보냅니다." },
          ],
        },
      ],
      dishes: { 중식: "뢰스티와 막걸리, 리기산 LOK7 식당" },
      notes: ["케이블카 점검 기간에는 산악열차로만 오르내립니다.", "루체른 시내에서는 소지품을 잘 챙겨 주세요.", swissHotelNote],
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
            { name: "융프라우요흐", main: true, mode: "요금 포함", text: "아이거 익스프레스 케이블카와 산악열차로 오릅니다. 스핑크스 전망대까지 왕복 약 4~5시간 걸립니다.", photos: [
              { image: railway, alt: "눈 덮인 아이거와 묀히 아래 클라이네 샤이덱역에 선 빨간 산악열차", label: "클라이네 샤이덱역의 산악열차" },
              { image: snowfield, alt: "파란 하늘 아래 융프라우요흐 설원에 선 빨간 옷의 아이와 뒤편 바위 위의 스핑크스 전망대", label: "설원과 스핑크스 전망대" },
              { image: ice, alt: "Top of Europe이라고 새긴 융프라우요흐 얼음 궁전의 얼음 조각", label: "얼음 궁전" },
            ] },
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
    brief: "고르너그라트 전망대, 마테호른",
    photo: own(golden, "황금빛 마테호른", "체르마트", "어둠에 잠긴 체르마트 마을 위로 황금빛으로 물든 마테호른", "해발 4,478m. 맑은 날에는 고르너그라트 전망대에서 마주 보입니다."),
    hotel: "sion",
    plan: {
      summary: "자동차가 다니지 않는 산악 마을 체르마트에서 산악열차를 타고 고르너그라트에 올라 마테호른을 마주 봅니다.",
      stops: [
        {
          city: "체르마트",
          arrive: "인터라켄에서 태쉬까지 전용 차량으로 약 4시간 30분, 열차로 약 10분",
          places: [
            {
              name: "고르너그라트 전망대",
              main: true,
              mode: "요금 포함",
              text: "체르마트에서 산악열차를 타고 해발 3,089m까지 오릅니다. 마테호른과 빙하가 한눈에 들어옵니다.",
              photos: [
                { image: frame, alt: "마테호른이 들어오는 빨간 그랜드 투어 액자 앞에 선 아이와 고르너그라트 빙하", label: "고르너그라트의 그랜드 투어 액자" },
                { image: sunrise, alt: "봉우리 끝만 아침 햇살로 붉게 물든 마테호른", label: "아침 햇살을 받은 마테호른" },
                { image: hikers, alt: "마테호른이 비친 리펠 호숫가에 모인 여행자들", label: "리펠 호수 하이킹(이번 일정에는 없음)" },
              ],
            },
            {
              name: "방송에 나온 고르너그라트",
              text: "KBS와 EBS의 스위스 편에 나온 전망대와 산악열차입니다.",
              photos: [
                { image: kbs, alt: "KBS 걸어서 세계속으로에서 마테호른을 배경으로 초콜릿을 들어 보이는 아이", label: "KBS 〈걸어서 세계속으로〉" },
                { image: ebs, alt: "EBS 세계테마기행에서 고르너그라트 산악열차에 앉아 이야기하는 출연자", label: "EBS 〈세계테마기행〉" },
              ],
            },
            { name: "반호프 거리와 성 마우리티우스 성당", mode: "외관 관람", text: "체르마트의 중심 거리와 마을 성당입니다." },
          ],
        },
        { city: "시옹", arrive: "태쉬까지 열차로 약 10분, 전용 차량으로 약 1시간 30분", places: [] },
      ],
      notes: ["버스로 오래 가는 날입니다.", weather, altitude, swissHotelNote],
    },
    meals: ["호텔식", WESTERN, WESTERN],
  },
  {
    date: "7월 7일(수)",
    cities: ["시옹", "몽트뢰", "그뤼에르", "베른"],
    brief: "시옹성, 그뤼에르 치즈 마을, 베른",
    photo: own(gruyeres, "그뤼에르성", "그뤼에르", "파란 하늘 아래 언덕 위에 선 그뤼에르성의 돌벽과 둥근 탑", "치즈로 이름난 마을 그뤼에르의 언덕 위 성입니다.", [
      own(bern, "베른과 아레강", "베른", "옥빛 아레강이 휘감은 붉은 지붕의 베른 구시가지와 대성당 첨탑"),
    ]),
    hotel: "bern",
    plan: {
      summary: "레만 호수의 시옹성에 들어가 보고, 치즈 마을 그뤼에르에서 퐁뒤를 먹은 뒤 스위스의 수도 베른으로 갑니다.",
      stops: [
        {
          city: "몽트뢰",
          arrive: "시옹에서 전용 차량으로 약 1시간",
          places: [
            {
              name: "시옹성",
              main: true,
              mode: "내부 관람",
              text: "레만 호수 바위 위에 세운 중세의 성입니다. 한국어 안내기를 들으며 각자 둘러봅니다.",
              photos: [
                { image: chillon, alt: "레만 호수 바위 위에 선 시옹성과 돌 방파제에서 노는 아이들", label: "시옹성" },
                { image: montreux, alt: "몽트뢰 앞 옥빛 레만 호수를 지나는 증기선", label: "몽트뢰와 레만 호수" },
                { image: freddie, alt: "레만 호수를 향해 주먹을 든 프레디 머큐리 동상의 뒷모습", label: "프레디 머큐리 동상" },
              ],
            },
            { name: "레만 호숫가 산책", text: "프레디 머큐리 동상과 실내 시장을 지나 호숫가를 걷습니다." },
          ],
        },
        {
          city: "그뤼에르",
          arrive: "몽트뢰에서 전용 차량으로 약 1시간",
          places: [{ name: "그뤼에르 마을과 성", main: true, mode: "외관 관람", text: "언덕 위 옛 마을을 걸으며 그뤼에르성을 밖에서 봅니다.", photos: [
            { image: street, alt: "돌이 깔린 넓은 거리 양쪽으로 옛집과 식당이 늘어선 그뤼에르 마을", label: "그뤼에르 마을 거리" },
            { image: alphorn, alt: "그뤼에르 광장에서 스위스 국기를 돌리는 남자와 나란히 서서 알프호른을 부는 연주자들", label: "알프호른 공연이 열린 날" },
          ] }],
        },
        {
          city: "베른",
          arrive: "그뤼에르에서 전용 차량으로 약 1시간 30분",
          places: [{ name: "베른 구시가지와 장미 공원", main: true, mode: "외관 관람", text: "유네스코 세계유산인 옛 거리와 대성당을 보고, 아레강이 휘감은 시내를 언덕에서 내려다봅니다.", photos: [
            { image: oldTown, alt: "언덕에서 내려다본 베른 구시가지의 붉은 지붕과 대성당, 아레강", label: "언덕에서 본 구시가지" },
            { image: untertor, alt: "옥빛 아레강을 건너는 운터토어 다리와 강가의 탑", label: "운터토어 다리" },
          ] }],
        },
      ],
      dishes: { 중식: "치즈 퐁뒤" },
      notes: [swissHotelNote],
    },
    meals: ["호텔식", WESTERN, CHINESE],
  },
  {
    date: "7월 8일(목)",
    cities: ["베른", "샤프하우젠", "취리히"],
    brief: "라인 폭포와 라우펜성, 취리히 시내",
    photo: {
      ...photo("swiss", rhinefalls, "라인 폭포", "Kabelleger / David Gubler", "CC BY-SA 4.0", "철교 아래로 하얗게 쏟아지는 라인 폭포와 언덕 위의 라우펜성", "유럽에서 가장 큰 폭포입니다. 오른쪽 언덕 위의 라우펜성에 들어가 가까이에서 봅니다.", "SBB RABe 514 DTZ Rheinfall.jpg"),
      more: [own(limmat, "리마트강과 취리히 구시가지", "취리히", "리마트강 왼쪽에 그로스뮌스터의 쌍둥이 탑, 오른쪽에 프라우뮌스터의 초록 첨탑이 보이는 취리히")],
    },
    hotel: "zurich",
    plan: {
      summary: "라우펜성에서 라인 폭포를 가까이 보고, 오후에는 취리히 시내를 걷습니다.",
      stops: [
        {
          city: "샤프하우젠",
          arrive: "베른에서 전용 차량으로 약 2시간 30분",
          places: [
            { name: "라인 폭포와 라우펜성", main: true, mode: "내부 관람", text: "성에 들어가 쏟아지는 폭포를 바로 앞에서 봅니다.", photos: [
              { image: rhineRock, alt: "하얗게 쏟아지는 라인 폭포 한가운데 스위스 국기가 꽂힌 바위섬", label: "폭포 한가운데의 바위섬" },
              { image: worth, alt: "강가의 돌집 뵈르트성과 그 앞에 떠 있는 분홍색 유람선", label: "폭포 맞은편 뵈르트성" },
              { image: rhineBoat, alt: "노란 유람선 뱃머리 너머로 보이는 라인 폭포와 바위섬", label: "유람선에서 본 폭포(이번 일정에는 없음)" },
            ] },
            { name: "황금 황소의 집과 기사의 집", mode: "외관 관람", text: "벽화와 조각으로 꾸민 샤프하우젠의 옛집들입니다." },
          ],
        },
        {
          city: "취리히",
          arrive: "샤프하우젠에서 전용 차량으로 약 1시간 10분",
          places: [
            {
              name: "취리히 시내",
              main: true,
              mode: "외관 관람",
              text: "그로스뮌스터와 린덴호프, 반호프슈트라세를 걷습니다.",
              photos: [
                { image: nightChurch, alt: "불을 밝힌 그로스뮌스터의 쌍둥이 탑과 리마트강 가의 취리히 야경", label: "그로스뮌스터 야경" },
                { image: nightRiver, alt: "강가 건물의 불빛이 리마트강에 비친 취리히 구시가지의 밤", label: "리마트강 야경" },
                { image: tram, alt: "가로등이 켜진 취리히 밤거리를 달리는 트램", label: "반호프슈트라세의 트램" },
              ],
            },
          ],
        },
      ],
    },
    meals: ["호텔식", WESTERN, "현지식"],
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
