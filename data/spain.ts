/**
 * 스페인 아트 투어 7박 9일. 2027년 4월 2일(금)과 4월 16일(금) 두 번 출발한다. 두 번 모두 요일과 항공 시각이 같아 일정표 하나를 함께 쓴다.
 * 일정, 호텔, 식사, 입장지는 여행사 견적서(4월 5일 출발 기준)를, 항공편과 모이는 시각은 하나투어 상품
 * ESP131270402TWA, ESP131270416TWA(2026-12-23 확인)를 따랐다. 론다와 남부 대신 빌바오에 간다.
 * 요금과 마드리드의 세 미술관은 카페 글 121107을 따른다.
 * 월요일에 쉬는 피카소 미술관과 구겐하임은 목요일과 수요일에 간다. 화요일에 쉬는 레이나 소피아는 프라도와 함께 월요일에, 월요일에 오후만 여는 티센은 화요일 오전에 간다.
 */
import type { Plan } from "@/data/itinerary";
import type { Photo } from "@/data/photos";
import type { PlanHotel, Spot } from "@/data/plan-b";
import type { Artwork } from "@/lib/art";
import type { Day, Flight } from "@/lib/tour";
import alhambra from "@/public/art/alhambra.jpg";
import catherine from "@/public/art/caravaggio-saint-catherine.jpg";
import tandem from "@/public/art/casas-tandem.jpg";
import toledo from "@/public/art/el-greco-toledo.jpg";
import delights from "@/public/art/garden-of-delights.jpg";
import giovanna from "@/public/art/giovanna-tornabuoni.jpg";
import guggenheim from "@/public/art/guggenheim-bilbao.jpg";
import meninas from "@/public/art/las-meninas.jpg";
import sagrada from "@/public/art/sagrada-familia.jpg";
import thirdOfMay from "@/public/art/third-of-may.jpg";
import zaragoza from "@/public/art/zaragoza.jpg";
import myrtles from "@/public/photos/spain/alhambra-court-of-myrtles.jpg";
import guggenheimDay from "@/public/photos/spain/guggenheim-bilbao-day.jpg";
import guellGate from "@/public/photos/spain/park-guell-gate.jpg";
import guellLizard from "@/public/photos/spain/park-guell-lizard.jpg";
import sagradaCeiling from "@/public/photos/spain/sagrada-familia-ceiling.jpg";
import toledoSkyline from "@/public/photos/spain/toledo-skyline.jpg";

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;

