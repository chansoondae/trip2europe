/**
 * 뮌스터 조각 프로젝트, 카셀 도큐멘타, 아트바젤을 잇는 7박 9일. 2027년 6월 12일(토) 출발, 6월 20일(일) 귀국.
 * 하나투어 상품(EWP130270612KE1, 2026-12-19 확인)에서 항공, 식사, 뮐루즈와 프랑크푸르트 호텔을 가져오고 미술 행사에 맞춰 일정을 새로 짰다.
 * 지겐과 파더보른의 호텔은 후보이며 아직 예약하지 않았다. 첫날은 프랑크푸르트와 뮌스터 중간인 지겐, 둘째 날은 뮌스터와 카셀 중간인 파더보른에서 묵는다.
 * 콜마르의 운터린덴 미술관은 화요일에 쉬므로 금요일에 올라가는 길에 들른다.
 * 메츠 퐁피두 센터도 화요일에 쉬어 내려가는 길에는 스트라스부르를 들른다.
 * 행사 기간(2026-12-19 확인): documenta 16 6/12~9/19, Skulptur Projekte 6/13~10/3, Art Basel 일반 공개 6/17~6/20.
 * 새로 넣은 구간의 이동 시간은 승용차 경로 시간에 여유를 더한 어림값이다.
 * 요금은 아직 정해지지 않았다.
 */
import type { Plan } from "@/data/itinerary";
import type { PlanHotel, Spot } from "@/data/plan-b";
import { findArt, type Artwork } from "@/lib/art";
import type { Day, Flight, Hotel } from "@/lib/tour";
import oldenburg from "@/public/art/oldenburg-balls.jpg";
import klee from "@/public/art/klee.jpg";
import judd from "@/public/art/judd.jpg";
import schutte from "@/public/art/schutte-cherries.jpg";
import borofsky from "@/public/art/borofsky.jpg";
import pickaxe from "@/public/art/oldenburg-pickaxe.jpg";
import oaks from "@/public/art/beuys-oaks.jpg";
import gehry from "@/public/art/vitra-gehry.jpg";
import hadid from "@/public/art/vitra-hadid.jpg";
import vitrahaus from "@/public/art/vitra-haus.jpg";
import ando from "@/public/art/vitra-ando.jpg";
// blurred 폴더의 사진은 저작권이 있어 흐리게 만든 파일이다. 원본은 git에 올리지 않는 private/art에 있다.
import gander from "@/public/art/blurred/gander.jpg";
import kusama from "@/public/art/blurred/kusama.jpg";
import pieron from "@/public/art/blurred/pieron.jpg";
import picasso from "@/public/art/blurred/picasso.jpg";
import chagall from "@/public/art/blurred/chagall.jpg";
import basel from "@/public/art/basel.jpg";
import dore from "@/public/art/dore.jpg";
import botticelli from "@/public/art/botticelli.jpg";
import geographer from "@/public/art/geographer.jpg";
import lucca from "@/public/art/lucca.jpg";
import goethe from "@/public/art/goethe.jpg";
import isenheim from "@/public/art/isenheim.jpg";
import kassel from "@/public/art/kassel.jpg";
import munster from "@/public/art/munster.jpg";

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;

