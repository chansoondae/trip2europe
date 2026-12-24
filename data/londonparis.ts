/**
 * 런던·파리 아트 투어 7박 9일. 2027년 2월 20일(토) 출발, 2월 28일(일) 귀국.
 * 요금은 항공 불포함 판매가(2026-12-24 확정)이다. 호텔과 포함 사항은 여행사 간략 견적(2월 19일 출발 기준)을, 항공 시각은 대한항공 검색 화면(2026-12-24)을 따른다.
 * 견적에는 일자별 일정이 없어, 받은 사진 속 미술관을 쉬는 날을 피해 나누어 넣었다.
 * 도쿄도 미술관 오르세전(2026-11-14~2027-03-28)에 가 있는 반 고흐의 론강의 별이 빛나는 밤, 밀레의 이삭 줍는 여인들은 넣지 않는다.
 * 루브르와 오랑주리는 화요일, 오르세와 파리 시립 현대미술관은 월요일에 쉰다.
 */
import type { Plan } from "@/data/itinerary";
import type { PlanHotel, Spot } from "@/data/plan-b";
import type { Artwork } from "@/lib/art";
import type { Day, Flight, Hotel } from "@/lib/tour";
import greatCourt from "@/public/photos/londonparis-tour/british-museum-great-court.jpg";
import korea from "@/public/photos/londonparis-tour/british-museum-korea-gallery.jpg";
import moonJar from "@/public/photos/londonparis-tour/british-museum-moon-jar.jpg";
import british from "@/public/photos/londonparis-tour/british-museum-facade.jpg";
import nebamun from "@/public/photos/londonparis-tour/british-museum-nebamun-tomb-painting.jpg";
import rosetta from "@/public/photos/londonparis-tour/british-museum-rosetta-stone.jpg";
import cardPlayers from "@/public/photos/londonparis-tour/courtauld-gallery-cezanne.jpg";
import teRerioa from "@/public/photos/londonparis-tour/courtauld-gallery-gauguin.jpg";
import bar from "@/public/photos/londonparis-tour/courtauld-gallery-manet-bar-folies-bergere.jpg";
import bandaged from "@/public/photos/londonparis-tour/courtauld-gallery-van-gogh.jpg";
import cana from "@/public/photos/londonparis-tour/louvre-veronese-wedding-at-cana.jpg";
import coronation from "@/public/photos/londonparis-tour/louvre-david-coronation-of-napoleon.jpg";
import lamassu from "@/public/photos/londonparis-tour/louvre-lamassu.jpg";
import grandeGalerie from "@/public/photos/londonparis-tour/louvre-grande-galerie.jpg";
import liberty from "@/public/photos/londonparis-tour/louvre-delacroix-liberty.jpg";
import monaLisa from "@/public/photos/londonparis-tour/louvre-mona-lisa.jpg";
import medusa from "@/public/photos/londonparis-tour/louvre-gericault-raft-of-the-medusa.jpg";
import sardanapalus from "@/public/photos/londonparis-tour/louvre-delacroix-sardanapalus.jpg";
import venus from "@/public/photos/londonparis-tour/louvre-venus-de-milo.jpg";
import louvre from "@/public/photos/londonparis-tour/louvre-pyramid-courtyard.jpg";
import dufy from "@/public/photos/londonparis-tour/paris-modern-art-museum-dufy.jpg";
import dance from "@/public/photos/londonparis-tour/paris-modern-art-museum-matisse.jpg";
import ambassadors from "@/public/photos/londonparis-tour/national-gallery-holbein-ambassadors.jpg";
import arnolfini from "@/public/photos/londonparis-tour/national-gallery-van-eyck-arnolfini.jpg";
import nationalGallery from "@/public/photos/londonparis-tour/national-gallery-london-facade.jpg";
import seurat from "@/public/photos/londonparis-tour/national-gallery-seurat.jpg";
import sunflowers from "@/public/photos/londonparis-tour/national-gallery-van-gogh-sunflowers.jpg";
import titian from "@/public/photos/londonparis-tour/national-gallery-titian.jpg";
import turner from "@/public/photos/londonparis-tour/national-gallery-turner.jpg";
import liliesRoom from "@/public/photos/londonparis-tour/orangerie-oval-room.jpg";
import liliesVisitors from "@/public/photos/londonparis-tour/orangerie-monet-water-lilies-visitors.jpg";
import lilies from "@/public/photos/londonparis-tour/orangerie-monet-water-lilies.jpg";
import angelus from "@/public/photos/londonparis-tour/orsay-millet-angelus.jpg";
import auvers from "@/public/photos/londonparis-tour/orsay-van-gogh-church-at-auvers.jpg";
import apples from "@/public/photos/londonparis-tour/orsay-cezanne.jpg";
import clock from "@/public/photos/londonparis-tour/orsay-clock.jpg";
import schuffenecker from "@/public/photos/londonparis-tour/orsay-gauguin.jpg";
import luncheon from "@/public/photos/londonparis-tour/orsay-manet-luncheon-on-the-grass.jpg";
import moulin from "@/public/photos/londonparis-tour/orsay-renoir-moulin-de-la-galette.jpg";
import selfPortrait from "@/public/photos/londonparis-tour/orsay-van-gogh.jpg";
import mondrian from "@/public/photos/londonparis-tour/tate-modern-mondrian.jpg";
import snail from "@/public/photos/londonparis-tour/tate-modern-matisse.jpg";
import boucher from "@/public/photos/londonparis-tour/wallace-collection-boucher.jpg";
import frontRoom from "@/public/photos/londonparis-tour/wallace-collection-portrait-room.jpg";
import greatGallery from "@/public/photos/londonparis-tour/wallace-collection-great-gallery.jpg";
import hertford from "@/public/photos/londonparis-tour/wallace-collection-hertford-house.jpg";
import porcelain from "@/public/photos/londonparis-tour/wallace-collection-porcelain-room.jpg";
import staircase from "@/public/photos/londonparis-tour/wallace-collection-staircase.jpg";
import swing from "@/public/photos/londonparis-tour/wallace-collection-fragonard-swing.jpg";
import bigBen from "@/public/photos/londonparis-tour/london-big-ben.jpg";
import londonEye from "@/public/photos/londonparis-tour/london-eye-red-bus.jpg";
import stPauls from "@/public/photos/londonparis-tour/london-st-pauls-cathedral.jpg";
import towerBridge from "@/public/photos/londonparis-tour/london-tower-bridge.jpg";
import modigliani from "@/public/photos/londonparis-tour/tate-modern-modigliani.jpg";
import pollock from "@/public/photos/londonparis-tour/tate-modern-pollock.jpg";
import turbineHall from "@/public/photos/londonparis-tour/tate-modern-turbine-hall.jpg";
import bacon from "@/public/photos/londonparis-tour/tate-britain-bacon.jpg";
import hirst from "@/public/photos/londonparis-tour/tate-britain-hirst.jpg";
import hockney from "@/public/photos/londonparis-tour/tate-britain-hockney.jpg";
import buren from "@/public/photos/londonparis-tour/paris-modern-art-museum-buren.jpg";
import arc from "@/public/photos/londonparis-tour/paris-arc-de-triomphe.jpg";
import eiffel from "@/public/photos/londonparis-tour/paris-eiffel-night.jpg";
import duchamp from "@/public/photos/londonparis-tour/tate-modern-duchamp.jpg";
import fontana from "@/public/photos/londonparis-tour/tate-modern-fontana.jpg";
import giacometti from "@/public/photos/londonparis-tour/tate-modern-giacometti.jpg";
import leeUfan from "@/public/photos/londonparis-tour/tate-modern-lee-ufan.jpg";
import lichtenstein from "@/public/photos/londonparis-tour/tate-modern-lichtenstein.jpg";
import magritte from "@/public/photos/londonparis-tour/tate-modern-magritte.jpg";
import morandi from "@/public/photos/londonparis-tour/tate-modern-morandi.jpg";
import rothko from "@/public/photos/londonparis-tour/tate-modern-rothko.jpg";
import nike from "@/public/photos/londonparis-tour/louvre-winged-victory.jpg";
import sugarBowl from "@/public/photos/londonparis-tour/orangerie-cezanne.jpg";
import liliesLong from "@/public/photos/londonparis-tour/orangerie-monet-water-lilies-wall.jpg";
import divan from "@/public/photos/londonparis-tour/orangerie-matisse.jpg";
import antonia from "@/public/photos/londonparis-tour/orangerie-modigliani.jpg";
import bather from "@/public/photos/londonparis-tour/orangerie-renoir.jpg";
import bouguereau from "@/public/photos/londonparis-tour/orsay-bouguereau.jpg";
import cabanel from "@/public/photos/londonparis-tour/orsay-cabanel.jpg";
import burial from "@/public/photos/londonparis-tour/orsay-courbet.jpg";
import goulue from "@/public/photos/londonparis-tour/orsay-toulouse-lautrec.jpg";
import olympia from "@/public/photos/londonparis-tour/orsay-manet-olympia.jpg";
import gatesOfHell from "@/public/photos/londonparis-tour/orsay-rodin.jpg";
import circus from "@/public/photos/londonparis-tour/orsay-seurat.jpg";
import hillLawn from "@/public/photos/londonparis-tour/montmartre-sacre-coeur-lawn.jpg";
import maisonRose from "@/public/photos/londonparis-tour/montmartre-maison-rose.jpg";
import portraitist from "@/public/photos/londonparis-tour/montmartre-portrait-artist.jpg";
import sacreCoeur from "@/public/photos/londonparis-tour/montmartre-sacre-coeur.jpg";
import tertre from "@/public/photos/londonparis-tour/montmartre-place-du-tertre.jpg";
import hillView from "@/public/photos/londonparis-tour/montmartre-paris-view.jpg";
import windmill from "@/public/photos/londonparis-tour/montmartre-moulin-de-la-galette.jpg";
import dauphine from "@/public/photos/londonparis-tour/paris-place-dauphine.jpg";
import notreDame from "@/public/photos/londonparis-tour/paris-notre-dame-facade.jpg";
import notreDameSeine from "@/public/photos/londonparis-tour/paris-notre-dame-seine.jpg";
import shakespeare from "@/public/photos/londonparis-tour/paris-shakespeare-and-company.jpg";
import serpentineNorth from "@/public/photos/londonparis-tour/serpentine-north-gallery.jpg";
import serpentineRoom from "@/public/photos/londonparis-tour/serpentine-north-exhibition-room.jpg";
import serpentineZaha from "@/public/photos/londonparis-tour/serpentine-zaha-hadid-extension.jpg";

