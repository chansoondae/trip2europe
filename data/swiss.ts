/**
 * 스위스 일주 7박 9일. 2027년 6월 13일(일) 출발, 6월 21일(월) 귀국.
 * 일정, 식사, 호텔, 선택관광은 원본 상품(EWP172270613KEC, 2026-12-18 확인)에서 필요한 것만 옮겼다. 쇼핑 일정은 넣지 않았다.
 * 원본에 항공편 중간 시각(프랑크푸르트 도착·출발)이 없어 "미정"으로 둔다. 시각이 정해지면 flights만 고친다.
 * 사진은 위키미디어 공용에서 가져온 임시 사진이다. public/photos/swiss/의 같은 이름 파일로 바꾸면 그대로 쓰인다.
 * 요금은 아직 정해지지 않았다.
 */
import type { PlanHotel } from "@/data/plan-b";
import type { Plan } from "@/data/itinerary";
import type { Artwork } from "@/lib/art";
import type { Day, Flight, Hotel, Option } from "@/lib/tour";
import chillon from "@/public/photos/swiss/chillon.jpg";
import frankfurt from "@/public/photos/swiss/frankfurt.jpg";
import heidelberg from "@/public/photos/swiss/heidelberg.jpg";
import jungfraujoch from "@/public/photos/swiss/jungfraujoch.jpg";
import lucerne from "@/public/photos/swiss/lucerne.jpg";
import matterhorn from "@/public/photos/swiss/matterhorn.jpg";
import rhinefalls from "@/public/photos/swiss/rhinefalls.jpg";
import zermatt from "@/public/photos/swiss/zermatt.jpg";
import zurich from "@/public/photos/swiss/zurich.jpg";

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

export const hero = photo(
  "swiss",
  zermatt,
  "체르마트의 저녁과 마테호른",
  "Chensiyuan",
  "CC BY-SA 4.0",
  "불이 켜진 체르마트 마을 뒤로 마테호른이 솟아 있는 저녁 풍경",
  "",
  "1 zermatt evening 2022.jpg",
);

const air = "대한항공";
const outbound: Flight = {
  airline: air,
  number: "KE0945",
  duration: "",
  from: { time: "10:50", date: "6월 13일", city: "인천", code: "ICN" },
  to: { time: "미정", date: "6월 13일", city: "프랑크푸르트", code: "FRA" },
};
const inbound: Flight = {
  airline: air,
  number: "KE0946",
  duration: "",
  from: { time: "미정", date: "6월 20일", city: "프랑크푸르트", code: "FRA" },
  to: { time: "14:35", date: "6월 21일", city: "다음 날 인천", code: "ICN" },
};
const flightNote = "프랑크푸르트 도착·출발 시각은 항공 일정이 확정되면 안내합니다.";

/** 호텔. 위치는 오픈스트리트맵에서 주소로 찾았다. */
const hotel = (name: string, nameEn: string, stars: number): Hotel => ({ name, nameEn, stars });
const HOTELS = {
  heidelberg: hotel("호텔 ISG", "Hotel ISG Heidelberg", 3),
  bern: hotel("호텔 그라우홀츠", "Hotel Grauholz", 3.5),
  lucerne: hotel("호텔 로트하우스 루체른", "Hotel Rothaus Luzern", 3),
  karlsruhe: hotel("홀리데이 인 익스프레스 카를스루에 시티 파크", "Holiday Inn Express Karlsruhe - City Park", 3),
};
type Stay = keyof typeof HOTELS;