const ART = {
  kassel: {
    match: "카셀",
    wall: "germany",
    image: kassel,
    title: "카셀 프리드리히 광장의 동상 제막식",
    artist: "요한 하인리히 티슈바인",
    year: "1783",
    alt: "넓은 광장에 사람들이 모여 있고 오른쪽에 기둥이 늘어선 노란 프리데리치아눔이 서 있는 그림",
    note: "오른쪽의 노란 건물이 프리데리치아눔입니다. 지금은 도큐멘타의 중심 전시장입니다.",
    source: commons("Tischbein-friedrichsplatz-kassel.jpg"),
    more: [
      {
        image: borofsky,
        title: "하늘을 향해 걷는 사람",
        artist: "조너선 보로프스키",
        year: "1992, 사진 Gerd Eichmann",
        alt: "비스듬히 솟은 긴 기둥 위를 걸어 오르는 사람 조각",
        source: commons("Kassel-Jonathan Borowsky-02-Man walking to the sky-Documenta 9-2017-gje.jpg"),
      },
      {
        image: pickaxe,
        title: "곡괭이",
        artist: "클래스 올든버그",
        year: "1982, 사진 Cookroach",
        alt: "풀다강 변 잔디밭에 꽂힌 거대한 곡괭이 조각",
        source: commons("Spitzhacke (Claes Oldenburg) am Fuldaufer in Kassel.jpg"),
      },
      {
        image: oaks,
        title: "7000그루의 떡갈나무",
        artist: "요제프 보이스",
        year: "1982–1987",
        alt: "프리데리치아눔 앞에 나란히 선 떡갈나무",
        source: commons("7000 Eichen vor Fridericianum.jpg"),
      },
    ],
  },
  munster: {
    match: "뮌스터",
    wall: "germany",
    image: munster,
    title: "남동쪽에서 본 뮌스터",
    artist: "작가 미상",
    year: "뮌스터 시립박물관 (사진 Marsupium, CC BY 4.0)",
    alt: "노을빛 하늘 아래 숲길을 걷는 두 사람과 멀리 교회 탑들이 솟은 뮌스터 풍경화",
    note: "숲길 너머로 뮌스터의 교회 탑들이 보입니다. 10년에 한 번, 이 도시 곳곳이 조각 전시장이 됩니다.",
    source: commons("Anonymous - Ansicht der Stadt Münster von Südosten - City Museum of Münster GE-0201-2.jpg"),
    more: [
      {
        image: oldenburg,
        title: "거대한 당구공",
        artist: "클래스 올든버그",
        year: "1977, 사진 Dietmar Rabich",
        alt: "호숫가 잔디밭에 놓인 거대한 콘크리트 공 세 개",
        source: commons("Münster, Skulptur -Giant Pool Balls- -- 2016 -- 2379.jpg"),
      },
      {
        image: judd,
        title: "무제",
        artist: "도널드 저드",
        year: "1977, 사진 Florian Adler",
        alt: "아 호수 앞 잔디밭에 놓인 두 겹의 콘크리트 고리",
        source: commons("Judd Muenster.JPG"),
      },
      {
        image: schutte,
        title: "체리 기둥",
        artist: "토마스 쉬테",
        year: "1987, 사진 Dietmar Rabich",
        alt: "돌기둥 위에 빨간 체리 두 알을 얹은 조각",
        source: commons("Münster, Skulptur -Kirschensäule- -- 2017 -- 9226.jpg"),
      },
    ],
  },
  basel: {
    match: "바젤",
    wall: "swiss",
    image: basel,
    title: "바젤과 라인강 풍경",
    artist: "에른스트 루트비히 키르히너",
    year: "1927–1928",
    alt: "초록빛 라인강 앞을 걷는 사람들과 강 건너 분홍빛 대성당 탑, 색색의 집들을 그린 표현주의 그림",
    note: "독일 표현주의 화가 키르히너가 그린 바젤입니다. 강 건너로 대성당의 두 탑이 보입니다.",
    source: commons("Ernst Ludwig Kirchner - View of Basel and the Rhine.jpg"),
    // 2026년 아트바젤 언리미티드 출품작
    more: [
      {
        image: kusama,
        blurred: true,
        title: "대형 꽃 조각",
        artist: "쿠사마 야요이",
        year: "2026년 출품, 사진 Art Basel",
        alt: "물방울무늬가 가득한 알록달록한 대형 꽃 조각과 관람객들",
        source: "https://www.artnews.com/list/art-news/market/art-basel-2026-unlimited-best-artworks-1234789351/",
      },
      {
        image: gander,
        blurred: true,
        title: "말하는 생쥐",
        artist: "라이언 갠더",
        year: "2026, 사진 The Art Newspaper",
        alt: "흰 벽에 뚫린 구멍으로 얼굴을 내민 갈색 생쥐",
        source: "https://www.theartnewspaper.com/2026/06/17/art-basel-diary-mouse-in-the-house-kanye-at-unlimited-and-cattelans-banana-gets-supersized",
      },
      {
        image: pieron,
        blurred: true,
        title: "돌무더기 (Cairns)",
        artist: "브누아 피에롱",
        year: "2026, 사진 Art Basel",
        alt: "파스텔색 병원 침대 시트를 쌓아 만든 여러 개의 더미",
        source: "https://www.artnews.com/list/art-news/market/art-basel-2026-unlimited-best-artworks-1234789351/",
      },
    ],
  },
  dore: {
    match: "스트라스부르 현대미술관",
    wall: "france",
    image: dore,
    title: "법정을 떠나는 그리스도",
    artist: "귀스타브 도레",
    year: "1867–1872",
    alt: "흰옷을 입은 그리스도가 수많은 군중 사이로 법정 계단을 내려오는 장면을 그린 대형 유화",
    note: "스트라스부르에서 태어난 도레가 그린 가로 9m가 넘는 대작입니다. 현대미술관의 도레 전시실에 걸려 있습니다.",
    source: commons("Le Christ quittant le prétoire-Gustave Doré (3).jpg"),
    more: [
      {
        image: gehry,
        title: "비트라 디자인 미술관",
        artist: "프랭크 게리",
        year: "1989, 사진 Sandstein",
        alt: "흰 곡면과 상자가 엇갈려 쌓인 미술관 건물",
        source: commons("Vitra Design Museum, front view.jpg"),
      },
      {
        image: hadid,
        title: "소방서",
        artist: "자하 하디드",
        year: "1993, 사진 Marsupium",
        alt: "날카로운 콘크리트 지붕이 하늘로 뻗은 건물",
        source: commons("Vitra Campus - Hadid Fire Station - full view, blue sky.jpg"),
      },
      {
        image: vitrahaus,
        title: "비트라하우스",
        artist: "헤르초크 & 드 뫼롱",
        year: "2010, 사진 Taxiarchos228",
        alt: "집 모양 상자를 어긋나게 쌓아 올린 건물",
        source: commons("Weil am Rhein - Vitra Haus.jpg"),
      },
      {
        image: ando,
        title: "콘퍼런스 파빌리온",
        artist: "안도 다다오",
        year: "1993, 사진 Till Niermann",
        alt: "유리창 너머로 노출 콘크리트 벽과 안뜰이 보이는 실내",
        source: commons("Vitra Conference Pavilion 1.jpg"),
      },
    ],
  },
  isenheim: {
    match: "운터린덴 미술관",
    wall: "france",
    image: isenheim,
    title: "이젠하임 제단화",
    artist: "마티아스 그뤼네발트",
    year: "1512–1516",
    alt: "어두운 하늘 아래 십자가에 매달린 예수와 슬퍼하는 사람들을 가운데에, 두 성인을 양옆에 그린 제단화",
    note: "날개를 여닫을 때마다 다른 장면이 나타나는 제단화입니다. 이 모습은 날개를 모두 닫았을 때로, 가운데가 십자가에 매달린 예수입니다.",
    source: commons("Grunewald Isenheim1.jpg"),
  },
  goethe: {
    match: "슈테델 미술관",
    wall: "germany",
    image: goethe,
    title: "로마 캄파냐의 괴테",
    artist: "요한 하인리히 빌헬름 티슈바인",
    year: "1787",
    alt: "흰 망토와 챙 넓은 모자를 쓴 괴테가 로마 교외의 유적 앞 돌 위에 비스듬히 기대앉은 초상화",
    note: "프랑크푸르트에서 태어난 괴테의 초상으로, 슈테델 미술관의 상징 같은 작품입니다. 카셀 그림을 그린 티슈바인은 같은 집안의 화가입니다.",
    source: commons("Johann Heinrich Wilhelm Tischbein - Goethe in the Roman Campagna - Google Art Project.jpg"),
    more: [
      {
        image: geographer,
        title: "지리학자",
        artist: "요하네스 페르메이르",
        year: "1669",
        alt: "푸른 옷을 입은 학자가 컴퍼스를 들고 창가 책상의 지도 위로 몸을 숙인 채 창밖을 바라보는 그림",
        source: commons("Johannes Vermeer - The Geographer - Google Art Project.jpg"),
      },
      {
        image: botticelli,
        title: "여인의 이상적 초상",
        artist: "산드로 보티첼리",
        year: "1480년경",
        alt: "진주와 깃털로 땋은 금발을 장식한 여인의 옆모습을 어두운 배경에 그린 초상화",
        source: commons("Sandro Botticelli - Idealized Portrait of a Lady (Portrait of Simonetta Vespucci as Nymph) - Google Art Project.jpg"),
      },
      {
        image: lucca,
        title: "루카의 성모",
        artist: "얀 반 에이크",
        year: "1437년경",
        alt: "붉은 망토를 두른 성모가 작은 방의 왕좌에 앉아 아기 예수에게 젖을 먹이는 그림",
        source: commons("Jan van Eyck - Lucca Madonna - Google Art Project.jpg"),
      },
    ],
  },
  lucerne: {
    ...findArt("루체른")!,
    more: [
      {
        image: picasso,
        blurred: true,
        title: "밀짚모자를 쓴 여인 (마리테레즈)",
        artist: "파블로 피카소",
        year: "1938",
        alt: "분홍 꽃무늬 배경 앞에 노란 밀짚모자를 쓴 여인의 옆얼굴",
        source: "https://www.rosengart.ch/de/Kuenstler",
      },
      {
        image: klee,
        title: "X-chen",
        artist: "파울 클레",
        year: "1938",
        alt: "굵고 검은 선 몇 개로 그린 작은 사람",
        source: "https://www.rosengart.ch/de/Museum/Die-Sammlung",
      },
      {
        image: chagall,
        blurred: true,
        title: "창가의 저녁",
        artist: "마르크 샤갈",
        year: "1950",
        alt: "저녁 창가의 연인과 마을을 그린 그림",
        source: "https://www.rosengart.ch/de/Kuenstler",
      },
    ],
  },
} satisfies Record<string, Artwork>;