type Wall = "britain" | "france";
type More = NonNullable<Artwork["more"]>[number];

const RECEIVED = "public/photos/londonparis에 받은 사진";
const work = (image: More["image"], title: string, artist: string, year: string, alt: string): More => ({ image, title, artist, year, alt, source: RECEIVED });
const hang = (wall: Wall, art: More, note: string, more?: More[]): Artwork => ({ ...art, match: art.title, wall, note, more });

/** 첫 화면 사진. 위는 런던, 아래는 파리다. */
export const hero = [
  { image: nationalGallery, city: "런던", place: "내셔널 갤러리", alt: "파란 하늘 아래 트라팔가 광장에서 바라본 런던 내셔널 갤러리", focus: "50% 72%" },
  { image: louvre, city: "파리", place: "루브르 박물관", alt: "흰 구름이 뜬 파란 하늘 아래 유리 피라미드와 루브르 박물관", focus: "50% 86%" },
];

/** 단체 입장권이 포함된 파리의 세 미술관. 사진은 자르지 않고 모두 보여 준다. */
export const tickets = [
  { day: 5, name: "루브르 박물관", perk: "입장권 + 내부 해설 가이드 포함", work: "모나리자", text: "다빈치부터 다비드, 들라크루아까지 봅니다.", image: monaLisa, alt: "휴대폰을 든 사람들 너머로 보이는 루브르의 모나리자" },
  { day: 6, name: "오르세미술관", perk: "입장권 포함", work: "풀밭 위의 점심 식사", text: "마네와 밀레, 르누아르, 반 고흐를 한 건물에서 만납니다.", image: luncheon, alt: "보랏빛 벽에 금빛 액자로 걸린 마네의 풀밭 위의 점심 식사" },
  { day: 7, name: "오랑주리미술관", perk: "입장권 포함", work: "수련", text: "타원형 전시실을 두른 모네의 연못에 들어갑니다.", image: liliesVisitors, alt: "오랑주리미술관에서 모네의 수련 앞에 나란히 앉은 관람객들" },
];