const ART = {
  sagrada: {
    match: "성가족성당",
    wall: "spain",
    image: sagrada,
    title: "성가족성당 탄생의 파사드",
    artist: "안토니 가우디",
    year: "1882년 착공, 사진 Sagrada Família, CC BY-SA 3.0",
    alt: "파란 하늘 아래 네 개의 옥수수 모양 첨탑이 솟은 성가족성당 탄생의 파사드",
    note: "가우디가 살아 있을 때 직접 공들인 쪽입니다. 예수의 탄생 이야기가 돌 위에 빼곡하게 새겨져 있습니다.",
    source: commons("Sagrada Família. Façana del Naixement (cropped).jpg"),
  },
  toledo: {
    match: "톨레도",
    wall: "spain",
    image: toledo,
    title: "톨레도 풍경",
    artist: "엘 그레코",
    year: "1599–1600년경",
    alt: "폭풍이 몰려오는 검푸른 하늘 아래 초록 언덕 위로 대성당과 성이 솟은 톨레도 풍경화",
    note: "톨레도에 자리 잡고 세상을 떠날 때까지 산 엘 그레코가 남긴 도시 풍경입니다. 지금은 뉴욕 메트로폴리탄 미술관에 있습니다.",
    source: commons("El Greco View of Toledo.jpg"),
  },
  meninas: {
    match: "프라도",
    wall: "spain",
    image: meninas,
    title: "시녀들 (라스 메니나스)",
    artist: "디에고 벨라스케스",
    year: "1656",
    alt: "어두운 화실에서 흰 드레스의 어린 공주와 시녀들이 서 있고 왼쪽에 큰 캔버스 앞의 화가가 보이는 그림",
    note: "거울 속에 비친 왕과 왕비를 찾아보세요. 프라도 미술관을 대표하는 그림입니다.",
    source: commons("Las Meninas, by Diego Velázquez, from Prado in Google Earth.jpg"),
    more: [
      {
        image: delights,
        title: "쾌락의 정원",
        artist: "히에로니무스 보스",
        year: "1490–1500년경, 프라도",
        alt: "낙원과 쾌락의 정원, 지옥을 세 폭에 나누어 그린 제단화",
        source: commons("The Garden of earthly delights.jpg"),
      },
      {
        image: thirdOfMay,
        title: "1808년 5월 3일",
        artist: "프란시스코 고야",
        year: "1814, 프라도",
        alt: "총을 겨눈 병사들 앞에서 흰 셔츠를 입은 남자가 두 팔을 벌린 그림",
        source: commons("El Tres de Mayo, by Francisco de Goya, from Prado thin black margin.jpg"),
      },
    ],
  },
  thyssen: {
    match: "티센",
    wall: "spain",
    image: giovanna,
    title: "조반나 토르나부오니의 초상",
    artist: "도메니코 기를란다요",
    year: "1489–1490",
    alt: "금빛 무늬 옷을 입고 머리를 땋아 올린 여인의 옆모습을 그린 르네상스 초상화",
    note: "티센 보르네미사 미술관을 대표하는 르네상스 초상화입니다. 뒤편 쪽지에는 '예술이 성품과 마음까지 그릴 수 있다면'이라는 뜻의 글이 적혀 있습니다.",
    source: commons("Ghirlandaio-Giovanna Tornabuoni cropped.jpg"),
    more: [
      {
        image: catherine,
        title: "알렉산드리아의 성 카타리나",
        artist: "카라바조",
        year: "1598–1599년경, 티센",
        alt: "부서진 바퀴에 기대어 칼을 쥔 성녀를 어두운 배경 앞에 그린 그림",
        source: commons("Caravaggio - Saint Catherine of Alexandria - Google Art Project.jpg"),
      },
      {
        image: guggenheim,
        title: "구겐하임 빌바오 미술관",
        artist: "프랭크 게리",
        year: "1997, 사진 PA, CC BY-SA 4.0",
        alt: "새벽빛을 받은 티타늄 곡면 건물이 네르비온강에 비친 구겐하임 빌바오 미술관",
        source: commons("Bilbao - Guggenheim aurore.jpg"),
      },
    ],
  },
  zaragoza: {
    match: "사라고사",
    wall: "spain",
    image: zaragoza,
    title: "사라고사 풍경",
    artist: "후안 바우티스타 마르티네스 델 마소",
    year: "1647",
    alt: "에브로강 건너로 성당 탑과 돌다리가 보이고 강가에 사람들이 모인 사라고사 풍경화",
    note: "벨라스케스의 사위이자 제자가 그린 사라고사입니다. 에브로강과 돌다리를 오늘 직접 봅니다. 그림은 프라도 미술관에 있습니다.",
    source: commons("Vista de Zaragoza en 1647.jpg"),
  },
  tandem: {
    match: "피카소 미술관",
    wall: "spain",
    image: tandem,
    title: "2인용 자전거를 탄 라몬 카사스와 페레 로메우",
    artist: "라몬 카사스",
    year: "1897",
    alt: "흰옷을 입은 두 남자가 2인용 자전거를 타고 달리는 모습을 그린 그림",
    note: "바르셀로나의 카페 '네 마리 고양이'에 걸렸던 그림입니다. 젊은 피카소가 드나들며 첫 개인전을 연 곳입니다.",
    source: commons("Ramon Casas - Ramon Casas and Pere Romeu on a Tandem - Google Art Project.jpg"),
  },
} satisfies Record<string, Artwork>;

export const hero = {
  image: alhambra,
  alt: "해 질 녘 붉게 물든 알함브라 궁전과 그 뒤로 펼쳐진 산",
  caption: "그라나다 알함브라 궁전, 사진 Jebulon",
  source: commons("Dawn Charles V Palace Alhambra Granada Andalusia Spain.jpg"),
};

/** 성인 1인 요금(원). 항공 포함과 항공 제외 */
export const price = { adult: 5_900_000, noFlight: 4_260_000 };