export const hero: Artwork = ART.basel;

const air = "대한항공";
const outbound: Flight = {
  airline: air,
  number: "KE0945",
  duration: "13시간 50분",
  from: { time: "10:50", date: "6월 12일", city: "인천", code: "ICN" },
  to: { time: "17:40", date: "6월 12일", city: "프랑크푸르트", code: "FRA" },
};
const inbound: Flight = {
  airline: air,
  number: "KE0946",
  duration: "11시간 55분",
  from: { time: "19:40", date: "6월 19일", city: "프랑크푸르트", code: "FRA" },
  to: { time: "14:35", date: "6월 20일", city: "다음 날 인천", code: "ICN" },
};

/** 이름, 영어 이름, 구글 지도에서 찾을 주소, 위치(오픈스트리트맵에서 확인), 시내에서 먼 곳인지. 위치가 없으면 지도에 나오지 않는다. */
type Lodging = [name: string, nameEn: string, query: string, at?: [number, number], far?: true];
type City = { city: string; wall: PlanHotel["wall"]; center: Spot; stars?: number; list: [Lodging, ...Lodging[]] };

const CITIES = {
  siegen: {
    city: "지겐",
    wall: "germany",
    stars: 3,
    center: { name: "지겐 윗성", query: "Oberes Schloss, Siegen", at: [50.87568, 8.030073] },
    list: [
      ["아메디아 호텔 지겐", "AMEDIA Hotel Siegen", "AMEDIA Hotel Siegen, Koblenzer Straße 135, 57072 Siegen", [50.868575, 8.012007]],
      ["홀리데이 인 익스프레스 지겐", "Holiday Inn Express Siegen", "Holiday Inn Express Siegen, Koblenzer Straße 114, 57072 Siegen", [50.870105, 8.01269]],
      ["호텔 페퍼뮐레", "Hotel Pfeffermühle", "Hotel Pfeffermühle, Frankfurter Straße 261, 57074 Siegen", [50.868839, 8.04546]],
    ],
  },
  paderborn: {
    city: "파더보른",
    wall: "germany",
    center: { name: "파더보른 대성당", query: "Paderborner Dom, Paderborn", at: [51.7189, 8.7554] },
    list: [
      ["호텔 아로자", "Hotel Arosa Paderborn", "Hotel Arosa, Westernmauer 38, 33098 Paderborn", [51.718363, 8.747874]],
      ["웰컴 호텔 파더보른", "Welcome Hotel Paderborn", "Welcome Hotel Paderborn, Fürstenweg 13, 33102 Paderborn", [51.723744, 8.743435]],
      ["호텔 아스페테라", "Hotel Aspethera", "Hotel Aspethera, Am Busdorf 7, 33098 Paderborn", [51.719169, 8.760393]],
      ["호텔 비벤디", "Hotel Vivendi", "Hotel Vivendi, Balhorner Feld 11, 33106 Paderborn", [51.710971, 8.71487]],
    ],
  },
  mulhouse: {
    city: "뮐루즈",
    wall: "france",
    center: { name: "생테티엔 교회", query: "Temple Saint-Étienne, Mulhouse", at: [47.747182, 7.338786] },
    list: [
      ["호텔 브리스톨", "Hôtel Bristol", "Hôtel Bristol, 18 Avenue de Colmar, 68100 Mulhouse", [47.751643, 7.338168]],
      ["베스트 웨스턴 플러스 오 슈발 블랑", "Best Western Plus Au Cheval Blanc", "Best Western Plus Au Cheval Blanc, 27 Rue Principale, 68390 Baldersheim", [47.801662, 7.380455]],
      ["노보텔 뮐루즈 발 프리부르", "Novotel Mulhouse Bâle Fribourg", "Novotel Mulhouse Bâle Fribourg, Rue des Cévennes, 68390 Sausheim", [47.780902, 7.387469]],
      ["머큐어 뮐루즈 센터", "Mercure Mulhouse Centre", "Mercure Mulhouse Centre, 4 Place du Général de Gaulle, 68100 Mulhouse", [47.743737, 7.341811]],
      ["홀리데이 인 뮐루즈", "Holiday Inn Mulhouse", "Holiday Inn Mulhouse, 34 Rue Paul Cézanne, 68200 Mulhouse", [47.73583, 7.290325]],
    ],
  },
  frankfurt: {
    city: "프랑크푸르트",
    wall: "germany",
    center: { name: "뢰머 광장", query: "Römerberg, Frankfurt am Main", at: [50.11021, 8.682166] },
    list: [
      ["레오나르도 프랑크푸르트 시티 사우스", "Leonardo Frankfurt City South", "Leonardo Frankfurt City South, Isenburger Schneise 40, 60528 Frankfurt", [50.074213, 8.661442]],
      ["레오나르도 호텔 프랑크푸르트 에어포트", "Leonardo Hotel Frankfurt Airport", "Leonardo Hotel Frankfurt Airport"],
      ["NH 프랑크푸르트 에어포트 웨스트", "NH Frankfurt Airport West", "NH Frankfurt Airport West, Kelsterbacher Straße 19, 65479 Raunheim", [50.014601, 8.459865]],
      ["머큐어 호텔 프랑크푸르트 에어포트 드라이아이히", "Mercure Hotel Frankfurt Airport Dreieich", "Mercure Hotel Frankfurt Airport Dreieich, Eisenbahnstraße 200, 63303 Dreieich", [50.017571, 8.680821]],
    ],
  },
} satisfies Record<string, City>;
type Stay = keyof typeof CITIES;

