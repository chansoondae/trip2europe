/**
 * 네덜란드·벨기에·프랑스 겨울 아트 투어. 2027년 1월 2일(토) 출발, 1월 10일(일) 귀국. 출발 확정, 모집 마감.
 * 하나투어 확정 일정표(270102 출발)와 카페 글 122817, 119181, 116289를 옮겼다.
 * 이 페이지는 누구나 볼 수 있다. 현지 가이드의 이름과 전화번호, 호텔과 단체 예약번호는 적지 않는다.
 * 전시 기간(2026-12-23 확인): 루이비통 재단 3/8까지, 그랑팔레 1/17까지, 오랑주리 1/25까지, 마르모탕 1/31까지.
 */
import type { Plan } from "@/data/itinerary";
import type { Photo } from "@/data/photos";
import type { PlanHotel, Spot } from "@/data/plan-b";
import type { Artwork } from "@/lib/art";
import type { Day, Flight } from "@/lib/tour";
import almond from "@/public/art/almond.jpg";
import cana from "@/public/art/cana.jpg";
import delft from "@/public/art/delft.jpg";
import ghent from "@/public/art/ghent-altarpiece.jpg";
import icarus from "@/public/art/icarus.jpg";
import liberty from "@/public/art/liberty.jpg";
import marat from "@/public/art/marat.jpg";
import milkmaid from "@/public/art/milkmaid.jpg";
import nightwatch from "@/public/art/nightwatch.jpg";
import pearl from "@/public/art/pearl.jpg";
import pipe from "@/public/art/pipe.jpg";
import sunflowers from "@/public/art/sunflowers.jpg";
import sunrise from "@/public/art/sunrise.jpg";
import terrace from "@/public/art/terrace.jpg";
import victoire from "@/public/art/victoire.jpg";
import waterlilies from "@/public/art/waterlilies.jpg";
import concertgebouwPhoto from "@/public/photos/benelux/amsterdam-concertgebouw.jpg";
import cruiseRoom from "@/public/photos/benelux/bateaux-parisiens-dining-room.jpg";
import cruiseDish from "@/public/photos/benelux/bateaux-parisiens-dish.jpg";
import cruiseEiffel from "@/public/photos/benelux/bateaux-parisiens-eiffel-night.jpg";
import terracePhoto from "@/public/photos/benelux/kroller-muller-cafe-terrace.jpg";
import krollerPhoto from "@/public/photos/benelux/kroller-muller-gallery.jpg";
import sabines from "@/public/photos/benelux/louvre-sabines.jpg";
import pearlPhoto from "@/public/photos/benelux/mauritshuis-pearl-earring.jpg";
import luncheonPhoto from "@/public/photos/benelux/orsay-luncheon-on-the-grass.jpg";
import olympiaPhoto from "@/public/photos/benelux/orsay-olympia.jpg";
import cubePhoto from "@/public/photos/benelux/rotterdam-cube-houses.jpg";
import monalisa from "@/public/photos/tour/louvre-mona-lisa.jpg";
import pyramid from "@/public/photos/tour/louvre-pyramid.jpg";

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;