const air = "대한항공";
const outbound: Flight = {
  airline: air,
  number: `${air} 직항`,
  duration: "14시간 50분",
  from: { time: "10:40", date: "2월 20일", city: "인천", code: "ICN" },
  to: { time: "16:30", date: "2월 20일", city: "런던 히스로", code: "LHR" },
};
const inbound: Flight = {
  airline: air,
  number: `${air} 직항`,
  duration: "12시간 15분",
  from: { time: "18:25", date: "2월 27일", city: "파리 샤를 드골", code: "CDG" },
  to: { time: "14:40", date: "2월 28일", city: "다음 날 인천", code: "ICN" },
};

type Leg = { from: string; to: string; duration: string; /** 갈아타는 곳 */ via?: string };
/** 항공권 안내. 2026-12-24에 8명으로 검색한 1인 왕복 요금이다. 오는 편은 모두 다음 날 도착한다. */
export const airfares: { tag: string; airline: string; fare: number; out: Leg; back: Leg }[] = [
  { tag: "1회 경유 최저가", airline: "중국동방항공", fare: 877_800, out: { from: "08:55", to: "17:30", duration: "17시간 35분", via: "상하이" }, back: { from: "20:05", to: "20:45", duration: "16시간 40분", via: "상하이" } },
  { tag: "직항 최저가", airline: "버진애틀랜틱항공 + 트리니티항공", fare: 1_398_440, out: { from: "13:25", to: "18:50", duration: "14시간 25분" }, back: { from: "19:30", to: "16:05", duration: "12시간 35분" } },
  { tag: "대한항공 최저가", airline: "대한항공", fare: 1_583_100, out: { from: "10:40", to: "16:30", duration: "14시간 50분" }, back: { from: "18:25", to: "14:40", duration: "12시간 15분" } },
];

/** 성인 1인 판매가(원). 항공권은 들어 있지 않다. */
export const price = {
  groups: [
    { size: 20, adult: 2_490_000 },
    { size: 30, adult: 2_290_000 },
  ],
  single: 650_000,
  /** 가이드·기사 경비(유로) */
  tip: 90,
};
export const lowest = Math.min(...price.groups.map(({ adult }) => adult));

const HOTELS = {
  london: { name: "홀리데이 인 익스프레스 런던 히스로 T5", nameEn: "Holiday Inn Express London Heathrow T5", stars: 3 },
  paris: { name: "캄파닐 프라임 르 블랑메닐", nameEn: "Campanile Prime Le Blanc-Mesnil", stars: 3 },
} satisfies Record<string, Hotel>;
type Stay = keyof typeof HOTELS;

/** 위치는 오픈스트리트맵에서 찾았다. */
const trafalgar: Spot = { name: "트라팔가 광장", query: "Trafalgar Square, London", at: [51.5084502, -0.1284499] };
const louvreSpot: Spot = { name: "루브르 박물관", query: "Musée du Louvre, Paris", at: [48.8611473, 2.3380277] };
const hotels: Record<Stay, PlanHotel> = {
  london: { city: "런던", wall: "britain", name: HOTELS.london.name, query: `${HOTELS.london.nameEn}, London Road, Slough SL3 8QB`, at: [51.4887704, -0.535913], others: [], center: trafalgar },
  paris: { city: "파리", wall: "france", name: HOTELS.paris.name, query: `${HOTELS.paris.nameEn}, Avenue Pablo Neruda, 93150 Le Blanc-Mesnil`, at: [48.9506813, 2.4663562], others: [], center: louvreSpot },
};

type Draft = {
  date: string;
  cities: string[];
  brief: string;
  wall: Wall;
  art?: Artwork;
  hotel?: Stay;
  flights?: Flight[];
  air?: string;
  plan: Plan;
  /** 조식, 중식, 석식. 빈 문자열은 표시하지 않는다. */
  meals: [string, string, string];
};

const NONE = "불포함";
const collection = "전시 작품은 미술관 사정에 따라 바뀔 수 있습니다.";

/** 묵는 동안 매일 호텔과 시내를 오가는 버스 */
const BUS = "호텔에서 전용 버스로 이동";