export const hotels: Record<Stay, PlanHotel> = {
  heidelberg: {
    city: "하이델베르크",
    wall: "germany",
    name: HOTELS.heidelberg.name,
    query: "ISG Hotel, Im Eichwald 19, 69126 Heidelberg",
    at: [49.3704219, 8.7057927],
    others: [],
    center: { name: "하이델베르크 고성", query: "Heidelberger Schloss, Heidelberg", at: [49.4104729, 8.7151965] },
  },
  bern: {
    city: "베른",
    wall: "swiss",
    name: HOTELS.bern.name,
    query: "Hotel Grauholz, Wolfackerweg 12, 3048 Worblaufen",
    at: [46.9899734, 7.4753888],
    others: [],
    center: { name: "치트글로게 시계탑", query: "Zytglogge, Bern", at: [46.9479474, 7.4477951] },
  },
  lucerne: {
    city: "루체른",
    wall: "swiss",
    name: HOTELS.lucerne.name,
    query: "Hotel Rothaus Luzern, Klosterstrasse 4, 6003 Luzern",
    at: [47.0497657, 8.3012511],
    others: [],
    center: { name: "카펠교", query: "Kapellbrücke, Luzern", at: [47.0518334, 8.307713] },
  },
  karlsruhe: {
    city: "카를스루에",
    wall: "germany",
    name: HOTELS.karlsruhe.name,
    query: "Holiday Inn Express Karlsruhe City Park, Zimmerstraße 8, 76137 Karlsruhe",
    at: [49.0009526, 8.423893],
    others: [],
    center: { name: "카를스루에 궁전", query: "Schloss Karlsruhe, Karlsruhe", at: [49.0135248, 8.4043592] },
  },
};

const option = (title: string, price: string, duration: string, minimum: string | null): Option => ({ title, price, duration, alternative: null, minimum });

type Draft = {
  date: string;
  cities: string[];
  brief: string;
  photo?: Photo;
  hotel?: Stay;
  flights?: Flight[];
  air?: string;
  plan: Plan;
  options?: Option[];
  /** 조식, 중식, 석식. 빈 문자열은 표시하지 않는다. */
  meals: [string, string, string];
};

const WESTERN = "현지식[양식]";
const FREE_MEAL = "자유식";
const swissHotelNote = "스위스는 에어컨이 없는 호텔이 많습니다.";