/** 출발일. 두 번 모두 금요일에 떠난다. */
export const departures = [
  { round: "1차", start: "4/2(금)", back: "4/10(토)", first: 2 },
  { round: "2차", start: "4/16(금)", back: "4/24(토)", first: 16 },
];
const WEEK = ["금", "토", "일", "월", "화", "수", "목", "금", "토"];
/** 몇째 날(0부터)의 날짜. "4/2, 4/16(금)" */
const dateOf = (i: number) => `${departures.map(({ first }) => `4/${first + i}`).join(", ")}(${WEEK[i]})`;

const airline = "트리니티항공 (구, 티웨이)";
const outbound: Flight = {
  airline,
  number: "TW407",
  duration: "14시간 40분",
  from: { time: "11:20", date: "", city: "인천", code: "ICN" },
  to: { time: "19:00", date: "", city: "바르셀로나", code: "BCN" },
};
const inbound: Flight = {
  airline,
  number: "TW408",
  duration: "12시간 40분",
  from: { time: "21:00", date: "", city: "바르셀로나", code: "BCN" },
  to: { time: "16:40", date: "", city: "다음 날 인천", code: "ICN" },
};

const spot = (name: string, query: string, at: Spot["at"]): Spot => ({ name, query, at });
type City = PlanHotel & { nameEn: string; stars: number };
const city = (name: string, stars: number, hotel: [string, string, Spot["at"]], center: Spot, sights?: Spot[]): City => ({
  ...spot(hotel[0], hotel[1], hotel[2]),
  nameEn: hotel[1],
  stars,
  city: name,
  wall: "spain",
  others: [],
  center,
  sights,
});
/** 예정 호텔. 위치는 오픈스트리트맵에서 확인했다. */
const HOTELS = {
  barcelona: city("바르셀로나", 4, ["알렉산드르 피라 콩그레스", "Alexandre Hotel Fira Congress", [41.352379, 2.12725]], spot("카탈루냐 광장", "Plaça de Catalunya, Barcelona", [41.386384, 2.169586]), [
    spot("성가족성당", "Sagrada Família, Barcelona", [41.403505, 2.174428]),
    spot("구엘공원", "Park Güell, Barcelona", [41.414235, 2.152458]),
    spot("피카소 미술관", "Museu Picasso, Barcelona", [41.385104, 2.181201]),
  ]),
  granada: city("그라나다", 4, ["마시아 레알 데 라 알함브라", "Hotel Macià Real de la Alhambra", [37.16336, -3.570652]], spot("알함브라 궁전", "Alhambra, Granada", [37.176055, -3.58811])),
  toledo: city("톨레도", 4, ["파라도르 데 톨레도", "Parador de Toledo", [39.846834, -4.024931]], spot("톨레도 대성당", "Catedral Primada, Toledo", [39.856908, -4.024268])),
  madrid: city("마드리드", 4, ["호텔 엠페라도르", "Hotel Emperador, Madrid", [40.421412, -3.708103]], spot("프라도 미술관", "Museo del Prado, Madrid", [40.413792, -3.692041]), [
    spot("레이나 소피아 미술관", "Museo Reina Sofía, Madrid", [40.4079, -3.6946]),
    spot("티센 보르네미사 미술관", "Museo Thyssen-Bornemisza, Madrid", [40.4161, -3.6949]),
  ]),
  bilbao: city("빌바오", 4, ["일루니온 산 마메스", "Hotel Ilunion San Mamés, Bilbao", [43.260506, -2.94821]], spot("구겐하임 미술관", "Museo Guggenheim Bilbao", [43.268428, -2.934061])),
  zaragoza: city("사라고사", 4, ["유로스타스 레이 페르난도", "Hotel Eurostars Rey Fernando, Zaragoza", [41.651755, -0.982541]], spot("필라르 대성당", "Basílica del Pilar, Zaragoza", [41.656771, -0.878524])),
};
type Stay = keyof typeof HOTELS;

/** 전체 지도에 잇는 도시. 지나는 순서대로 적는다. */
export const route: Spot[] = (["barcelona", "granada", "toledo", "madrid", "bilbao", "zaragoza", "barcelona"] as Stay[]).map((stay) => ({ ...HOTELS[stay].center, name: HOTELS[stay].city }));