const ART = {
  pipe: {
    match: "루이비통",
    wall: "france",
    image: pipe,
    title: "귀에 붕대를 감고 파이프를 문 자화상",
    artist: "빈센트 반 고흐",
    year: "1889",
    alt: "귀에 흰 붕대를 감고 털모자를 쓴 반 고흐가 붉은 배경 앞에서 파이프를 물고 있는 자화상",
    note: "고갱과 다툰 직후에 그린 자화상입니다. 1937년 이후 처음으로 프랑스에서 전시되어 루이비통 재단에 걸렸습니다.",
    source: commons("Vincent Willem van Gogh 106.jpg"),
    more: [
      {
        image: liberty,
        title: "민중을 이끄는 자유의 여신",
        artist: "외젠 들라크루아",
        year: "1830, 루브르",
        alt: "삼색기를 든 여신이 바리케이드를 넘어 시민들을 이끄는 그림",
        source: commons("La Liberté guidant le peuple - Eugène Delacroix - Musée du Louvre Peintures RF 129 - après restauration 2024.jpg"),
      },
      {
        image: cana,
        title: "가나의 혼인 잔치",
        artist: "파올로 베로네세",
        year: "1563, 루브르",
        alt: "대리석 기둥이 늘어선 광장에서 수많은 사람이 잔치를 벌이는 그림",
        source: commons("Paolo Veronese 008.jpg"),
      },
    ],
  },
  ghent: {
    match: "겐트",
    wall: "belgium",
    image: ghent,
    title: "겐트 제단화",
    artist: "후베르트와 얀 반 에이크",
    year: "1432",
    alt: "날개를 활짝 연 제단화. 위에는 왕좌에 앉은 신과 성모와 세례 요한, 아래에는 어린 양에게 모여드는 사람들이 그려져 있다",
    note: "〈어린 양에 대한 경배〉로도 불리는 북유럽 유화의 걸작입니다. 전쟁과 약탈로 여러 번 흩어졌다가 이 성당으로 돌아왔습니다.",
    source: commons("Lamgods open.jpg"),
    more: [
      {
        image: waterlilies,
        title: "수련, 해질녘",
        artist: "클로드 모네",
        year: "1914–1926, 오랑주리",
        alt: "노란 저녁빛이 물 위에 번지는 연못을 가로로 길게 그린 그림",
        source: commons("Claude Monet - The Water Lilies - Setting Sun - Google Art Project.jpg"),
      },
    ],
  },
  icarus: {
    match: "브뤼셀",
    wall: "belgium",
    image: icarus,
    title: "이카로스의 추락이 있는 풍경",
    artist: "피터르 브뤼헐의 작품으로 전함",
    year: "1560년경",
    alt: "농부가 밭을 가는 언덕 아래로 초록빛 바다가 펼쳐지고, 배 옆 물 위로 두 다리만 보이는 그림",
    note: "이카로스를 찾아보세요. 오른쪽 아래 배 옆에 물에 빠진 두 다리만 보입니다. 벨기에 왕립미술관 소장품입니다.",
    source: commons("Pieter Bruegel de Oude - De val van Icarus.jpg"),
    more: [
      {
        image: marat,
        title: "마라의 죽음",
        artist: "자크 루이 다비드",
        year: "1793, 벨기에 왕립미술관",
        alt: "욕조에 기댄 채 편지를 쥐고 숨진 마라를 어두운 배경 앞에 그린 그림",
        source: commons("Death of Marat by David.jpg"),
      },
    ],
  },
  pearl: {
    match: "마우리츠하위스",
    wall: "netherlands",
    image: pearl,
    title: "진주 귀걸이를 한 소녀",
    artist: "요하네스 페르메이르",
    year: "1665년경",
    alt: "파란 머릿수건을 두르고 진주 귀걸이를 한 소녀가 어두운 배경 앞에서 어깨 너머로 돌아보는 그림",
    note: "헤이그 마우리츠하위스에 문 여는 시각에 맞춰 들어가 만납니다.",
    source: commons("1665 Girl with a Pearl Earring.jpg"),
    more: [
      {
        image: delft,
        title: "델프트 풍경",
        artist: "요하네스 페르메이르",
        year: "1660–1661, 마우리츠하위스",
        alt: "구름 낀 하늘 아래 강 건너로 보이는 델프트의 성문과 집들",
        source: commons("Vermeer-view-of-delft.jpg"),
      },
      {
        image: terrace,
        title: "밤의 카페 테라스",
        artist: "빈센트 반 고흐",
        year: "1888, 크뢸러 뮐러",
        alt: "별이 뜬 푸른 밤하늘 아래 노란 불빛이 비치는 아를의 카페 테라스",
        source: commons("Van Gogh - Terrasse des Cafés an der Place du Forum in Arles am Abend1.jpeg"),
      },
    ],
  },
  almond: {
    match: "반 고흐 미술관",
    wall: "netherlands",
    image: almond,
    title: "꽃 피는 아몬드 나무",
    artist: "빈센트 반 고흐",
    year: "1890",
    alt: "푸른 하늘을 배경으로 하얀 꽃이 핀 아몬드 나뭇가지를 그린 그림",
    note: "갓 태어난 조카에게 선물하려고 그린 그림입니다. 암스테르담 반 고흐 미술관의 대표작입니다.",
    source: commons("Vincent van Gogh - Almond blossom - Google Art Project.jpg"),
    more: [
      {
        image: sunflowers,
        title: "해바라기",
        artist: "빈센트 반 고흐",
        year: "1889, 반 고흐 미술관",
        alt: "노란 배경 앞 화병에 꽂힌 해바라기",
        source: commons("Vincent van Gogh - Sunflowers - VGM F458.jpg"),
      },
      {
        image: milkmaid,
        title: "우유를 따르는 여인",
        artist: "요하네스 페르메이르",
        year: "1660년경, 라익스",
        alt: "창가에서 노란 윗옷에 파란 앞치마를 두른 여인이 우유를 따르는 그림",
        source: commons("Johannes Vermeer - Het melkmeisje - Google Art Project.jpg"),
      },
      {
        image: nightwatch,
        title: "야간 순찰",
        artist: "렘브란트",
        year: "1642, 라익스",
        alt: "어둠 속에서 대장과 부관을 앞세우고 나서는 민병대원들을 그린 그림",
        source: commons("The Nightwatch by Rembrandt - Rijksmuseum.jpg"),
      },
    ],
  },
  victoire: {
    match: "그랑팔레",
    wall: "france",
    image: victoire,
    title: "생트빅투아르산",
    artist: "폴 세잔",
    year: "1902–1906년경",
    alt: "초록과 파랑의 붓 자국을 쌓아 산과 들판을 그린 세잔의 풍경화",
    note: "세잔이 고향 엑상프로방스에서 수십 번 그린 산입니다. 전시에 걸린 그림과는 다를 수 있습니다.",
    source: commons("Paul Cézanne - Mont Sainte-Victoire - Google Art Project.jpg"),
  },
  sunrise: {
    match: "마르모탕",
    wall: "france",
    image: sunrise,
    title: "인상, 해돋이",
    artist: "클로드 모네",
    year: "1872",
    alt: "푸른 안개가 낀 항구 위로 붉은 해가 떠오르고 작은 배가 지나가는 그림",
    note: "'인상주의'라는 이름을 낳은 그림으로, 마르모탕 모네 미술관의 소장품입니다.",
    source: commons("Monet - Impression, Sunrise.jpg"),
  },
} satisfies Record<string, Artwork>;