const drafts: Draft[] = [
  {
    date: "6월 13일(일)",
    cities: ["인천", "프랑크푸르트", "하이델베르크"],
    brief: "프랑크푸르트 도착, 하이델베르크로",
    photo: photo("germany", heidelberg, "하이델베르크 고성", "Motatcho", "CC BY-SA 4.0", "숲으로 덮인 언덕 위에 붉은 사암으로 지은 하이델베르크 고성", "내일 아침 네카강 건너편에서 이 성을 올려다봅니다.", "Heidelberg-2726936.jpg"),
    hotel: "heidelberg",
    flights: [outbound],
    plan: {
      summary: "대한항공 직항으로 프랑크푸르트에 내려, 대학의 도시 하이델베르크로 이동해 쉽니다.",
      stops: [{ city: "하이델베르크", arrive: "프랑크푸르트 공항에서 전용 차량으로 약 1시간 30분", places: [{ name: "호텔 도착", text: "관광 없이 호텔로 들어가 쉽니다." }] }],
      notes: [flightNote],
    },
    meals: ["", "기내식", FREE_MEAL],
  },
  {
    date: "6월 14일(월)",
    cities: ["하이델베르크", "샤프하우젠", "베른"],
    brief: "하이델베르크, 라인 폭포, 베른으로",
    photo: photo("swiss", rhinefalls, "라인 폭포", "Kabelleger / David Gubler", "CC BY-SA 4.0", "철교 아래로 하얗게 쏟아지는 라인 폭포와 언덕 위의 라우펜성", "유럽에서 가장 큰 폭포입니다. 라우펜성 맞은편에서 바라봅니다.", "SBB RABe 514 DTZ Rheinfall.jpg"),
    hotel: "bern",
    plan: {
      summary: "하이델베르크 구시가지를 걷고, 국경을 넘어 라인 폭포를 본 뒤 스위스의 수도 베른으로 갑니다.",
      stops: [
        {
          city: "하이델베르크",
          places: [
            { name: "칼 테오도르 다리", main: true, mode: "외관 관람", text: "네카강을 건너는 옛 다리입니다. 다리 위에서 언덕의 고성을 올려다봅니다." },
            { name: "하이델베르크 고성", mode: "외관 관람", text: "붉은 사암으로 지은 성으로, 시내에서 바라봅니다." },
          ],
        },
        {
          city: "샤프하우젠",
          arrive: "하이델베르크에서 전용 차량으로 약 2시간 30분",
          places: [
            { name: "라인 폭포", main: true, mode: "외관 관람", text: "라우펜성 맞은편에서 폭포를 바라보고 자유 시간을 보냅니다." },
            { name: "황금황소의 집, 기사의 집", mode: "외관 관람", text: "벽화와 퇴창으로 꾸민 샤프하우젠 구시가지의 옛 집들입니다." },
          ],
        },
        { city: "베른", arrive: "샤프하우젠에서 전용 차량으로 약 2시간 30분", places: [] },
      ],
      notes: ["베른 호텔은 시 외곽에 있습니다.", swissHotelNote],
    },
    meals: ["호텔식", WESTERN, WESTERN],
  },
  {
    date: "6월 15일(화)",
    cities: ["베른", "그뤼에르", "몽트뢰", "베른"],
    brief: "베른 구시가지, 그뤼에르 치즈 공장, 시옹성",
    photo: photo("swiss", chillon, "시옹성과 레만 호수", "Giles Laurent", "CC BY-SA 4.0", "해 질 녘 레만 호수 위에 떠 있는 듯한 시옹성과 뒤편의 설산", "호숫가 바위 위에 지은 중세의 성입니다. 오늘은 밖에서 봅니다.", "001 Chateau de Chillon and Dents du Midi Photo by Giles Laurent.jpg"),
    hotel: "bern",
    plan: {
      summary: "유네스코 세계유산인 베른 구시가지를 걷고, 그뤼에르에서 치즈를 맛본 뒤 레만 호숫가의 몽트뢰로 갑니다.",
      stops: [
        {
          city: "베른",
          places: [
            { name: "베른 구시가지", main: true, mode: "외관 관람", text: "아케이드가 이어진 중세 거리와 베른 대성당, 감옥탑을 둘러봅니다." },
            { name: "장미 공원", text: "아레강이 휘감아 도는 구시가지 전체가 내려다보이는 언덕입니다." },
          ],
        },
        {
          city: "그뤼에르",
          arrive: "베른에서 전용 차량으로 약 50분",
          places: [{ name: "그뤼에르 치즈 공장", main: true, mode: "내부 관람", text: "치즈를 만드는 과정을 보고, 공장 안 레스토랑에서 3코스로 점심을 먹습니다." }],
        },
        {
          city: "몽트뢰",
          arrive: "그뤼에르에서 전용 차량으로 약 40분",
          places: [
            { name: "시옹성", main: true, mode: "외관 관람", text: "레만 호수 위 바위에 세운 중세의 성입니다." },
            { name: "레만 호숫가 산책", text: "호숫가 산책로를 따라 걷습니다." },
          ],
        },
        // 같은 날 두 번 나오는 도시는 화면에서 key가 겹치므로 이름을 달리 쓴다.
        { city: "베른 숙소", arrive: "몽트뢰에서 전용 차량으로 약 1시간 20분", places: [] },
      ],
      dishes: { 중식: "그뤼에르 치즈 공장 레스토랑 3코스" },
      notes: [swissHotelNote],
    },
    options: [option("시옹성 내부 관광", "성인 40CHF / 아동 40CHF", "약 1시간 30분", "10명")],
    meals: ["호텔식", WESTERN, WESTERN],
  },
  {
    date: "6월 16일(수)",
    cities: ["베른", "체르마트", "베른"],
    brief: "체르마트에서 마테호른 조망",
    photo: photo("swiss", matterhorn, "마테호른", "chil / Zacharie Gros", "CC BY-SA 3.0", "푸른 하늘 아래 눈 덮인 삼각뿔 모양의 마테호른", "해발 4,478m. 체르마트 마을에서 정면으로 보입니다.", "Matterhorn from Domhütte - 2.jpg"),
    hotel: "bern",
    plan: {
      summary: "자동차가 다니지 않는 산악 마을 체르마트에서 마테호른을 바라보고 자유 시간을 보냅니다.",
      stops: [
        {
          city: "체르마트",
          arrive: "베른에서 태쉬까지 전용 차량으로 약 2시간 40분, 셔틀 열차로 약 10분",
          places: [
            { name: "마테호른 조망", main: true, mode: "외관 관람", text: "마을 곳곳에서 마테호른이 보입니다." },
            { name: "반호프 거리와 성 마우리티우스 성당", mode: "외관 관람", text: "체르마트의 중심 거리와 마을 성당입니다." },
            { name: "자유 시간", mode: "자유 시간", text: "점심을 먹고 마을을 둘러봅니다." },
          ],
        },
        { city: "베른 숙소", arrive: "체르마트에서 셔틀 열차와 전용 차량으로 약 2시간 50분", places: [] },
      ],
      notes: [swissHotelNote],
    },
    options: [option("고르너그라트 산악열차 등정", "성인 160CHF / 아동 100CHF", "약 2시간 30분", null)],
    meals: ["호텔식", FREE_MEAL, WESTERN],
  },
  {
    date: "6월 17일(목)",
    cities: ["베른", "인터라켄", "루체른"],
    brief: "융프라우요흐 등정, 루체른으로",
    photo: photo("swiss", jungfraujoch, "융프라우요흐 스핑크스 전망대", "Pmau", "CC BY-SA 4.0", "눈 덮인 융프라우 봉우리와 바위 위의 스핑크스 전망대", "해발 3,454m, 유럽에서 가장 높은 기차역이 있는 곳입니다.", "Sphinx et Jungfrau - img 06980.jpg"),
    hotel: "lucerne",
    plan: {
      summary: "아이거 익스프레스와 산악열차로 유럽의 지붕 융프라우요흐에 오르고, 저녁에 호수의 도시 루체른으로 갑니다.",
      stops: [
        {
          city: "인터라켄",
          arrive: "베른에서 전용 차량으로 약 1시간",
          places: [
            { name: "융프라우요흐", main: true, mode: "요금 포함", text: "아이거 익스프레스 케이블카와 산악열차로 오릅니다. 왕복 약 4~5시간 걸립니다." },
            { name: "자유 시간", mode: "자유 시간", text: "하산 후 인터라켄 시내에서 보냅니다." },
          ],
        },
        { city: "루체른", arrive: "인터라켄에서 전용 차량으로 약 1시간 20분", places: [] },
      ],
      dishes: { 석식: "치즈 퐁뒤" },
      notes: ["날씨에 따라 융프라우 일정이 바뀔 수 있습니다.", "해발 3,454m라 고산병 증세가 나타날 수 있으니 천천히 걸어 주세요.", swissHotelNote],
    },
    meals: ["호텔식", FREE_MEAL, WESTERN],
  },
  {
    date: "6월 18일(금)",
    cities: ["루체른"],
    brief: "리기산 등정, 루체른 시내",
    photo: photo("swiss", lucerne, "루체른 카펠교", "Sputniktilt", "CC BY-SA 3.0", "로이스강을 비스듬히 건너는 지붕 덮인 나무다리 카펠교와 팔각 물탑", "14세기에 놓인 나무다리입니다. 오후에 걸어서 건넙니다.", "Kapellenbrücke Luzern.jpg"),
    hotel: "lucerne",
    plan: {
      summary: "‘산의 여왕’ 리기산에 올라 전망대 레스토랑에서 점심을 먹고, 오후에는 루체른 구시가지를 걷습니다.",
      stops: [
        {
          city: "리기산",
          arrive: "루체른에서 비츠나우까지 전용 차량으로 약 30분",
          places: [{ name: "리기산 등정", main: true, mode: "요금 포함", text: "케이블카와 산악열차로 오르내립니다. 등하산이 짧고 고산병 걱정이 없는 산입니다." }],
        },
        {
          city: "루체른",
          arrive: "비츠나우에서 전용 차량으로 약 40분",
          places: [
            { name: "카펠교", main: true, mode: "외관 관람", text: "지붕 덮인 나무다리입니다. 다리 안쪽 천장에 옛 그림이 걸려 있습니다." },
            { name: "빈사의 사자상", mode: "외관 관람", text: "프랑스 혁명 때 전사한 스위스 용병을 기리는 암벽 조각입니다." },
            { name: "자유 시간", mode: "자유 시간", text: "구시가지와 호숫가를 둘러봅니다." },
          ],
        },
      ],
      dishes: { 중식: "리기산 전망대 레스토랑 뢰스티" },
      notes: ["케이블카 점검 기간에는 왕복 산악열차로 다녀옵니다.", "루체른 시내에서는 소지품을 잘 챙겨 주세요."],
    },
    options: [option("루체른 유람선", "성인 50CHF / 아동 50CHF", "약 40~60분", "10명")],
    meals: ["호텔식", WESTERN, "현지식[한식]"],
  },
  {
    date: "6월 19일(토)",
    cities: ["루체른", "취리히", "바덴바덴", "카를스루에"],
    brief: "취리히 구시가지, 독일 카를스루에로",
    photo: photo("swiss", zurich, "취리히 그로스뮌스터", "Roland zh", "CC BY-SA 3.0", "쌍둥이 탑이 솟은 취리히 그로스뮌스터 대성당", "두 개의 탑이 취리히 구시가지의 상징입니다.", "Grossmünster - Münsterhof 2014-05-23 12-08-43.JPG"),
    hotel: "karlsruhe",
    plan: {
      summary: "스위스 최대 도시 취리히를 둘러보고, 국경을 넘어 독일 카를스루에로 갑니다.",
      stops: [
        {
          city: "취리히",
          arrive: "루체른에서 전용 차량으로 약 1시간",
          places: [
            { name: "그로스뮌스터", main: true, mode: "외관 관람", text: "쌍둥이 탑이 있는 대성당으로, 취리히 종교개혁이 시작된 곳입니다." },
            { name: "성 페터 교회와 린덴호프", text: "유럽에서 가장 큰 시계탑 문자판이 있는 교회와, 리마트강이 내려다보이는 언덕입니다." },
          ],
        },
        { city: "바덴바덴", arrive: "취리히에서 전용 차량으로 약 4시간", places: [] },
        { city: "카를스루에", arrive: "바덴바덴에서 전용 차량으로 약 1시간", places: [] },
      ],
      notes: ["카라칼라 온천을 신청한 분이 없으면 바덴바덴에 들르지 않고 호텔로 갑니다."],
    },
    options: [option("바덴바덴 카라칼라 온천", "성인 40EUR / 아동 40EUR", "약 3시간", "10명")],
    meals: ["호텔식", WESTERN, WESTERN],
  },
  {
    date: "6월 20일(일)",
    cities: ["카를스루에", "프랑크푸르트"],
    brief: "프랑크푸르트 자유 시간, 귀국 비행기",
    photo: photo("germany", frankfurt, "프랑크푸르트 뢰머 광장", "Dontworry", "CC BY-SA 3.0", "계단식 지붕의 옛 시청 건물들이 늘어선 뢰머 광장", "옛 시청사 뢰머가 있는 프랑크푸르트 구시가지의 중심입니다.", "Roemerberg-ffm-033.jpg"),
    flights: [inbound],
    plan: {
      summary: "프랑크푸르트 시내를 간단히 둘러보고, 점심을 먹은 뒤 공항으로 갑니다.",
      stops: [
        {
          city: "프랑크푸르트",
          arrive: "카를스루에에서 전용 차량으로 약 2시간",
          places: [{ name: "시내 자유 시간", main: true, mode: "자유 시간", text: "뢰머 광장 주변 구시가지를 간단히 둘러봅니다." }],
        },
      ],
      notes: [flightNote],
    },
    meals: ["호텔식", "현지식[한식]", "기내식"],
  },
  {
    date: "6월 21일(월)",
    cities: ["인천"],
    brief: "오후에 인천 도착",
    air: `${air} KE0946`,
    plan: { summary: "오후 2시 35분 인천국제공항에 도착합니다. 여행이 끝나는 날입니다.", stops: [] },
    meals: ["기내식", "", ""],
  },
];

export type SwissDay = { brief: string; photo?: Photo; hotel?: Stay; air?: string; plan: Plan; day: Day };

export const swiss = {
  title: "스위스 일주",
  nights: "7박 9일",
  start: "2027년 6월 13일(일)",
  back: "2027년 6월 21일(월)",
  days: drafts.map(({ date, cities, brief, photo, hotel, flights, air, plan, options, meals }, i): SwissDay => ({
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
      options: options ?? [],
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

/** 원하는 분만 하는 선택관광. 이름만 모아 포함 사항에 보여 준다. */
export const options = swiss.days.flatMap(({ day }) => day.options.map((o) => ({ day: day.day, ...o })));