/** 따로 적지 않은 도시는 4성급 기준이다. */
const hotelsIn = (stay: Stay): Hotel[] => {
  const { list, stars = 4 }: City = CITIES[stay];
  return list.map(([name, nameEn]) => ({ name, nameEn, stars }));
};
const planHotel = (stay: Stay): PlanHotel => {
  const { city, wall, center, list }: City = CITIES[stay];
  const [first, ...others] = list.flatMap(([name, , query, at, far]): Spot[] => (at ? [{ name, query, at, far }] : []));
  return { ...first, city, wall, center, others };
};

const stop = (name: string, query: string, at: Spot["at"]): Spot => ({ name, query, at });
const cityStop = (stay: Stay): Spot => ({ ...CITIES[stay].center, at: (CITIES[stay] as City).center.at, name: CITIES[stay].city });
/** 전체 지도에 잇는 도시. 지나는 순서대로 적는다. */
export const route: Spot[] = [
  cityStop("frankfurt"),
  cityStop("siegen"),
  stop("뮌스터", "LWL-Museum für Kunst und Kultur, Münster", [51.961382, 7.62427]),
  cityStop("paderborn"),
  stop("카셀", "Fridericianum, Friedrichsplatz 18, Kassel", [51.3137, 9.4977]),
  cityStop("frankfurt"),
  stop("스트라스부르", "Musée d'Art moderne et contemporain, Strasbourg", [48.57948, 7.7361]),
  stop("바젤·비트라", "Messe Basel, Messeplatz 10, Basel", [47.564314, 7.59972]),
  cityStop("mulhouse"),
  stop("루체른·리기산", "Sammlung Rosengart, Pilatusstrasse 10, Luzern", [47.049685, 8.307317]),
  cityStop("mulhouse"),
  stop("바젤·비트라", "Messe Basel, Messeplatz 10, Basel", [47.564314, 7.59972]),
  cityStop("mulhouse"),
  stop("콜마르", "Musée Unterlinden, Colmar", [48.079864, 7.355556]),
  cityStop("frankfurt"),
];