export const hero: Artwork = ART.almond;

const airline = "대한항공 (구, 아시아나)";
const outbound: Flight = {
  airline,
  number: "OZ501",
  duration: "14시간 20분",
  from: { time: "10:05", date: "1월 2일", city: "인천", code: "ICN" },
  to: { time: "16:25", date: "1월 2일", city: "파리", code: "CDG" },
};
const inbound: Flight = {
  airline,
  number: "OZ502",
  duration: "12시간 15분",
  from: { time: "18:25", date: "1월 9일", city: "파리", code: "CDG" },
  to: { time: "14:40", date: "1월 10일", city: "다음 날 인천", code: "ICN" },
};

const spot = (name: string, query: string, at: Spot["at"]): Spot => ({ name, query, at });
/** 예약을 마친 호텔과 가까운 미술관. 위치는 오픈스트리트맵에서 확인했다. */
const HOTELS = {
  paris: {
    ...spot("노보텔 파리 상트르 투르 에펠", "Novotel Paris Centre Tour Eiffel, 61 Quai de Grenelle, 75015 Paris", [48.849958, 2.283276]),
    nameEn: "Novotel Paris Centre Tour Eiffel",
    stars: 4,
    city: "파리",
    wall: "france",
    others: [],
    center: spot("에펠탑", "Tour Eiffel, Paris", [48.85826, 2.294501]),
    sights: [
      spot("루브르 박물관", "Musée du Louvre, Paris", [48.861147, 2.338028]),
      spot("오르세 미술관", "Musée d'Orsay, Paris", [48.859919, 2.326582]),
      spot("오랑주리 미술관", "Musée de l'Orangerie, Paris", [48.863765, 2.32266]),
      spot("그랑팔레", "Grand Palais, Paris", [48.866161, 2.312223]),
      spot("루이비통 재단", "Fondation Louis Vuitton, Paris", [48.87665, 2.263338]),
      spot("마르모탕 모네 미술관", "Musée Marmottan Monet, Paris", [48.859411, 2.267256]),
    ],
  },
  ghent: {
    ...spot("이비스 겐트 센트룸 신트 바프스 카테드랄", "ibis Gent Centrum St-Baafs Kathedraal, Limburgstraat 2, 9000 Gent", [51.052839, 3.726198]),
    nameEn: "ibis Gent Centrum St-Baafs Kathedraal",
    stars: 3,
    city: "겐트",
    wall: "belgium",
    others: [],
    center: spot("성 바보 대성당", "Sint-Baafskathedraal, Gent", [51.052979, 3.727161]),
  },
  rotterdam: {
    ...spot("레오나르도 호텔 로테르담 사보이", "Leonardo Hotel Rotterdam Savoy, Hoogstraat 81, 3011 PJ Rotterdam", [51.922393, 4.491743]),
    nameEn: "Leonardo Hotel Rotterdam Savoy",
    stars: 4,
    city: "로테르담",
    wall: "netherlands",
    others: [],
    center: spot("마켓홀", "Markthal, Rotterdam", [51.919771, 4.486259]),
  },
  amsterdam: {
    ...spot("파크 센트랄 암스테르담", "Park Centraal Amsterdam, Stadhouderskade 25, 1071 ZD Amsterdam", [52.361513, 4.883213]),
    nameEn: "Park Centraal Amsterdam",
    stars: 4,
    city: "암스테르담",
    wall: "netherlands",
    others: [],
    center: spot("반 고흐 미술관", "Van Gogh Museum, Amsterdam", [52.358367, 4.88109]),
    sights: [
      spot("라익스 뮤지엄", "Rijksmuseum, Amsterdam", [52.359843, 4.88504]),
      spot("콘세르트헤바우", "Concertgebouw, Amsterdam", [52.356198, 4.879045]),
    ],
  },
} satisfies Record<string, PlanHotel & { nameEn: string; stars: number }>;
type Stay = keyof typeof HOTELS;