const photo = (image: Photo["image"], alt: string, label?: string): Photo => ({ image, alt, label });

type Draft = {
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

const LOCAL = "현지식";
const HOTEL = "호텔식";
const TICKET = "내부 관람, 입장료 포함";
const loans = "소장품은 대여나 전시 교체로 걸려 있지 않을 수 있습니다.";

const drafts: Draft[] = [
  {
    cities: ["인천", "바르셀로나"],
    brief: "직항으로 바르셀로나 도착",
    hotel: "barcelona",
    flights: [outbound],
    plan: {
      summary: "직항으로 바르셀로나에 내려 호텔에서 쉽니다.",
      stops: [
        { city: "인천공항", places: [{ name: "모이는 곳", text: "오전 8시 20분, 제1여객터미널 3층입니다. 정확한 자리는 출발 전에 안내합니다." }] },
        { city: "바르셀로나", arrive: "공항에서 전용 버스로 이동", places: [{ name: "호텔 도착", text: "저녁 7시에 도착해 관광 없이 쉽니다. 현지에서 한국인 가이드를 만나 함께 다닙니다." }] },
      ],
    },
    meals: ["", "", "기내식"],
  },
  {
    cities: ["바르셀로나", "그라나다"],
    brief: "성가족성당, 구엘공원, 국내선으로 그라나다",
    art: ART.sagrada,
    hotel: "granada",
    plan: {
      summary: "가우디의 두 걸작을 보고, 비행기로 한 번에 그라나다까지 내려갑니다.",
      stops: [
        {
          city: "바르셀로나",
          places: [
            {
              name: "성가족성당",
              main: true,
              mode: TICKET,
              text: "1882년에 짓기 시작한 가우디의 대표작입니다. 나무처럼 갈라진 기둥과 스테인드글라스 빛이 가득한 안으로 들어갑니다.",
              map: "Sagrada Família, Barcelona",
              photos: [photo(sagradaCeiling, "나뭇가지처럼 뻗은 기둥이 받치는 성가족성당의 흰 천장", "사진 Suicasmo, CC BY-SA 4.0")],
            },
            {
              name: "구엘공원",
              main: true,
              mode: TICKET,
              text: "과자 집 같은 건물과 타일 도마뱀이 있는 언덕 위의 공원입니다.",
              map: "Park Güell, Barcelona",
              photos: [
                photo(guellGate, "흰 타일 지붕을 얹은 구엘공원 입구의 두 건물", "사진 Bernard Gagnon, CC BY-SA 3.0"),
                photo(guellLizard, "알록달록한 타일을 붙인 구엘공원의 도마뱀 분수", "사진 Baikonur, CC BY-SA 3.0"),
              ],
            },
            { name: "바르셀로나 자유 시간", mode: "자유 시간", text: "공항으로 떠나기 전까지 각자 시내를 둘러봅니다." },
          ],
        },
        { city: "그라나다", arrive: "바르셀로나에서 국내선 비행기로 이동", places: [] },
      ],
      notes: ["국내선 요금은 포함입니다. 편명과 시각은 예약한 뒤에 안내합니다."],
    },
    meals: [HOTEL, LOCAL, LOCAL],
  },
  {
    cities: ["그라나다", "톨레도"],
    brief: "알함브라 궁전, 톨레도 파라도르",
    art: ART.toledo,
    hotel: "toledo",
    plan: {
      summary: "이슬람 왕조의 마지막 궁전을 보고, 엘 그레코의 도시 톨레도로 올라갑니다.",
      stops: [
        {
          city: "그라나다",
          places: [
            {
              name: "알함브라 궁전과 헤네랄리페 정원",
              main: true,
              mode: TICKET,
              text: "물과 빛, 섬세한 무늬로 채운 나스르 왕조의 궁전입니다. 여름 별궁이던 헤네랄리페 정원도 함께 걷습니다.",
              map: "Alhambra, Granada",
              photos: [photo(myrtles, "네모난 연못에 궁전 탑이 비친 알함브라의 아라야네스 안뜰", "사진 jan zeschky, CC BY 2.0")],
            },
          ],
        },
        {
          city: "톨레도",
          arrive: "그라나다에서 전용 버스로 약 5시간 15분",
          places: [
            {
              name: "톨레도 파라도르",
              text: "강 건너 언덕에서 톨레도 구시가지를 내려다보는 국영 호텔에 묵을 예정입니다.",
              map: "Parador de Toledo",
              photos: [photo(toledoSkyline, "노을빛 하늘 아래 대성당 첨탑이 솟은 톨레도 구시가지", "사진 Diliff, CC BY 2.5")],
            },
          ],
        },
      ],
      notes: ["알함브라 궁전에 들어갈 때는 여권 원본이 필요합니다.", "버스로 오래 가는 날입니다. 편한 옷차림이 좋습니다."],
    },
    meals: [HOTEL, LOCAL, LOCAL],
  },
  {
    cities: ["톨레도", "마드리드"],
    brief: "프라도 미술관, 레이나 소피아 미술관",
    art: ART.meninas,
    hotel: "madrid",
    plan: {
      summary: "프라도에서 벨라스케스와 고야를, 레이나 소피아에서 피카소의 〈게르니카〉를 보는 날입니다.",
      stops: [
        {
          city: "마드리드",
          arrive: "톨레도에서 전용 버스로 약 1시간 30분",
          places: [
            { name: "프라도 미술관", main: true, mode: TICKET, text: "스페인 왕실이 모은 그림에서 시작한 미술관입니다. 〈시녀들〉과 〈1808년 5월 3일〉, 〈쾌락의 정원〉을 만납니다.", map: "Museo del Prado, Madrid" },
            { name: "레이나 소피아 미술관", main: true, mode: TICKET, text: "피카소의 〈게르니카〉가 있는 스페인 근현대 미술관입니다. 달리와 미로의 작품도 함께 봅니다.", map: "Museo Reina Sofía, Madrid" },
            { name: "마드리드 시내 투어", text: "가이드와 함께 마드리드의 주요 거리와 광장을 둘러봅니다." },
          ],
        },
      ],
      notes: [loans],
    },
    meals: [HOTEL, LOCAL, "한식"],
  },
  {
    cities: ["마드리드", "빌바오"],
    brief: "티센 보르네미사 미술관, 빌바오로",
    art: ART.thyssen,
    hotel: "bilbao",
    plan: {
      summary: "오전에 마드리드의 세 번째 미술관 티센을 보고, 북쪽 바스크 지방의 빌바오로 갑니다.",
      stops: [
        { city: "마드리드", places: [
            { name: "티센 보르네미사 미술관", main: true, mode: TICKET, text: "르네상스부터 인상주의, 20세기까지 서양 미술의 흐름을 한 번에 볼 수 있는 미술관입니다.", map: "Museo Thyssen-Bornemisza, Madrid" },
            { name: "자유 시간", mode: "자유 시간", text: "빌바오로 떠나기 전까지 남는 시간에 시내를 둘러봅니다." },
          ] },
        { city: "빌바오", arrive: "마드리드에서 전용 버스로 약 5시간 30분", places: [{ name: "호텔 도착", text: "저녁을 먹고 쉽니다. 구겐하임은 다음 날 봅니다." }] },
      ],
      notes: [loans, "버스로 오래 가는 날입니다. 편한 옷차림이 좋습니다."],
    },
    meals: [HOTEL, LOCAL, LOCAL],
  },
  {
    cities: ["빌바오", "사라고사"],
    brief: "구겐하임 빌바오, 필라르 대성당",
    art: ART.zaragoza,
    hotel: "zaragoza",
    plan: {
      summary: "오전에 구겐하임 빌바오를 보고, 에브로강 변의 사라고사로 갑니다.",
      stops: [
        {
          city: "빌바오",
          places: [
            {
              name: "구겐하임 빌바오 미술관",
              main: true,
              mode: TICKET,
              text: "프랭크 게리가 설계한 건물 자체가 작품입니다. 현대미술 전시와 함께 강가에서 건물의 겉모습도 천천히 봅니다.",
              map: "Museo Guggenheim Bilbao",
              photos: [photo(guggenheimDay, "맑은 날 강가에서 빛나는 구겐하임 빌바오 미술관의 은빛 곡면")],
            },
          ],
        },
        {
          city: "사라고사",
          arrive: "빌바오에서 점심을 먹고 전용 버스로 약 4시간",
          places: [{ name: "필라르 대성당과 광장", text: "에브로강 변에 여러 개의 탑과 타일 지붕을 얹고 선 성당입니다. 고야가 젊은 시절 그린 천장화가 남아 있습니다.", map: "Basílica del Pilar, Zaragoza" }],
        },
      ],
      notes: ["구겐하임의 전시는 여행하는 때에 따라 바뀝니다."],
    },
    meals: [HOTEL, LOCAL, LOCAL],
  },
  {
    cities: ["사라고사", "바르셀로나"],
    brief: "피카소 미술관, 고딕지구와 보른지구",
    art: ART.tandem,
    hotel: "barcelona",
    plan: {
      summary: "바르셀로나로 돌아와 피카소의 젊은 시절을 만나고, 오래된 골목을 걷습니다.",
      stops: [
        {
          city: "바르셀로나",
          arrive: "사라고사에서 전용 버스로 약 4시간 15분",
          places: [
            { name: "피카소 미술관", main: true, mode: TICKET, text: "중세 저택을 이어 만든 미술관입니다. 어린 시절 습작부터 〈시녀들〉을 다시 그린 연작까지 있어, 프라도에서 본 벨라스케스와 견주어 볼 수 있습니다.", map: "Museu Picasso, Barcelona" },
            { name: "고딕지구와 보른지구", text: "좁은 골목과 작은 광장, 가게가 이어지는 구시가지를 걷습니다.", map: "Barri Gòtic, Barcelona" },
          ],
        },
      ],
      notes: [loans],
    },
    meals: [HOTEL, LOCAL, "한식"],
  },
  {
    cities: ["바르셀로나"],
    brief: "바르셀로나 자유 시간, 밤 비행기로 귀국",
    flights: [inbound],
    plan: {
      summary: "마지막 날은 저녁까지 자유 시간입니다. 못 본 곳을 찾아가거나 바닷가를 걸어 보세요.",
      stops: [
        { city: "바르셀로나", places: [{ name: "자유 시간", mode: "자유 시간", text: "호텔에서 체크아웃한 뒤 각자 보냅니다. 카사 바트요와 카사 밀라, 보케리아 시장을 둘러보기 좋습니다." }] },
        { city: "바르셀로나 공항", arrive: "시간에 맞춰 함께 이동", places: [] },
      ],
    },
    meals: [HOTEL, "불포함", "기내식"],
  },
  {
    cities: ["인천"],
    brief: "오후에 인천 도착",
    air: `${airline} TW408`,
    plan: { summary: "오후 4시 40분 인천국제공항에 도착합니다. 여행이 끝나는 날입니다.", stops: [] },
    meals: ["", "", ""],
  },
];

const MEALS = ["조식", "중식", "석식"] as const;
export type SpainDay = Pick<Draft, "brief" | "art" | "hotel" | "air" | "plan"> & { day: Day };

export const spain = {
  title: "스페인",
  nights: "7박 9일",
  days: drafts.map(({ cities, brief, art, hotel, flights, air, plan, meals }, i): SpainDay => ({
    brief,
    art,
    hotel,
    air,
    plan,
    day: {
      day: i + 1,
      date: dateOf(i),
      cities,
      highlights: [],
      flights: flights ?? [],
      stops: [],
      options: [],
      hotels: hotel ? [{ name: HOTELS[hotel].name, nameEn: HOTELS[hotel].nameEn, stars: HOTELS[hotel].stars }] : [],
      meals: Object.fromEntries(MEALS.flatMap((name, j) => (meals[j] ? [[name, { menu: meals[j], special: false }]] : []))),
    },
  })),
};

export const stays = spain.days.flatMap(({ day, hotel }) => (hotel ? [{ hotel: HOTELS[hotel] as PlanHotel, days: `${day.day}일차` }] : []));
export const nights = stays.length;

/** 기내식을 뺀 식사 횟수 */
export const served = MEALS.map((name, i) => ({ name, count: drafts.filter(({ meals }) => !["", "기내식", "불포함"].includes(meals[i])).length })).filter(({ count }) => count > 0);