type Draft = {
  date: string;
  cities: string[];
  brief: string;
  art?: Artwork;
  hotel?: Stay;
  flights?: Flight[];
  air?: string;
  plan: Plan;
  /** 조식, 중식, 석식. 빈 문자열은 표시하지 않는다. */
  meals: [string, string, string];
};

const WESTERN = "현지식[양식]";
const KOREAN = "현지식[한식]";
const FREE_MEAL = "자유식";
const ticketNote = "입장권은 아트프렌즈에서 따로 준비합니다.";

const drafts: Draft[] = [
  {
    date: "6월 12일(토)",
    cities: ["인천", "프랑크푸르트", "지겐"],
    brief: "프랑크푸르트 도착, 지겐으로",
    hotel: "siegen",
    flights: [outbound],
    plan: {
      summary: "대한항공 직항으로 프랑크푸르트에 내려, 뮌스터로 가는 길목의 지겐에서 쉽니다. 화가 루벤스가 태어난 도시입니다.",
      stops: [{ city: "지겐", arrive: "프랑크푸르트 공항에서 전용 차량으로 약 1시간 50분", places: [{ name: "호텔 도착", text: "관광 없이 호텔로 들어가 쉽니다." }] }],
      notes: ["오후 5시 40분에 도착해 호텔에는 밤 8시 30분 무렵 들어갑니다.", "숙소는 프랑크푸르트와 뮌스터 사이의 다른 도시로 바뀔 수 있습니다."],
    },
    meals: ["", "기내식", "도시락"],
  },
  {
    date: "6월 13일(일)",
    cities: ["뮌스터", "파더보른"],
    brief: "뮌스터 조각 프로젝트",
    art: ART.munster,
    hotel: "paderborn",
    plan: {
      summary: "10년에 한 번, 도시 전체가 전시장이 되는 뮌스터. 일반 공개 첫날에 거리와 공원의 조각을 찾아다닙니다.",
      stops: [
        {
          city: "뮌스터",
          arrive: "지겐에서 전용 차량으로 약 2시간 10분",
          places: [
            { name: "조각 프로젝트 뮌스터 2027", main: true, text: "1977년에 시작해 50주년을 맞은 공공미술전입니다. 작가들이 이 도시를 위해 만든 작품을 광장과 공원, 거리에서 만납니다." },
            { name: "LWL 미술관", text: "대성당 광장에 있는 미술관으로, 조각 프로젝트의 거점입니다. 여기서 지도를 들고 출발합니다.", map: "LWL-Museum für Kunst und Kultur, Münster" },
            { name: "자유 관람", mode: "자유 시간", text: "지난 전시 뒤에 도시에 남은 작품도 함께 찾아보세요." },
          ],
        },
        { city: "파더보른", arrive: "뮌스터에서 전용 차량으로 약 1시간 50분", places: [] },
      ],
      notes: ["조각 프로젝트는 무료입니다.", "많이 걷는 날이니 편한 신발을 신어 주세요.", "숙소는 뮌스터와 카셀 사이의 다른 도시로 바뀔 수 있습니다."],
    },
    meals: ["호텔식", FREE_MEAL, WESTERN],
  },
  {
    date: "6월 14일(월)",
    cities: ["카셀", "프랑크푸르트"],
    brief: "카셀 도큐멘타 16",
    art: ART.kassel,
    hotel: "frankfurt",
    plan: {
      summary: "5년에 한 번 열리는 현대미술 축제를 개막 사흘째에 만납니다. 아침 일찍 카셀로 가서 하루를 온전히 전시에 씁니다.",
      stops: [
        {
          city: "카셀",
          arrive: "파더보른에서 전용 차량으로 약 1시간 15분",
          places: [
            { name: "도큐멘타 16", main: true, mode: "내부 관람", text: "1955년에 시작해 다섯 해마다 열리는 세계적인 현대미술전입니다. 카셀 곳곳의 전시장을 100일 동안 엽니다." },
            { name: "프리데리치아눔과 프리드리히 광장", text: "오늘의 그림 속 광장입니다. 도큐멘타의 중심인 이곳에서 관람을 시작합니다.", map: "Fridericianum, Kassel" },
            { name: "자유 관람", mode: "자유 시간", text: "보고 싶은 전시장을 골라 각자 둘러봅니다." },
          ],
        },
        { city: "프랑크푸르트", arrive: "카셀에서 전용 차량으로 약 2시간 10분", places: [] },
      ],
      notes: [ticketNote, "전시장과 관람 시간은 주최 측 발표에 따라 정해집니다.", "많이 걷는 날이니 편한 신발을 신어 주세요."],
    },
    meals: ["호텔식", FREE_MEAL, WESTERN],
  },
  {
    date: "6월 15일(화)",
    cities: ["스트라스부르", "비트라 캠퍼스", "뮐루즈"],
    brief: "스트라스부르 현대미술관, 비트라 캠퍼스",
    art: ART.dore,
    hotel: "mulhouse",
    plan: {
      summary: "스트라스부르에서 현대미술관과 대성당을 보고, 오후에는 이름난 건축가들의 건물이 모인 비트라 캠퍼스를 걷습니다.",
      stops: [
        {
          city: "스트라스부르",
          arrive: "프랑크푸르트에서 전용 차량으로 약 2시간 40분",
          places: [
            { name: "스트라스부르 현대미술관", main: true, mode: "내부 관람", text: "오늘의 그림인 도레의 대작이 있는 곳입니다. 이 도시에서 태어난 도레와 장 아르프를 비롯해 인상주의부터 지금까지의 미술을 모았습니다.", map: "Musée d'Art Moderne et Contemporain, Strasbourg" },
            { name: "스트라스부르 대성당", main: true, mode: "외관 관람", text: "첨탑 높이가 142m인 고딕 대성당입니다. 두 세기 넘게 세계에서 가장 높은 건물이었습니다.", map: "Cathédrale Notre-Dame de Strasbourg" },
            { name: "쁘띠 프랑스", mode: "외관 관람", text: "강가에 옛 목조 가옥이 모여 있는 구역으로, 현대미술관에서 가깝습니다." },
          ],
        },
        {
          city: "바일 암 라인",
          arrive: "스트라스부르에서 전용 차량으로 약 1시간 50분",
          places: [
            { name: "비트라 캠퍼스", main: true, mode: "외관 관람", text: "가구 회사 비트라의 공장 터에 프랭크 게리, 자하 하디드, 안도 다다오, 헤르초크 & 드 뫼롱의 건물이 모여 있습니다.", map: "Vitra Campus, Weil am Rhein" },
            { name: "비트라 디자인 미술관", mode: "내부 관람", text: "프랭크 게리가 설계한 흰 건물에서 가구와 디자인 전시를 봅니다.", map: "Vitra Design Museum, Weil am Rhein" },
            { name: "비트라하우스", mode: "자유 시간", text: "집 모양 상자를 쌓아 올린 헤르초크 & 드 뫼롱의 건물입니다. 가구 전시장과 카페가 있습니다.", map: "VitraHaus, Weil am Rhein" },
          ],
        },
        { city: "뮐루즈", arrive: "바일 암 라인에서 전용 차량으로 약 40분", places: [] },
      ],
      notes: [ticketNote, "스트라스부르 현대미술관은 오후 1시부터 2시까지 문을 닫아 오전에 봅니다.", "비트라 캠퍼스의 전시장은 오후 6시에 문을 닫습니다.", "뮐루즈에서 사흘을 이어서 묵습니다."],
    },
    meals: ["호텔식", WESTERN, WESTERN],
  },
  {
    date: "6월 16일(수)",
    cities: ["리기산", "루체른"],
    brief: "유람선과 산악열차로 리기산, 루체른 로젠가르트 미술관",
    art: ART.lucerne,
    hotel: "mulhouse",
    plan: {
      summary: "루체른에서 유람선과 산악열차를 갈아타며 터너가 그린 리기산에 오르고, 오후에는 시내와 로젠가르트 미술관을 봅니다.",
      stops: [
        {
          city: "루체른 선착장",
          arrive: "뮐루즈에서 전용 차량으로 약 2시간",
          places: [{ name: "루체른 호수 유람선", main: true, mode: "요금 포함", text: "루체른에서 비츠나우까지 약 1시간, 터너가 그린 호수를 배로 건넙니다." }],
        },
        {
          city: "리기산",
          arrive: "비츠나우 선착장 옆 역에서 산악열차로 약 30분",
          places: [{ name: "리기산 등정", main: true, mode: "요금 포함", text: "해발 1,798m 정상에서 호수와 알프스 봉우리를 바라봅니다. 점심을 먹고 산악열차로 내려옵니다." }],
        },
        {
          city: "루체른",
          arrive: "비츠나우에서 유람선으로 약 1시간",
          places: [
            { name: "로젠가르트 미술관", main: true, mode: "개별 구매", text: "화상 로젠가르트 집안이 모은 피카소와 파울 클레의 작품이 중심인 시내 미술관입니다. 샤갈, 마티스, 미로의 작품도 있습니다.", map: "Museum Sammlung Rosengart, Luzern" },
            { name: "카펠교", main: true, mode: "외관 관람", text: "로이스강을 건너는 지붕 덮인 나무다리입니다. 선착장과 미술관 사이에 있어 걸어서 봅니다." },
            { name: "구시가지", mode: "자유 시간", text: "벽화가 그려진 옛 건물과 호숫가를 둘러봅니다." },
          ],
        },
        { city: "뮐루즈", arrive: "루체른에서 전용 차량으로 약 2시간", places: [] },
      ],
      dishes: { 중식: "치즈 퐁뒤" },
      notes: ["유람선과 산악열차는 스위스 세이버 데이 패스 한 장으로 탑니다.", "로젠가르트 미술관 입장권은 각자 구매합니다.", "로젠가르트 미술관은 오후 6시에 문을 닫습니다.", "배와 열차 시각, 날씨에 따라 순서가 바뀔 수 있습니다."],
    },
    meals: ["호텔식", WESTERN, WESTERN],
  },
  {
    date: "6월 17일(목)",
    cities: ["뮐루즈", "바젤"],
    brief: "아트바젤 일반 공개 첫날",
    art: ART.basel,
    hotel: "mulhouse",
    plan: {
      summary: "세계 최대의 미술 장터로 꼽히는 아트바젤을 일반 공개 첫날에 하루 종일 봅니다.",
      stops: [
        {
          city: "바젤",
          arrive: "뮐루즈에서 전용 차량으로 약 40분",
          places: [
            { name: "아트바젤", main: true, mode: "내부 관람", text: "세계 곳곳의 화랑이 메세 바젤에 모여 근대 거장부터 지금의 작가까지 선보입니다.", map: "Messe Basel, Messeplatz 10, Basel" },
            { name: "2026년 언리미티드 화제작", text: "대형 작품만 모으는 전시관입니다. 2026년에는 벽 속에서 말하는 라이언 갠더의 작은 생쥐, 물방울무늬 가득한 쿠사마 야요이의 꽃 조각, 병원 침대 시트로 만든 브누아 피에롱의 돌무더기가 눈길을 끌었습니다.", link: { label: "작품 사진 보기", href: "https://www.theartnewspaper.com/2026/06/17/in-pictures-highlights-from-art-basels-unlimited-section-focused-on-monumental-projects" } },
            { name: "자유 시간", mode: "자유 시간", text: "페어를 더 보거나, 키르히너가 그린 라인강 변과 대성당 쪽으로 걸어 보세요." },
          ],
        },
        { city: "뮐루즈", arrive: "바젤에서 전용 차량으로 약 40분", places: [] },
      ],
      notes: [ticketNote, "일반 공개는 6월 17일부터 20일까지입니다.", "아트바젤 기간에는 바젤 시내 숙소가 붐벼, 가까운 프랑스 뮐루즈에서 묵습니다."],
    },
    meals: ["호텔식", FREE_MEAL, WESTERN],
  },
  {
    date: "6월 18일(금)",
    cities: ["콜마르", "프랑크푸르트"],
    brief: "콜마르 이젠하임 제단화, 프랑크푸르트로",
    art: ART.isenheim,
    hotel: "frankfurt",
    plan: {
      summary: "콜마르에서 그뤼네발트의 〈이젠하임 제단화〉를 보고, 점심을 먹은 뒤 프랑크푸르트로 올라갑니다.",
      stops: [
        {
          city: "콜마르",
          arrive: "뮐루즈에서 전용 차량으로 약 40분",
          places: [
            { name: "운터린덴 미술관", main: true, mode: "내부 관람", text: "13세기 수도원을 고쳐 만든 미술관입니다. 옛 예배당에 놓인 그뤼네발트의 〈이젠하임 제단화〉를 봅니다.", map: "Musée Unterlinden, Colmar" },
            { name: "도미니크회 성당", mode: "내부 관람", text: "미술관에서 걸어서 몇 분 거리입니다. 1473년에 그린 숀가우어의 〈장미 울타리의 성모〉가 걸려 있습니다.", map: "Église des Dominicains, Colmar" },
            { name: "프티트 베니스", mode: "외관 관람", text: "운하를 따라 파스텔빛 목조 가옥이 늘어선 거리를 걷습니다." },
          ],
        },
        { city: "프랑크푸르트", arrive: "콜마르에서 전용 차량으로 약 3시간 30분", places: [] },
      ],
      dishes: { 석식: "불판 불고기" },
      notes: [ticketNote, "도미니크회 성당은 현지 사정에 따라 문을 닫을 수 있습니다."],
    },
    meals: ["호텔식", WESTERN, KOREAN],
  },
  {
    date: "6월 19일(토)",
    cities: ["프랑크푸르트"],
    brief: "슈테델 미술관, 귀국 비행기",
    art: ART.goethe,
    flights: [inbound],
    plan: {
      summary: "마인강 변의 슈테델 미술관에서 여행을 마무리하고 공항으로 갑니다.",
      stops: [
        {
          city: "프랑크푸르트",
          places: [
            { name: "슈테델 미술관", main: true, mode: "내부 관람", text: "중세부터 현대까지 유럽 미술 700년을 모은 독일의 대표 미술관입니다.", map: "Städel Museum, Frankfurt am Main" },
            { name: "뢰머 광장", mode: "외관 관람", text: "계단식 지붕의 옛 시청사와 목조 가옥이 둘러싼 구시가지의 중심입니다." },
            { name: "자유 시간", mode: "자유 시간", text: "공항으로 떠나기 전까지 시내를 각자 둘러봅니다." },
          ],
        },
        { city: "프랑크푸르트 공항", arrive: "시내에서 전용 차량으로 약 30분", places: [] },
      ],
      notes: [ticketNote, "소장품은 대여나 전시 교체로 걸려 있지 않을 수 있습니다.", "오후 7시 40분 비행기라 늦은 오후에 공항으로 떠납니다."],
    },
    meals: ["호텔식", WESTERN, "기내식"],
  },
  {
    date: "6월 20일(일)",
    cities: ["인천"],
    brief: "오후에 인천 도착",
    air: `${air} KE0946`,
    plan: { summary: "오후 2시 35분 인천국제공항에 도착합니다. 여행이 끝나는 날입니다.", stops: [] },
    meals: ["기내식", "", ""],
  },
];