/** 전체 지도에 잇는 도시. 지나는 순서대로 적는다. */
const cityStop = (stay: Stay): Spot => ({ ...HOTELS[stay].center, name: HOTELS[stay].city });
export const route: Spot[] = [
  cityStop("paris"),
  cityStop("ghent"),
  spot("브뤼셀", "Royal Museums of Fine Arts of Belgium, Brussels", [50.8419, 4.3578]),
  cityStop("rotterdam"),
  spot("헤이그", "Mauritshuis, Den Haag", [52.080391, 4.314309]),
  spot("오테를로", "Kröller-Müller Museum, Otterlo", [52.095914, 5.81783]),
  cityStop("amsterdam"),
  cityStop("paris"),
];

const photo = (image: Photo["image"], alt: string, label?: string): Photo => ({ image, alt, label });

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

const OFF = "불포함";
const LOCAL = "현지식";
const HOTEL = "호텔식";
const TICKET = "내부 관람, 입장료 포함";
const GUIDED = "내부 관람, 가이드 해설 포함";
const loans = "소장품은 대여나 전시 교체로 걸려 있지 않을 수 있습니다.";

const drafts: Draft[] = [
  {
    date: "1월 2일(토)",
    cities: ["인천", "파리"],
    brief: "파리 도착, 에펠탑 근처 호텔",
    hotel: "paris",
    flights: [outbound],
    plan: {
      summary: "새해 첫 토요일, 파리로 떠납니다. 센강 변 호텔에 짐을 풀고 쉽니다.",
      stops: [
        {
          city: "만나는 곳",
          places: [
            { name: "대한항공 (구, 아시아나)", main: true, text: "오전 8시에 인천공항에서 만나 함께 출발합니다." },
            { name: "트리니티항공 (구, 티웨이)", text: "파리 샤를 드골 공항에 도착해서 만납니다." },
            { name: "파리에 먼저 도착한 분", text: "호텔에서 만납니다." },
          ],
        },
        { city: "파리", arrive: "샤를 드골 공항에서 전용 밴으로 이동", places: [{ name: "호텔 도착", text: "저녁 6시 무렵부터 체크인합니다. 에펠탑까지 걸어서 15분쯤 걸리니, 시차로 일찍 눈을 뜨면 산책하기 좋습니다." }] },
      ],
    },
    meals: ["", "기내식", OFF],
  },
  {
    date: "1월 3일(일)",
    cities: ["파리"],
    brief: "루이비통 재단, 루브르 박물관",
    art: ART.pipe,
    hotel: "paris",
    plan: {
      summary: "반 고흐와 고갱의 특별전을 문 열 때 들어가 보고, 오후에는 루브르를 가이드 해설과 함께 돌아봅니다.",
      stops: [
        {
          city: "파리",
          arrive: "오전 8시 10분 호텔 출발, 전용 차량",
          places: [
            { name: "루이비통 재단 〈귀스타브 파예〉전", main: true, mode: TICKET, text: "오전 9시에 들어갑니다. 수집가 귀스타브 파예가 모은 반 고흐, 고갱, 르동의 작품을 한자리에 모은 전시입니다.", map: "Fondation Louis Vuitton, Paris" },
            { name: "개선문과 샹젤리제 거리", mode: "차창 관람", text: "점심을 먹으러 가는 길에 차 안에서 봅니다." },
            {
              name: "루브르 박물관",
              main: true,
              mode: GUIDED,
              text: "오후 1시 15분에 단체로 들어가 약 3시간 동안 공인 가이드의 해설을 듣습니다. 수신기도 포함입니다.",
              map: "Musée du Louvre, Paris",
              photos: [
                photo(pyramid, "루브르 박물관 안뜰의 유리 피라미드"),
                photo(sabines, "금색 액자에 걸린 다비드의 〈사비니 여인들의 중재〉", "다비드 〈사비니 여인들의 중재〉"),
                photo(monalisa, "루브르에 걸린 레오나르도 다 빈치의 〈모나리자〉", "다 빈치 〈모나리자〉"),
              ],
            },
            { name: "팔레 루아얄", text: "루브르 바로 옆의 회랑과 정원을 산책하고 호텔로 돌아옵니다.", map: "Palais Royal, Paris" },
          ],
        },
      ],
      dishes: { 중식: "미네스트로네, 훈제 닭 오븐구이, 파나코타" },
      notes: ["루이비통 재단은 가이드 해설 없이 자유롭게 봅니다.", "오후 5시 30분 무렵 호텔에 돌아와 자유 시간을 보냅니다.", loans],
    },
    meals: [HOTEL, LOCAL, OFF],
  },
  {
    date: "1월 4일(월)",
    cities: ["파리", "겐트"],
    brief: "오랑주리 모네 특별전, 겐트 제단화",
    art: ART.ghent,
    hotel: "ghent",
    plan: {
      summary: "아침에 모네의 수련을 보고 벨기에로 넘어가, 같은 날 오후 반 에이크의 겐트 제단화 앞에 섭니다.",
      stops: [
        {
          city: "파리",
          arrive: "오전 8시 30분 호텔 출발, 전용 차량",
          places: [{ name: "오랑주리 〈모네, 시간을 그리다〉전", main: true, mode: TICKET, text: "오전 9시에 들어갑니다. 모네가 떠난 지 100년을 기념하는 특별전으로, 타원형 방을 두른 〈수련〉 연작도 함께 봅니다.", map: "Musée de l'Orangerie, Paris" }],
        },
        {
          city: "겐트",
          arrive: "파리에서 전용 차량으로 약 4시간, 휴게소에서 점심",
          places: [
            { name: "성 바보 대성당의 겐트 제단화", main: true, mode: TICKET, text: "오후 4시에 가이드와 함께 들어갑니다. 호텔에서 걸어서 금방입니다.", map: "Sint-Baafskathedraal, Gent" },
            { name: "겐트 구시가지 야경", text: "불이 켜진 운하와 중세 건물 사이를 걷습니다.", map: "Graslei, Gent" },
          ],
        },
      ],
      dishes: { 중식: "휴게소에서 간단히" },
      notes: ["오랑주리는 가이드 해설 없이 자유롭게 봅니다.", "아침에 체크아웃하니 짐을 미리 챙겨 주세요."],
    },
    meals: [HOTEL, "매식", OFF],
  },
  {
    date: "1월 5일(화)",
    cities: ["겐트", "브뤼셀", "로테르담"],
    brief: "벨기에 왕립미술관, 마그리트, 로테르담 건축",
    art: ART.icarus,
    hotel: "rotterdam",
    plan: {
      summary: "브뤼셀에서 브뤼헐과 다비드, 마그리트를 만나고, 현대 건축의 도시 로테르담으로 갑니다.",
      stops: [
        {
          city: "브뤼셀",
          arrive: "오전 8시 겐트 출발, 전용 차량으로 약 1시간",
          places: [
            { name: "그랑플라스와 오줌싸개 동상", mode: "외관 관람", text: "시청사와 길드하우스가 둘러싼 광장에서 시작해 구시가지를 걷습니다.", map: "Grand-Place, Brussels" },
            { name: "벨기에 왕립미술관", main: true, mode: TICKET, text: "오전 10시에 가이드와 함께 들어가 브뤼헐과 다비드 등 옛 거장의 그림을 봅니다.", map: "Royal Museums of Fine Arts of Belgium, Brussels" },
            { name: "르네 마그리트 미술관", main: true, mode: TICKET, text: "오전 11시에 이어서 봅니다. 브뤼셀에서 활동한 초현실주의 화가의 작품을 모은 곳입니다.", map: "Musée Magritte Museum, Brussels" },
          ],
        },
        {
          city: "로테르담",
          arrive: "브뤼셀에서 전용 차량으로 약 2시간",
          places: [
            {
              name: "큐브하우스와 마켓홀",
              mode: "외관 관람",
              text: "기울어진 정육면체 집과 아치 모양의 거대한 시장을 둘러보는 건축 산책입니다.",
              map: "Kubuswoningen, Rotterdam",
              photos: [photo(cubePhoto, "기둥 위에 비스듬히 얹힌 노란 정육면체 집들이 늘어선 로테르담 큐브하우스", "사진 Choinowski, CC BY-SA 4.0")],
            },
          ],
        },
      ],
      dishes: { 중식: "새우를 채운 토마토, 홍합찜과 감자튀김, 브뤼셀 와플" },
      notes: ["저녁은 호텔에서 걸어서 5분쯤 걸리는 마켓홀에서 각자 골라 먹기 좋습니다.", loans],
    },
    meals: [HOTEL, LOCAL, OFF],
  },
  {
    date: "1월 6일(수)",
    cities: ["헤이그", "오테를로", "암스테르담"],
    brief: "진주 귀걸이를 한 소녀, 크뢸러 뮐러",
    art: ART.pearl,
    hotel: "amsterdam",
    plan: {
      summary: "오전에는 진주 귀걸이를 한 소녀를, 오후에는 숲속 미술관에서 밤의 카페 테라스를 만납니다.",
      stops: [
        {
          city: "헤이그",
          arrive: "오전 9시 15분 로테르담 출발, 전용 차량으로 약 40분",
          places: [
            {
              name: "마우리츠하위스",
              main: true,
              mode: TICKET,
              text: "오전 10시에 들어갑니다. 〈진주 귀걸이를 한 소녀〉와 〈델프트 풍경〉이 있는 작은 궁전 같은 미술관입니다.",
              map: "Mauritshuis, Den Haag",
              photos: [photo(pearlPhoto, "조각이 화려한 액자에 걸린 〈진주 귀걸이를 한 소녀〉", "마우리츠하위스의 소녀")],
            },
          ],
        },
        {
          city: "오테를로",
          arrive: "헤이그에서 전용 차량으로 약 1시간 30분",
          places: [
            {
              name: "크뢸러 뮐러 미술관",
              main: true,
              mode: TICKET,
              text: "오후 2시 30분에 들어갑니다. 호헤 벨뤼버 국립공원 안에 있으며, 반 고흐 작품이 암스테르담 반 고흐 미술관 다음으로 많습니다.",
              map: "Kröller-Müller Museum, Otterlo",
              photos: [
                photo(krollerPhoto, "흰 벽에 반 고흐의 그림이 나란히 걸린 전시실과 관람객들", "반 고흐 전시실"),
                photo(terracePhoto, "나무 액자에 걸린 반 고흐의 〈밤의 카페 테라스〉", "〈밤의 카페 테라스〉"),
              ],
            },
          ],
        },
        { city: "암스테르담", arrive: "오테를로에서 전용 차량으로 약 1시간 20분", places: [] },
      ],
      dishes: { 중식: "버섯 수프, 닭꼬치, 이탈리아식 크림 파이" },
      notes: ["두 미술관은 가이드 해설 없이 자유롭게 봅니다.", loans],
    },
    meals: [HOTEL, LOCAL, OFF],
  },
  {
    date: "1월 7일(목)",
    cities: ["암스테르담"],
    brief: "반 고흐 미술관, 라익스, 임윤찬 공연",
    art: ART.almond,
    hotel: "amsterdam",
    plan: {
      summary: "낮에는 반 고흐와 렘브란트를 보고, 밤에는 콘세르트헤바우에서 임윤찬의 베토벤을 듣습니다.",
      stops: [
        {
          city: "암스테르담",
          arrive: "호텔 근처를 걸어서 다닙니다",
          places: [
            { name: "반 고흐 미술관", main: true, mode: TICKET, text: "오전 9시 45분에 갑니다. 〈꽃 피는 아몬드 나무〉와 〈해바라기〉가 있는 곳입니다.", map: "Van Gogh Museum, Amsterdam" },
            { name: "라익스 뮤지엄", main: true, mode: TICKET, text: "오후 2시에 들어갑니다. 렘브란트의 〈야간 순찰〉과 페르메이르의 〈우유를 따르는 여인〉이 있는 네덜란드 국립미술관입니다.", map: "Rijksmuseum, Amsterdam" },
            {
              name: "임윤찬과 로열 콘세르트헤바우 오케스트라",
              main: true,
              mode: "좌석 포함",
              text: "오후 8시 15분에 시작합니다. 이반 피셔의 지휘로 베토벤 피아노 협주곡 2번을 연주합니다.",
              map: "Concertgebouw, Amsterdam",
              photos: [photo(concertgebouwPhoto, "파란 하늘 아래 기둥이 늘어선 콘세르트헤바우 정면", "사진 Sebastian Koppehel, CC BY 4.0")],
            },
          ],
        },
      ],
      dishes: { 중식: "립아이 스테이크, 매시트포테이토, 구운 채소, 커피" },
      notes: [
        "이날은 전용 차량과 가이드가 없습니다.",
        "라익스를 본 뒤 오후 4시 45분 무렵 호텔로 돌아와 쉬고 옷을 갈아입습니다. 공연장으로는 오후 7시 30분에 출발합니다.",
        "연주곡은 임윤찬의 요청으로 리스트 피아노 협주곡 2번에서 바뀌었습니다.",
        loans,
      ],
    },
    meals: [HOTEL, LOCAL, OFF],
  },
  {
    date: "1월 8일(금)",
    cities: ["암스테르담", "파리"],
    brief: "유로스타, 세잔 특별전, 센강 디너 크루즈",
    art: ART.victoire,
    hotel: "paris",
    plan: {
      summary: "유로스타 1등석으로 파리에 돌아와 세잔을 보고, 에펠탑이 빛나는 센강에서 저녁을 먹습니다.",
      stops: [
        {
          city: "파리",
          arrive: "암스테르담 중앙역에서 오전 9시 10분 유로스타 출발, 낮 12시 35분 파리 북역 도착",
          places: [
            { name: "그랑팔레 〈세잔과 우리〉전", main: true, mode: TICKET, text: "오후 2시에 들어갑니다. 세잔의 그림과 그에게 영향을 받은 여러 나라 작가의 작품을 함께 보여 주는 특별전입니다.", map: "Grand Palais, Paris" },
            {
              name: "바토 파리지앵 디너 크루즈",
              main: true,
              mode: "요금 포함",
              text: "오후 6시 15분에 출발해 1시간 30분 동안 야경을 보며 저녁을 먹습니다. 내려서 호텔까지 20분쯤 걷습니다.",
              map: "Bateaux Parisiens, Port de la Bourdonnais, Paris",
              photos: [
                photo(cruiseRoom, "유리 천장 아래 붉은 의자와 식탁이 놓인 유람선 식당"),
                photo(cruiseDish, "흰 접시에 담긴 붉은 과일 디저트"),
                photo(cruiseEiffel, "유람선 창밖으로 불을 밝힌 에펠탑"),
              ],
            },
          ],
        },
      ],
      dishes: { 석식: "센강 디너 크루즈" },
      notes: ["점심은 샹젤리제 거리에서 각자 먹고 그랑팔레까지 걸어갑니다.", "아침 일찍 체크아웃하고 역으로 갑니다. 역까지는 전용 차량이 없습니다."],
    },
    meals: [HOTEL, OFF, "선상식"],
  },
  {
    date: "1월 9일(토)",
    cities: ["파리"],
    brief: "오르세, 마르모탕 모네, 귀국 비행기",
    art: ART.sunrise,
    flights: [inbound],
    plan: {
      summary: "마지막 날까지 인상주의입니다. 오르세를 가이드 해설로 보고 마르모탕 모네 미술관에 들른 뒤 공항으로 갑니다.",
      stops: [
        {
          city: "파리",
          arrive: "오전 9시 호텔 출발, 전용 차량",
          places: [
            {
              name: "오르세 미술관",
              main: true,
              mode: GUIDED,
              text: "오전 9시 30분에 단체로 들어가 공인 가이드의 해설을 듣습니다. 마네부터 반 고흐까지 인상주의의 흐름을 따라갑니다.",
              map: "Musée d'Orsay, Paris",
              photos: [
                photo(luncheonPhoto, "보라색 벽에 걸린 마네의 〈풀밭 위의 점심 식사〉", "마네 〈풀밭 위의 점심 식사〉"),
                photo(olympiaPhoto, "붉은 벽에 걸린 마네의 〈올랭피아〉", "마네 〈올랭피아〉"),
              ],
            },
            { name: "마르모탕 모네 미술관", main: true, mode: TICKET, text: "오후 1시 20분에 들어갑니다. 모네의 작품을 많이 간직한 미술관으로, 모네부터 호크니까지 풍경화를 모은 특별전이 열립니다.", map: "Musée Marmottan Monet, Paris" },
          ],
        },
        { city: "샤를 드골 공항", arrive: "오후 2시 40분 미술관 출발, 전용 차량으로 약 1시간", places: [] },
      ],
      dishes: { 중식: "키슈와 샐러드, 뵈프 부르기뇽, 타르트" },
      notes: [loans],
    },
    meals: [HOTEL, LOCAL, "기내식"],
  },
  {
    date: "1월 10일(일)",
    cities: ["인천"],
    brief: "오후에 인천 도착",
    air: `${airline} OZ502`,
    plan: { summary: "오후 2시 40분 인천국제공항에 도착합니다. 여행이 끝나는 날입니다.", stops: [] },
    meals: ["기내식", "", ""],
  },
];