const drafts: Draft[] = [
  {
    date: "2월 20일(토)",
    cities: ["인천", "런던"],
    brief: "인천 출발, 런던 도착",
    wall: "britain",
    art: hang("britain", work(bigBen, "빅벤과 빨간 이층 버스", "웨스트민스터", "런던", "파란 하늘 아래 우뚝 선 빅벤과 그 앞을 지나는 빨간 이층 버스, 잔디밭에 앉은 사람들"), "내일부터 버스로 시내를 오가며 만나는 런던입니다."),
    hotel: "london",
    flights: [outbound],
    plan: {
      summary: "인천을 떠나 같은 날 오후 런던 히스로공항에 도착합니다. 공항 가까운 호텔로 가서 쉽니다.",
      stops: [{ city: "런던", places: [{ name: "호텔 도착", text: "관광 없이 호텔로 들어가 쉽니다." }] }],
      notes: ["항공 시각은 대한항공 최저가 편 기준입니다. 고른 항공편에 따라 달라집니다."],
    },
    meals: ["", "기내식", NONE],
  },
  {
    date: "2월 21일(일)",
    cities: ["런던"],
    brief: "영국박물관, 내셔널 갤러리",
    wall: "britain",
    art: hang("britain", work(sunflowers, "해바라기", "빈센트 반 고흐", "1888, 내셔널 갤러리", "내셔널 갤러리에 걸린 반 고흐의 해바라기, 노란 바탕에 노란 꽃병"), "아를의 노란 집에 고갱을 맞으려고 그린 해바라기입니다. 오늘 오후에 봅니다.", [
      work(ambassadors, "대사들", "한스 홀바인", "1533, 내셔널 갤러리", "홀바인의 대사들, 초록 휘장 앞에 선 두 남자와 바닥의 일그러진 해골"),
      work(turner, "전함 테메레르", "J. M. W. 터너", "1839, 내셔널 갤러리", "내셔널 갤러리의 터너 그림 전함 테메레르 앞에 들어 보인 20파운드 지폐"),
    ]),
    hotel: "london",
    plan: {
      summary: "오전에는 영국박물관에서 고대 문명을, 오후에는 내셔널 갤러리에서 르네상스부터 반 고흐까지 봅니다.",
      stops: [
        {
          city: "런던",
          arrive: BUS,
          places: [
            {
              name: "영국박물관",
              main: true,
              mode: "무료 입장",
              text: "로제타석과 이집트 벽화, 아시리아 조각이 있습니다. 유리 천장이 덮인 그레이트 코트에서 시작합니다.",
              photos: [
                { image: greatCourt, alt: "삼각형 유리 천장 아래 둥근 열람실이 선 영국박물관 그레이트 코트", label: "그레이트 코트" },
                { image: rosetta, alt: "영국박물관 로제타석, 세 가지 문자가 빼곡하게 새겨진 검은 돌", label: "로제타석" },
                { image: nebamun, alt: "영국박물관의 고대 이집트 벽화, 늪에서 새를 사냥하는 네바문", label: "네바문의 사냥 벽화" },
              ],
            },
            {
              name: "영국박물관 한국관",
              text: "달항아리와 청화백자를 런던에서 만납니다.",
              photos: [
                { image: moonJar, alt: "영국박물관 한국관 진열대에 놓인 커다란 흰 달항아리", label: "달항아리" },
                { image: korea, alt: "영국박물관 한국관의 한옥 사랑방과 용무늬 청화백자", label: "조선 백자와 한옥" },
                { image: british, alt: "파란 하늘 아래 그리스 신전처럼 기둥이 늘어선 영국박물관 정면", label: "영국박물관 정면" },
              ],
            },
            {
              name: "내셔널 갤러리",
              main: true,
              mode: "무료 입장",
              text: "트라팔가 광장에 선 영국의 대표 회화관입니다. 판에이크와 홀바인, 티치아노, 터너, 쇠라를 지나 반 고흐의 해바라기까지 시대 순서로 봅니다.",
              photos: [
                { image: arnolfini, alt: "판에이크의 아르놀피니 부부의 초상, 손을 맞잡은 초록 드레스의 여인과 검은 모자의 남자", label: "판에이크, 아르놀피니 부부의 초상" },
                { image: titian, alt: "내셔널 갤러리에서 티치아노의 바쿠스와 아리아드네를 보며 해설을 듣는 관람객들", label: "티치아노, 바쿠스와 아리아드네" },
                { image: seurat, alt: "내셔널 갤러리 전시실에 걸린 쇠라의 아니에르에서의 물놀이", label: "쇠라, 아니에르에서의 물놀이" },
              ],
            },
          ],
        },
      ],
      notes: [collection],
    },
    meals: ["호텔식", NONE, NONE],
  },
  {
    date: "2월 22일(월)",
    cities: ["런던"],
    brief: "테이트 브리튼, 코톨드 갤러리, 테이트 모던",
    wall: "britain",
    art: hang("britain", work(bar, "폴리베르제르의 술집", "에두아르 마네", "1882, 코톨드 갤러리", "코톨드 갤러리에 있는 마네의 폴리베르제르의 술집, 바 뒤에 선 여인과 거울에 비친 뒷모습"), "마네가 마지막으로 완성한 큰 그림입니다. 거울 속 뒷모습이 어디에서 본 것인지 찾아보세요.", [
      work(leeUfan, "선으로부터", "이우환", "1978, 테이트", "테이트 모던에 걸린 이우환의 선으로부터, 아래로 갈수록 옅어지는 푸른 선"),
      work(morandi, "정물", "조르조 모란디", "1946, 테이트", "테이트 모던에 걸린 모란디의 정물화, 탁자 위에 나란히 놓인 흰 병과 그릇"),
      work(duchamp, "샘", "마르셀 뒤샹", "1917, 1964년 복제, 테이트", "테이트 모던에 있는 뒤샹의 샘, R. Mutt 1917이라고 서명한 흰 소변기"),
      work(lichtenstein, "꽝!", "로이 리히텐슈타인", "1963, 테이트", "테이트 모던에 걸린 리히텐슈타인의 그림, 만화처럼 그린 전투기와 폭발 장면"),
    ]),
    hotel: "london",
    plan: {
      summary: "영국 미술의 테이트 브리튼, 인상주의의 코톨드, 현대 미술의 테이트 모던을 하루에 잇습니다.",
      stops: [
        {
          city: "런던",
          arrive: BUS,
          places: [
            { name: "테이트 브리튼", main: true, mode: "무료 입장", text: "터너부터 베이컨, 호크니, 허스트까지 영국 미술의 흐름을 따라갑니다.", photos: [
              { image: hockney, alt: "테이트 브리튼에 걸린 호크니의 그림, 푸른 수영장에 튀어 오른 물보라", label: "호크니, 더 큰 첨벙" },
              { image: bacon, alt: "테이트 브리튼에 걸린 프랜시스 베이컨의 세 폭 그림, 주황 바탕의 뒤틀린 형상", label: "베이컨, 십자가 책형 습작" },
              { image: hirst, alt: "테이트 브리튼에서 데미언 허스트의 유리 상자 속 양을 보는 관람객", label: "허스트, 양 떼를 떠나서" },
            ] },
            {
              name: "코톨드 갤러리",
              main: true,
              mode: "입장료 별도",
              text: "서머싯 하우스 안의 작은 미술관입니다. 규모는 작아도 마네와 세잔, 고갱, 반 고흐의 대표작이 모여 있습니다.",
              photos: [
                { image: bandaged, alt: "코톨드 갤러리에 있는 반 고흐의 귀에 붕대를 감은 자화상", label: "반 고흐, 귀에 붕대를 감은 자화상" },
                { image: cardPlayers, alt: "코톨드 갤러리에 있는 세잔의 카드놀이하는 사람들", label: "세잔, 카드놀이 하는 사람들" },
                { image: teRerioa, alt: "코톨드 갤러리에 있는 고갱의 타히티 그림, 두 여인과 잠든 아기", label: "고갱, 테 레리오아(꿈)" },
              ],
            },
            {
              name: "테이트 모던",
              main: true,
              mode: "무료 입장",
              text: "템스 강가의 발전소를 고쳐 만든 현대 미술관입니다. 로스코의 벽화가 사방을 두른 방에 앉아 보고, 지하 탱크스에서 자코메티의 조각을 만납니다.",
              photos: [
                { image: rothko, alt: "테이트 모던 로스코 방, 사방을 두른 검붉은 대형 그림과 관람객들", label: "로스코 방, 시그램 벽화" },
                { image: giacometti, alt: "테이트 모던 탱크스의 자코메티 조각과 긴 그림자", label: "탱크스의 자코메티 조각" },
                { image: pollock, alt: "테이트 모던에 걸린 잭슨 폴록의 그림, 흘리고 뿌린 검은 물감", label: "폴록, 넘버 14" },
              ],
            },
            {
              name: "마티스와 추상",
              text: "색종이와 직선, 캔버스를 가른 칼자국까지 20세기 미술이 바뀌어 간 길을 봅니다.",
              photos: [
                { image: snail, alt: "테이트 모던에서 마티스의 색종이 작품 달팽이를 바닥에 앉아 보는 어른과 아이", label: "마티스, 달팽이" },
                { image: mondrian, alt: "테이트 모던에 걸린 몬드리안의 그림, 검은 선과 빨강, 노랑, 파랑 사각형", label: "몬드리안의 추상화" },
                { image: fontana, alt: "테이트 모던에 걸린 폰타나의 작품, 칼로 길게 가른 캔버스", label: "폰타나, 공간 개념" },
              ],
            },
            {
              name: "터빈 홀, 모딜리아니와 마그리트",
              text: "발전기가 있던 거대한 홀을 지나 전시실로 올라갑니다.",
              photos: [
                { image: turbineHall, alt: "천장 유리창에서 빛이 쏟아지는 테이트 모던의 거대한 터빈 홀", label: "터빈 홀" },
                { image: modigliani, alt: "테이트 모던에 걸린 모딜리아니의 초상화, 모자를 쓰고 앉은 소년", label: "모딜리아니, 어린 농부" },
                { image: magritte, alt: "테이트 모던에 걸린 마그리트의 신문 읽는 남자, 네 칸으로 나눈 같은 방", label: "마그리트, 신문을 든 남자" },
              ],
            },
            {
              name: "템스강의 런던",
              text: "테이트 모던 앞 밀레니엄 다리에 서면 세인트폴 대성당이 마주 보입니다. 런던아이와 타워브리지도 템스강을 따라 있습니다.",
              photos: [
                { image: stPauls, alt: "밀레니엄 다리 끝으로 보이는 세인트폴 대성당의 둥근 지붕", label: "밀레니엄 다리와 세인트폴 대성당" },
                { image: londonEye, alt: "웨스트민스터 다리를 건너는 빨간 이층 버스와 런던아이", label: "런던아이" },
                { image: towerBridge, alt: "파란 하늘 아래 템스강 위에 선 타워브리지와 유람선", label: "타워브리지" },
              ],
            },
          ],
        },
      ],
      notes: [collection],
    },
    meals: ["호텔식", NONE, NONE],
  },
  {
    date: "2월 23일(화)",
    cities: ["런던", "파리"],
    brief: "서펜타인 갤러리, 월리스 컬렉션, 파리 이동",
    wall: "britain",
    art: hang("britain", work(swing, "그네", "장오노레 프라고나르", "1767–1768년경, 월리스 컬렉션", "월리스 컬렉션에 있는 프라고나르의 그네, 신발 한 짝을 날리는 분홍 드레스의 여인"), "로코코를 대표하는 그림입니다. 날아가는 신발 한 짝과 덤불 속에 숨은 남자를 찾아보세요."),
    hotel: "paris",
    plan: {
      summary: "공원 속 서펜타인 갤러리에서 현대 미술을, 귀족의 저택에 그대로 남은 월리스 컬렉션에서 옛 거장을 봅니다. 오후에는 유로스타를 타고 해저 터널을 지나 파리로 갑니다.",
      stops: [
        {
          city: "런던",
          arrive: BUS,
          places: [
            {
              name: "서펜타인 갤러리",
              main: true,
              mode: "무료 입장",
              text: "켄싱턴 가든 호숫가에 있는 현대 미술관입니다. 옛 화약고에 자하 하디드가 흰 지붕을 이어 붙인 노스와, 찻집을 고친 사우스 두 건물에서 그때그때 다른 기획전을 엽니다.",
              photos: [
                { image: serpentineZaha, alt: "물결치듯 휘어진 흰 지붕과 유리벽의 서펜타인 노스, 그 앞 정원 탁자에 앉은 사람들", label: "자하 하디드의 흰 지붕" },
                { image: serpentineNorth, alt: "기둥이 늘어선 벽돌 건물 옆으로 흰 지붕이 이어진 서펜타인 노스 정면", label: "서펜타인 노스" },
                { image: serpentineRoom, alt: "서펜타인 노스의 옛 화약고 전시실, 붉은 벽에 걸린 작품과 관람객들", label: "옛 화약고 전시실" },
              ],
            },
            {
              name: "월리스 컬렉션",
              main: true,
              mode: "무료 입장",
              text: "하트퍼드 후작 집안이 모은 미술품을 살던 저택에서 봅니다. 붉은 벽의 대전시실에 유럽 거장들의 그림이 걸려 있습니다.",
              photos: [
                { image: hertford, alt: "파란 하늘 아래 붉은 벽돌로 지은 월리스 컬렉션의 저택 하트퍼드 하우스", label: "하트퍼드 하우스" },
                { image: staircase, alt: "월리스 컬렉션의 중앙 계단, 붉은 카펫과 금빛 난간", label: "중앙 계단" },
                { image: greatGallery, alt: "월리스 컬렉션 대전시실, 붉은 벽에 늘어선 대형 그림과 청동 조각", label: "대전시실" },
              ],
            },
            {
              name: "부셰의 그림과 저택의 방",
              text: "프라고나르의 스승 부셰의 대작과 프랑스 도자기, 가구를 방마다 둘러봅니다.",
              photos: [
                { image: boucher, alt: "월리스 컬렉션 노란 벽에 나란히 걸린 부셰의 해돋이와 해넘이", label: "부셰, 해돋이와 해넘이" },
                { image: porcelain, alt: "월리스 컬렉션의 도자기 방, 금빛 샹들리에와 진열장", label: "도자기가 놓인 방" },
                { image: frontRoom, alt: "월리스 컬렉션의 초상화가 걸린 붉은 방과 금빛 샹들리에", label: "초상화가 걸린 방" },
              ],
            },
          ],
        },
        { city: "파리", arrive: "런던 세인트판크라스역에서 파리 북역까지 유로스타로 약 2시간 20분", places: [{ name: "호텔 도착", text: "파리에서 네 밤을 묵을 호텔로 갑니다." }] },
      ],
      notes: ["서펜타인 갤러리는 기획전만 열며, 전시 교체 기간에는 한 건물만 볼 수 있습니다.", "유로스타 시각은 예약한 뒤 알려 드립니다.", "유로스타를 타기 전에 여권 심사를 받습니다. 여권을 꼭 손에 지녀 주세요."],
    },
    meals: ["호텔식", NONE, NONE],
  },
  {
    date: "2월 24일(수)",
    cities: ["파리"],
    brief: "루브르 박물관, 노트르담 대성당",
    wall: "france",
    art: hang("france", work(liberty, "민중을 이끄는 자유의 여신", "외젠 들라크루아", "1830, 루브르 박물관", "루브르에 걸린 들라크루아의 민중을 이끄는 자유의 여신, 삼색기를 든 여인과 시민들"), "1830년 7월 혁명을 그렸습니다. 루브르의 붉은 방에 대형 프랑스 회화와 함께 걸려 있습니다.", [
      work(venus, "밀로의 비너스", "고대 그리스", "기원전 2세기, 루브르", "루브르 박물관의 밀로의 비너스, 붉은 대리석 벽 앞의 두 팔 없는 조각상"),
      work(cana, "가나의 혼인 잔치", "파올로 베로네세", "1563, 루브르", "루브르에 걸린 베로네세의 가나의 혼인 잔치, 백 명이 넘는 사람이 모인 거대한 그림"),
      work(nike, "사모트라케의 니케", "고대 그리스", "기원전 2세기, 루브르", "루브르 박물관의 사모트라케의 니케, 뱃머리 위에서 날개를 펼친 승리의 여신상"),
      work(notreDame, "노트르담 대성당", "시테섬", "파리", "파란 하늘 아래 두 탑이 나란히 솟은 노트르담 대성당 정면과 광장을 걷는 사람들"),
    ]),
    hotel: "paris",
    plan: {
      summary: "루브르에서 고대부터 19세기까지 보고, 센강을 따라 노트르담 대성당과 시테섬을 산책합니다.",
      stops: [
        {
          city: "파리",
          arrive: BUS,
          places: [
            {
              name: "루브르 박물관",
              main: true,
              mode: "입장권과 내부 해설 가이드 포함",
              text: "모나리자만 보고 나오지 않습니다. 단체로 빠르게 들어가 해설 가이드와 함께 봅니다. 메소포타미아 조각에서 시작해 이탈리아 회화, 프랑스 대형 회화로 이어 갑니다.",
              photos: [
                { image: monaLisa, alt: "루브르 박물관에서 관람객들 너머로 보이는 다빈치의 모나리자", label: "다빈치, 모나리자" },
                { image: grandeGalerie, alt: "둥근 유리 천장 아래 그림이 양옆으로 끝없이 걸린 루브르 대회랑", label: "이탈리아 회화의 대회랑" },
                { image: lamassu, alt: "루브르 박물관의 아시리아 라마수, 날개 달린 황소와 사자를 안은 영웅", label: "아시리아의 라마수" },
              ],
            },
            {
              name: "프랑스 대형 회화",
              text: "다비드의 신고전주의에서 제리코와 들라크루아의 낭만주의로 넘어가는 길을 큰 그림으로 봅니다.",
              photos: [
                { image: coronation, alt: "루브르에 걸린 다비드의 나폴레옹의 대관식", label: "다비드, 나폴레옹의 대관식" },
                { image: medusa, alt: "루브르에 걸린 제리코의 메두사호의 뗏목, 먼 배를 향해 천을 흔드는 사람들", label: "제리코, 메두사호의 뗏목" },
                { image: sardanapalus, alt: "루브르에 걸린 들라크루아의 사르다나팔루스의 죽음", label: "들라크루아, 사르다나팔루스의 죽음" },
              ],
            },
            {
              name: "노트르담 대성당과 센강 산책",
              main: true,
              text: "2024년 12월 다시 문을 연 노트르담 대성당을 봅니다. 강 건너 오래된 영어 책방 셰익스피어 앤드 컴퍼니에 들르고, 시테섬 서쪽 끝의 조용한 도핀 광장까지 걷습니다.",
              photos: [
                { image: notreDameSeine, alt: "센강과 돌다리 너머로 보이는 노트르담 대성당의 두 탑", label: "센강에서 본 노트르담" },
                { image: shakespeare, alt: "초록 문틀과 빨간 문, 책이 가득한 진열창이 있는 셰익스피어 앤드 컴퍼니 서점", label: "셰익스피어 앤드 컴퍼니" },
                { image: dauphine, alt: "파리 시테섬 도핀 광장의 해바라기 장식을 두른 가게와 초록 아치문", label: "도핀 광장" },
              ],
            },
          ],
        },
      ],
      notes: [collection, "노트르담 대성당 안은 무료지만, 예약과 대기 상황에 따라 외관만 볼 수 있습니다."],
    },
    meals: ["호텔식", NONE, NONE],
  },
  {
    date: "2월 25일(목)",
    cities: ["파리"],
    brief: "오르세미술관, 파리 시립 현대미술관, 에펠탑",
    wall: "france",
    art: hang("france", work(luncheon, "풀밭 위의 점심 식사", "에두아르 마네", "1863, 오르세미술관", "오르세미술관에 걸린 마네의 풀밭 위의 점심 식사"), "1863년 살롱에서 떨어져 낙선전에 걸린 뒤 큰 소동을 일으킨 그림입니다. 런던 코톨드에서 본 마네의 마지막 대작과 견주어 보세요.", [
      work(selfPortrait, "자화상", "빈센트 반 고흐", "1889, 오르세", "오르세미술관에 걸린 반 고흐의 자화상, 소용돌이치는 푸른 바탕"),
      work(auvers, "오베르쉬르우아즈의 교회", "빈센트 반 고흐", "1890, 오르세", "오르세미술관에 걸린 반 고흐의 오베르쉬르우아즈의 교회"),
      work(gatesOfHell, "지옥의 문", "오귀스트 로댕", "1880–1917, 오르세", "오르세미술관에 있는 로댕의 지옥의 문, 인물 조각이 뒤덮은 흰 석고 문"),
      work(goulue, "물랭 루주의 춤", "앙리 드 툴루즈로트레크", "1895, 오르세", "오르세미술관에 걸린 로트레크의 대형 그림, 신사들과 춤추는 무용수"),
    ]),
    hotel: "paris",
    plan: {
      summary: "기차역을 고친 오르세에서 인상주의를 만나고, 에펠탑 건너편 현대미술관에서 20세기로 넘어갑니다.",
      stops: [
        {
          city: "파리",
          arrive: BUS,
          places: [
            {
              name: "오르세미술관",
              main: true,
              mode: "내부 관람, 입장료 포함",
              text: "쿠르베의 장례식과 밀레의 농부에서 르누아르의 무도회까지, 19세기 그림이 바뀌어 간 순서대로 봅니다.",
              photos: [
                { image: burial, alt: "오르세미술관에 걸린 쿠르베의 오르낭의 매장, 무덤가에 늘어선 마을 사람들", label: "쿠르베, 오르낭의 매장" },
                { image: angelus, alt: "오르세미술관에 걸린 밀레의 만종, 저녁 들판에서 기도하는 부부", label: "밀레, 만종" },
                { image: moulin, alt: "오르세미술관에 걸린 르누아르의 물랭 드 라 갈레트의 무도회", label: "르누아르, 물랭 드 라 갈레트의 무도회" },
              ],
            },
            {
              name: "살롱의 비너스와 올랭피아",
              text: "살롱이 사랑한 카바넬과 부그로의 비너스를, 파리를 발칵 뒤집은 마네의 올랭피아와 견주어 봅니다.",
              photos: [
                { image: cabanel, alt: "오르세미술관에 걸린 카바넬의 비너스의 탄생, 파도 위에 누운 비너스", label: "카바넬, 비너스의 탄생" },
                { image: bouguereau, alt: "오르세미술관에 걸린 부그로의 비너스의 탄생, 조개 위에 선 비너스", label: "부그로, 비너스의 탄생" },
                { image: olympia, alt: "오르세미술관에 걸린 마네의 올랭피아", label: "마네, 올랭피아" },
              ],
            },
            {
              name: "세잔, 고갱, 쇠라",
              text: "인상주의 다음을 찾아 저마다의 길을 간 화가들입니다.",
              photos: [
                { image: apples, alt: "오르세미술관에 걸린 세잔의 사과와 오렌지 정물화", label: "세잔, 사과와 오렌지" },
                { image: schuffenecker, alt: "오르세미술관에 걸린 고갱의 그림, 화실에 앉은 여인과 두 아이", label: "고갱, 슈페네케르 가족" },
                { image: circus, alt: "오르세미술관에 걸린 쇠라의 서커스, 색점으로 그린 흰 말과 곡예사", label: "쇠라, 서커스" },
              ],
            },
            {
              name: "파리 시립 현대미술관",
              main: true,
              mode: "무료 입장",
              text: "방 하나를 가득 채운 뒤피의 ‘전기의 요정’과 마티스의 ‘춤’이 있습니다. 상설 전시는 무료입니다.",
              photos: [
                { image: dufy, alt: "파리 시립 현대미술관 뒤피의 전기의 요정, 휘어진 벽을 채운 벽화와 관람객들", label: "뒤피, 전기의 요정" },
                { image: dance, alt: "파리 시립 현대미술관에 있는 마티스의 춤과 의자에 앉은 아이", label: "마티스, 춤" },
                { image: buren, alt: "파리 시립 현대미술관에 있는 다니엘 뷔렌의 줄무늬 작품과 의자에 앉은 아이", label: "뷔렌의 줄무늬" },
              ],
            },
            { name: "에펠탑", mode: "외관 관람", text: "현대미술관에서 센강 건너로 보입니다. 해가 지면 조명이 켜집니다." },
          ],
        },
      ],
      notes: [collection],
    },
    meals: ["호텔식", NONE, NONE],
  },
  {
    date: "2월 26일(금)",
    cities: ["파리"],
    brief: "오랑주리미술관, 몽마르트 언덕",
    wall: "france",
    art: hang("france", work(windmill, "물랭 드 라 갈레트", "몽마르트의 풍차", "파리", "몽마르트의 풍차 물랭 드 라 갈레트, 나무와 아치문 너머로 솟은 모습"), "어제 오르세에서 본 르누아르의 무도회가 열리던 곳입니다. 그림 속 장소를 직접 찾아갑니다.", [
      work(sugarBowl, "짚으로 싼 병, 설탕 그릇과 사과", "폴 세잔", "1890–1894년경, 오랑주리", "오랑주리미술관에 걸린 세잔의 정물화, 병과 설탕 그릇, 사과"),
    ]),
    hotel: "paris",
    plan: {
      summary: "오전에는 오랑주리에서 모네의 수련에 둘러싸이고, 오후에는 개선문을 거쳐 화가들이 살던 몽마르트를 걷습니다.",
      stops: [
        {
          city: "파리",
          arrive: BUS,
          places: [
            {
              name: "오랑주리미술관",
              main: true,
              mode: "내부 관람, 입장료 포함",
              text: "모네가 수련 연작을 걸려고 함께 구상한 타원형 전시실 두 곳이 있습니다. 가운데 의자에 앉아 천천히 봅니다.",
              photos: [
                { image: liliesVisitors, alt: "오랑주리미술관에서 모네의 수련 앞에 나란히 앉은 관람객들", label: "모네, 수련" },
                { image: liliesRoom, alt: "오랑주리미술관의 흰 타원형 전시실, 모네의 수련 연작과 가운데 앉은 사람들", label: "타원형 전시실" },
                { image: liliesLong, alt: "오랑주리미술관의 휘어진 벽을 따라 이어진 모네의 수련과 그 앞을 걷는 두 사람", label: "벽을 따라 이어지는 수련" },
              ],
            },
            {
              name: "르누아르에서 모딜리아니까지",
              text: "아래층에는 화상 폴 기욤이 모은 그림이 있습니다. 세잔과 르누아르, 마티스, 모딜리아니를 한자리에서 봅니다.",
              photos: [
                { image: bather, alt: "오랑주리미술관에 걸린 르누아르의 긴 머리의 목욕하는 여인", label: "르누아르, 긴 머리의 목욕하는 여인" },
                { image: divan, alt: "오랑주리미술관에 걸린 마티스의 소파 위의 여인들", label: "마티스, 소파 위의 여인들" },
                { image: antonia, alt: "오랑주리미술관에 걸린 모딜리아니의 안토니아 초상화", label: "모딜리아니, 안토니아" },
              ],
            },
            {
              name: "개선문",
              mode: "외관 관람",
              text: "나폴레옹이 짓게 한 문으로, 열두 갈래 큰길이 이곳에서 뻗어 나갑니다. 오랑주리에서 몽마르트로 가는 길에 들릅니다.",
              photos: [{ image: arc, alt: "흰 구름이 뜬 파란 하늘 아래 넓은 광장에 선 파리 개선문", label: "개선문" }],
            },
            {
              name: "몽마르트 언덕",
              main: true,
              text: "르누아르와 반 고흐, 피카소가 살며 그림을 그린 동네입니다. 언덕 꼭대기 사크레쾨르 대성당 앞에 서면 파리 시내가 한눈에 들어옵니다.",
              photos: [
                { image: sacreCoeur, alt: "몽마르트 언덕 계단 위에 선 흰 돔의 사크레쾨르 대성당", label: "사크레쾨르 대성당" },
                { image: hillView, alt: "몽마르트 언덕에서 내려다본 파리 시내와 모여 선 사람들", label: "언덕에서 본 파리" },
                { image: hillLawn, alt: "사크레쾨르 대성당 아래 잔디밭에 앉아 쉬는 사람들", label: "대성당 아래 잔디밭" },
              ],
            },
            {
              name: "테르트르 광장과 골목",
              text: "거리의 화가들이 초상화를 그려 주는 광장을 지나, 위트릴로가 그린 분홍빛 집까지 골목을 걷습니다.",
              photos: [
                { image: portraitist, alt: "몽마르트 테르트르 광장에서 초상화를 그리는 거리의 화가", label: "초상화를 그리는 화가" },
                { image: tertre, alt: "몽마르트 테르트르 광장의 붉은 차양 식당과 그림 가판, 거리를 걷는 사람들", label: "테르트르 광장" },
                { image: maisonRose, alt: "몽마르트 골목의 분홍빛 집 라 메종 로즈와 초록 덧창", label: "라 메종 로즈" },
              ],
            },
          ],
        },
      ],
      notes: [collection, "몽마르트는 언덕길과 계단을 걷습니다. 편한 신발을 신어 주세요."],
    },
    meals: ["호텔식", NONE, NONE],
  },
  {
    date: "2월 27일(토)",
    cities: ["파리"],
    brief: "파리 자유 시간, 저녁 비행기",
    wall: "france",
    art: hang("france", work(eiffel, "에펠탑의 밤", "샹드마르스 공원", "파리", "금빛 조명을 밝힌 파리 에펠탑 야경과 잔디밭에 모인 사람들"), "에펠탑의 도시와 작별하는 날입니다.", [
      work(clock, "오르세의 시계", "오르세미술관", "파리", "오르세미술관의 커다란 시계 유리 너머로 보이는 파리와 그 앞에 선 사람"),
    ]),
    flights: [inbound],
    plan: {
      summary: "비행기가 저녁에 떠나 오전부터 이른 오후까지 파리에서 보냅니다.",
      stops: [{ city: "파리", arrive: BUS, places: [{ name: "자유 시간", main: true, mode: "자유 시간", text: "다시 보고 싶은 미술관에 가거나 센강을 따라 걷습니다. 오후에 모여 샤를 드골 공항으로 갑니다." }] }],
      notes: ["항공 시각은 대한항공 최저가 편 기준입니다. 고른 항공편에 따라 달라집니다."],
    },
    meals: ["호텔식", NONE, "기내식"],
  },
  {
    date: "2월 28일(일)",
    cities: ["인천"],
    brief: "인천 도착",
    wall: "france",
    art: hang("france", work(lilies, "수련 앞에서", "오랑주리미술관", "파리", "오랑주리미술관 벽을 두른 모네의 수련 앞에 선 관람객"), ""),
    air: `${air} 직항`,
    plan: { summary: "오후 2시 40분 인천국제공항에 도착합니다. 여행이 끝나는 날입니다.", stops: [] },
    meals: ["", "", ""],
  },
];

export const londonparis = {
  title: "런던·파리 아트 투어",
  nights: "7박 9일",
  start: "2027년 2월 20일(토)",
  back: "2027년 2월 28일(일)",
  days: drafts.map(({ date, cities, brief, wall, art, hotel, flights, air, plan, meals }, i) => ({
    brief,
    wall,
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
      hotels: hotel ? [HOTELS[hotel]] : [],
      meals: Object.fromEntries(
        (["조식", "중식", "석식"] as const).flatMap((name, j) => (meals[j] ? [[name, { menu: meals[j], special: false }]] : [])),
      ),
    } satisfies Day,
  })),
};

/** 호텔마다 묵는 일차 */
export const stays = (Object.keys(hotels) as Stay[]).map((key) => {
  const days = londonparis.days.filter(({ hotel }) => hotel === key).map(({ day }) => day.day);
  return { hotel: hotels[key], days: `${days[0]}–${days.at(-1)}일차`, nights: days.length };
});