const MEALS = ["조식", "중식", "석식"] as const;
export type SwissArtDay = Pick<Draft, "brief" | "art" | "hotel" | "air" | "plan"> & { day: Day };

export const swissart = {
  /** 바탕으로 삼은 하나투어 상품. 일정은 이 페이지와 다르다. */
  source: "https://sstour.hanatour.com/trp/pkg/CHPC0PKG0200M200?pkgCd=EWP130270612KE1&prePage=major-products",
  title: "뮌스터·카셀·바젤",
  nights: "7박 9일",
  start: "2027년 6월 12일(토)",
  back: "2027년 6월 20일(일)",
  days: drafts.map(({ date, cities, brief, art, hotel, flights, air, plan, meals }, i): SwissArtDay => ({
    brief,
    art,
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
      hotels: hotel ? hotelsIn(hotel) : [],
      meals: Object.fromEntries(MEALS.flatMap((name, j) => (meals[j] ? [[name, { menu: meals[j], special: false }]] : []))),
    },
  })),
};

/** 같은 호텔에 이어서 묵는 날을 묶는다. */
export const stays = swissart.days
  .reduce<{ hotel: Stay; from: number; to: number }[]>((list, { day: { day }, hotel }) => {
    const last = list.at(-1);
    if (!hotel) return list;
    if (last?.hotel === hotel) last.to = day;
    else list.push({ hotel, from: day, to: day });
    return list;
  }, [])
  .map(({ hotel, from, to }) => ({ hotel: planHotel(hotel), days: from === to ? `${from}일차` : `${from}–${to}일차` }));
export const nights = swissart.days.filter(({ hotel }) => hotel).length;

const countMeals = (keep: (menu: string) => boolean) =>
  MEALS.map((name, i) => ({ name, count: drafts.filter(({ meals }) => keep(meals[i])).length })).filter(({ count }) => count > 0);
/** 기내식을 뺀 식사 횟수 */
export const served = countMeals((menu) => !["", "기내식", FREE_MEAL].includes(menu));
export const freeMeals = countMeals((menu) => menu === FREE_MEAL);