const MEALS = ["조식", "중식", "석식"] as const;
export type BeneluxDay = Pick<Draft, "brief" | "art" | "hotel" | "air" | "plan"> & { day: Day };

export const benelux = {
  title: "네덜란드·벨기에·프랑스",
  nights: "7박 9일",
  start: "2027년 1월 2일(토)",
  back: "2027년 1월 10일(일)",
  /** 항공권을 뺀 요금(원), 싱글차지(원), 현지 경비(유로) */
  price: { adult: 4_490_000, single: 600_000, tip: 100 },
  days: drafts.map(({ date, cities, brief, art, hotel, flights, air, plan, meals }, i): BeneluxDay => ({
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
      hotels: hotel ? [{ name: HOTELS[hotel].name, nameEn: HOTELS[hotel].nameEn, stars: HOTELS[hotel].stars, confirmed: true }] : [],
      meals: Object.fromEntries(MEALS.flatMap((name, j) => (meals[j] ? [[name, { menu: meals[j], special: false }]] : []))),
    },
  })),
};

/** 같은 호텔에 이어서 묵는 날을 묶는다. */
export const stays = benelux.days
  .reduce<{ hotel: Stay; from: number; to: number }[]>((list, { day: { day }, hotel }) => {
    const last = list.at(-1);
    if (!hotel) return list;
    if (last?.hotel === hotel) last.to = day;
    else list.push({ hotel, from: day, to: day });
    return list;
  }, [])
  .map(({ hotel, from, to }) => ({ hotel: HOTELS[hotel] as PlanHotel, days: from === to ? `${from}일차` : `${from}–${to}일차` }));
export const nights = benelux.days.filter(({ hotel }) => hotel).length;

/** 기내식과 휴게소 매식을 뺀 식사 횟수 */
export const served = MEALS.map((name, i) => ({ name, count: drafts.filter(({ meals }) => !["", "기내식", "매식", OFF].includes(meals[i])).length }));
