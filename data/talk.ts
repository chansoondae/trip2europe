/**
 * 강연 화면. 번호는 content/art-history-talk.md의 [번호]와 하나씩 짝이다.
 * 좌표는 모두 그림의 왼쪽 위를 0, 오른쪽 아래를 100으로 본 퍼센트다.
 */
import type { Museum } from "@/data/arthistory";
import type lengths from "@/data/talk-music.json";

type Point = [x: number, y: number];
export type Mark =
  | { kind: "circle"; at: Point; r: [rx: number, ry: number] }
  | { kind: "line"; points: Point[]; arrow?: true; curve?: true }
  | { kind: "box"; at: Point; size: [w: number, h: number] }
  | { kind: "check" | "question" | "eye"; at: Point };

/** 그림 안에서 따로 움직이는 것 */
export type Motion = "swing" | "basket" | "skull" | "skull-open" | "steam" | "beam" | "dawn" | "weep";

export type Art = { src: string; width: number; height: number; title: string; by: string; year: string; at?: Museum; /** 노란 펜이 안 보이는 밝은 그림은 빨간 펜 */ red?: true };
const talk = (file: string, width: number, height: number, title: string, by: string, year: string, at?: Museum, red?: true): Art => ({ src: `/talk/${file}.jpg`, width, height, title, by, year, at, red });
const local = (src: string, width: number, height: number, title: string, by: string, year: string, at?: Museum, red?: true): Art => ({ src, width, height, title, by, year, at, red });

export const arts = {
  cimabue: talk("cimabue-the-mocking-of-christ", 1889, 2400, "조롱받는 그리스도", "치마부에", "1280년경", "louvre", true),
  giotto: talk("giotto-stigmata", 1481, 2400, "성흔을 받는 성 프란체스코", "조토", "1295–1300년경", "louvre"),
  piero: talk("piero-della-francesca-the-baptism-of-christ", 1671, 2400, "그리스도의 세례", "피에로 델라 프란체스카", "1437–45년경", "ng", true),
  mona: talk("leonardo-mona-lisa", 2818, 4200, "모나리자", "레오나르도 다빈치", "1503–19년경", "louvre"),
  raphael: talk("raphael-la-belle-jardiniere", 1543, 2400, "아름다운 정원사", "라파엘로", "1507–08", "louvre"),
  arnolfini: talk("van-eyck-arnolfini-portrait", 3363, 4600, "아르놀피니 부부의 초상", "얀 반 에이크", "1434", "ng"),
  holbein: talk("holbein-the-ambassadors", 2600, 2562, "대사들", "한스 홀바인", "1533", "ng"),
  titian: talk("titian-bacchus-and-ariadne", 2400, 2172, "바쿠스와 아리아드네", "티치아노", "1520–23", "ng"),
  emmaus: talk("caravaggio-supper-at-emmaus", 2400, 1707, "엠마오의 만찬", "카라바조", "1601", "ng"),
  rembrandt: talk("rembrandt-self-portrait-at-the-age-of-63", 1940, 2400, "63세의 자화상", "렘브란트", "1669", "ng"),
  swing: talk("fragonard-swing", 1878, 2400, "그네", "장오노레 프라고나르", "1767–68년경", "wallace"),
  horatii: talk("david-the-oath-of-the-horatii", 2400, 1861, "호라티우스 형제의 맹세", "자크루이 다비드", "1784", "louvre"),
  liberty: talk("delacroix-liberty-leading-the-people", 2400, 1920, "민중을 이끄는 자유의 여신", "외젠 들라크루아", "1830", "louvre"),
  angelus: talk("millet-the-angelus", 2400, 1996, "만종", "장프랑수아 밀레", "1857–59", "orsay"),
  photo: talk("daguerre-boulevard", 2400, 1724, "탕플 대로", "루이 다게르", "1838년경"),
  manet: talk("manet-bar", 2400, 1792, "폴리베르제르의 술집", "에두아르 마네", "1882", "courtauld"),
  wave: talk("hokusai-great-wave", 2400, 1613, "가나가와의 큰 파도", "가쓰시카 호쿠사이", "1831년경", undefined, true),
  lazare: talk("monet-la-gare-saint-lazare", 2400, 1755, "생라자르역", "클로드 모네", "1877", "orsay"),
  lily: talk("monet-the-water-lily-pond", 2400, 2328, "수련 연못", "클로드 모네", "1899", "ng"),
  sunflowers: talk("van-gogh-sunflowers", 1888, 2400, "해바라기", "빈센트 반 고흐", "1888", "ng", true),
  ear: talk("van-gogh-bandaged-ear", 1920, 2333, "귀에 붕대를 감은 자화상", "빈센트 반 고흐", "1889", "courtauld", true),
  apples: talk("cezanne-apples-and-oranges", 2400, 1886, "사과와 오렌지", "폴 세잔", "1899년경", "orsay"),
  derain: local("/museum/tate-modern/derain-henri-matisse.jpg", 960, 1389, "앙리 마티스", "앙드레 드랭", "1905", "modern"),
  weeping: local("/museum/history/works/picasso-weeping-woman.jpg", 989, 1200, "우는 여인", "파블로 피카소", "1937", "modern", true),
  kandinsky: local("/museum/tate-modern/kandinsky-cossacks.jpg", 960, 694, "코사크", "바실리 칸딘스키", "1910–11", "modern", true),
  duchamp: local("/photos/londonparis-tour/tate-modern-duchamp.jpg", 966, 725, "샘", "마르셀 뒤샹", "1917, 1964년 복제", "modern", true),
  rothko: local("/photos/londonparis-tour/tate-modern-rothko.jpg", 966, 725, "시그램 벽화", "마크 로스코", "1958–59", "modern"),
  warhol: local("/museum/tate-modern/warhol-marilyn-diptych.jpg", 660, 495, "마릴린 두폭화", "앤디 워홀", "1962", "modern", true),
  hockney: local("/photos/londonparis-tour/tate-britain-hockney.jpg", 966, 725, "더 큰 첨벙", "데이비드 호크니", "1967", "britain", true),
} satisfies Record<string, Art>;
export type ArtId = keyof typeof arts;

export type Shot = {
  art: ArtId;
  /** 가운데 놓을 곳과 배율. 없으면 그림 전체 */
  cam?: [x: number, y: number, zoom: number];
  marks?: Mark[];
  /** 같은 그림의 앞 화면에 그린 표시를 남긴다 */
  keep?: true;
  motion?: Motion;
  /** 천천히 다가간다 */
  slow?: true;
};
/** ==형광펜==, __밑줄__, 앞에 "✓ "를 붙이면 체크 표시 */
export type Screen = { wall: string } & (
  | { cover: "open" | "end" }
  | { chart: string[] | "all"; hot?: string[]; cam?: [x: number, y: number, zoom: number]; note?: string; /** 말에 맞춰 선이 따라 내려갈 사조. beats의 marks는 처음, 끝, 그다음부터 한 구간씩이다 */ trail?: string[]; /** 계보도를 덮는 장면들(Opening.tsx)로 시작한다 */ opening?: true }
  /** "# "로 시작하면 묶음 제목 */
  | { board: string[]; title: string; checked?: true }
  | { shot: Shot; points: string[] }
  | { pair: [Shot, Shot]; points: string[] }
);

const circle = (x: number, y: number, rx: number, ry: number): Mark => ({ kind: "circle", at: [x, y], r: [rx, ry] });
const line = (...points: Point[]): Mark => ({ kind: "line", points });
const arrow = (...points: Point[]): Mark => ({ kind: "line", points, arrow: true, curve: true });
const curve = (...points: Point[]): Mark => ({ kind: "line", points, curve: true });
const box = (x: number, y: number, w: number, h: number): Mark => ({ kind: "box", at: [x, y], size: [w, h] });
const check = (x: number, y: number): Mark => ({ kind: "check", at: [x, y] });
const eye = (x: number, y: number): Mark => ({ kind: "eye", at: [x, y] });

export const screens: Record<string, Screen> = {
  "open-1": { wall: "gothic", cover: "open" },
  "open-2": { wall: "", chart: "all", opening: true },
  "open-3": { wall: "", chart: "all", trail: ["a", "b", "f", "i", "k", "l", "n", "z"] },
  "open-4": { wall: "florence", title: "세 가지 질문", board: ["빛은 ==어디서== 올까?", "저 사람은 ==진짜 거기== 있는 것 같은가?", "누구에게 ==배우고==, 누구에게 ==맞섰을까==?"] },

  "giotto-1": { wall: "gothic", pair: [{ art: "cimabue" }, { art: "giotto" }], points: ["스승과 제자, ==뭐가 다를까요?=="] },
  "giotto-2": { wall: "gothic", pair: [{ art: "cimabue", marks: [circle(50, 14, 30, 10), curve([6, 33], [30, 29], [60, 29], [94, 36])] }, { art: "giotto" }], points: ["금빛은 하늘이 아니라 ==거룩한 세계==", "2019년 __부엌에서 발견__"] },
  "giotto-3": { wall: "gothic", shot: { art: "giotto", cam: [42, 54, 2.1], marks: [curve([36, 53], [48, 54], [58, 57], [59, 67]), curve([24, 69], [38, 71], [60, 69])] }, points: ["옷 아래에 ==무릎==이 있다", "✓ 저 사람은 거기 있다"] },
  "giotto-4": { wall: "gothic", shot: { art: "giotto", cam: [48, 43, 1.6], marks: [arrow([45.4, 26], [49.8, 42.5]), arrow([71.6, 20.6], [29.8, 48.2]), arrow([79, 42.5], [24.2, 66.5]), arrow([76, 43.8], [59.4, 67.6]), arrow([59.4, 29.8], [38.4, 49.5])] }, points: ["손과 발, 옆구리에 닿는 ==빛=="  , "무게, 그리고 __감정__"] },
  "giotto-5": { wall: "", chart: ["a", "b", "c"], hot: ["b", "c"], cam: [50, 10, 1.3], note: "남쪽 피렌체, 북쪽 플랑드르" },

  "piero-1": { wall: "florence", shot: { art: "piero", marks: [line([50, 32], [50, 93])] }, points: ["한 줄로 선 ==비둘기, 물그릇, 얼굴, 손, 발=="] },
  "piero-2": { wall: "florence", shot: { art: "piero", keep: true, marks: [box(38, 42, 25, 52), box(77, 58, 17, 25)] }, points: ["가까우면 크게, 멀면 작게", "==원근법==: 벽이 __창문__이 되다"] },
  "mona-1": { wall: "florence", shot: { art: "mona" }, points: ["세로 77센티미터", "웃는 걸까, ==아닐까?=="] },
  "mona-2": { wall: "florence", shot: { art: "mona", cam: [45.5, 29, 4], marks: [circle(46, 31, 6, 2.6)] }, points: ["입꼬리에 ==선이 없다==", "__스푸마토__: 연기처럼 사라진"] },
  "mona-3": { wall: "florence", shot: { art: "mona", cam: [48, 30, 1.45], marks: [line([4, 36], [29, 36]), line([70, 29], [96, 29])] }, points: ["왼쪽과 오른쪽의 ==높이가 다르다=="] },
  "raphael-1": { wall: "florence", shot: { art: "raphael", marks: [line([49, 11], [6, 93], [84, 93], [49, 11])] }, points: ["편안한 ==세모꼴==", "300년 동안 학교의 __정답__"] },
  "raphael-2": { wall: "florence", shot: { art: "raphael", cam: [42, 44, 1.45], marks: [arrow([44, 25], [30, 34], [29, 44]), arrow([33, 48], [42, 40], [47, 29]), arrow([52, 62], [44, 60], [36, 53])] }, points: ["눈길이 ==빙글빙글== 돈다"] },

  "north-1": { wall: "", chart: ["a", "b", "c"], hot: ["c"], cam: [76, 11, 2.1], note: "남쪽은 자, 북쪽은 돋보기" },
  "arnolfini-1": { wall: "flanders", shot: { art: "arnolfini", marks: [circle(51, 13, 14, 8), circle(47, 91, 11, 7), circle(8, 48, 7, 8), circle(8, 92, 8, 6)] }, points: ["기름에 갠 물감, ==유화==", "✓ 놋쇠의 반짝임", "✓ 강아지 털 한 올"] },
  "arnolfini-2": { wall: "flanders", shot: { art: "arnolfini", cam: [50.5, 28.5, 5.2], marks: [circle(50.5, 30, 4.8, 3.6), line([42.5, 22.6], [54.5, 22.6])], slow: true }, points: ["문으로 들어오는 ==두 사람==", "“얀 반 에이크가 __여기 있었다__, 1434”"] },
  "holbein-1": { wall: "flanders", shot: { art: "holbein", motion: "skull", marks: [check(43, 21), check(44, 59), check(57, 26), check(66, 56), circle(65, 56.5, 5, 3.5)] }, points: ["✓ 천구의", "✓ 지구의", "✓ 해시계", "✓ 악기"] },
  "holbein-2": { wall: "flanders", shot: { art: "holbein", cam: [48, 84, 1.7], motion: "skull", marks: [circle(47, 88, 29, 9), { kind: "question", at: [80, 79] }] }, points: ["발밑의 이 얼룩은 ==무엇일까요?=="] },
  "holbein-3": { wall: "flanders", shot: { art: "holbein", motion: "skull-open" }, points: ["옆에서 봐야 보이는 ==해골==", "__그림 옆에 직접__ 서야 보입니다"] },

  "titian-1": { wall: "venice", shot: { art: "titian", marks: [circle(28, 8, 13, 7), circle(11, 62, 10, 16)] }, points: ["금만큼 귀한 파랑, ==울트라마린==", "피렌체는 __선__, 베네치아는 __색__"] },
  "titian-2": { wall: "venice", shot: { art: "titian", cam: [36, 48, 1.5], marks: [arrow([54, 62], [47, 26], [30, 32], [18, 46])] }, points: ["첫눈에 반해 ==뛰어내리다=="] },
  "titian-3": { wall: "venice", shot: { art: "titian", cam: [14, 10, 2.4], marks: [circle(11, 5, 9, 5)] }, points: ["왕관이 ==별자리==가 되다"] },

  "baroque-1": { wall: "", chart: ["a", "b", "c", "e", "f"], hot: ["f"], cam: [42, 20, 1.45], note: "1600년, 누군가 불을 껐습니다" },
  "emmaus-1": { wall: "baroque", shot: { art: "emmaus", motion: "beam" }, points: ["✓ 빛은 ==왼쪽 위==에서", "금박이 아니라 __조명__"] },
  "emmaus-2": { wall: "baroque", shot: { art: "emmaus", marks: [arrow([32, 50], [27, 55], [21, 60]), arrow([84, 50], [91, 51], [99, 55]), arrow([80, 46], [75, 46], [71, 49]), circle(31, 17, 8, 13)] }, points: ["팔이 ==화면 밖으로==", "우리는 식탁 __앞자리__에"] },
  "emmaus-3": { wall: "baroque", shot: { art: "emmaus", cam: [61, 72, 2.5], motion: "basket", marks: [circle(62.5, 71.5, 9.5, 9.5)] }, points: ["==떨어지기 직전==의 바구니"] },
  "rembrandt-1": { wall: "baroque", shot: { art: "rembrandt", motion: "dawn" }, points: ["예순세 살, ==마지막 해=="] },
  "rembrandt-2": { wall: "baroque", shot: { art: "rembrandt", cam: [44, 27, 3], slow: true }, points: ["물감이 그대로 ==주름==이 되다", "이 앞에서 __1분__만"] },

  "swing-1": { wall: "rococo", shot: { art: "swing", motion: "swing" }, points: ["태양왕이 떠난 뒤의 ==분홍빛=="] },
  "swing-2": { wall: "rococo", shot: { art: "swing", motion: "swing", marks: [circle(22.5, 54, 4, 3.4), circle(16, 82, 12, 8), circle(83, 75, 9, 7)] }, points: ["날아가는 ==신발==", "숨은 애인", "모르는 남자"] },
  "swing-3": { wall: "rococo", shot: { art: "swing", cam: [12, 54, 2.2], motion: "swing", marks: [circle(6.5, 49.5, 5, 5)] }, points: ["쉿, ==비밀이야==", "20여 년 뒤, __대혁명__"] },

  "horatii-1": { wall: "neoclassic-romantic", shot: { art: "horatii", marks: [box(6, 9, 28, 85), box(38, 9, 24, 85), box(64, 9, 35, 85)] }, points: ["아치 셋, ==무리 셋==", "아들들, 아버지, 여인들"] },
  "horatii-2": { wall: "neoclassic-romantic", shot: { art: "horatii", marks: [line([14, 49], [46, 38]), line([31, 92], [46, 38]), line([54, 50], [46, 38]), curve([63, 62], [73, 58], [84, 58], [92, 66], [96, 80])] }, points: ["남자들은 ==직선==", "여인들은 ==곡선==", "__선과 이성__의 귀환"] },
  "liberty-1": { wall: "neoclassic-romantic", shot: { art: "liberty", marks: [line([50, 2], [4, 94], [96, 94], [50, 2])] }, points: ["다시 ==세모꼴==, 이번엔 혁명", "1830년 7월, 파리"] },
  "liberty-2": { wall: "neoclassic-romantic", shot: { art: "liberty", marks: [circle(46, 9, 16, 9), circle(42, 59, 10, 11)] }, points: ["파랑, 하양, 빨강이 ==두 번==", "__색과 감정__의 반격"] },
  "liberty-3": { wall: "neoclassic-romantic", shot: { art: "liberty", cam: [86, 42, 2.8], marks: [circle(87, 40, 4, 5)] }, points: ["연기 속의 ==노트르담==", "옛날이야기가 아니라 __지금 여기__"] },

  "angelus-1": { wall: "realism", shot: { art: "angelus", marks: [circle(74.5, 32, 3.5, 5)] }, points: ["들판 끝에서 들리는 ==종소리==", "농부가 __주인공__이 되다"] },
  "photo-1": { wall: "realism", shot: { art: "photo" }, points: ["1839년, ==사진==이 나오다", "대낮 큰길에 왜 아무도 없을까?"] },
  "photo-2": { wall: "realism", shot: { art: "photo", cam: [21, 77, 4], marks: [circle(21, 78, 3, 5)] }, points: ["사진에 찍힌 ==첫 사람==", "그럼 화가는 __뭘 해야 할까?__"] },
  "manet-1": { wall: "realism", shot: { art: "manet" }, points: ["뒤는 전부 ==거울==", "얀 반 에이크의 거울이 __다시__"] },
  "manet-2": { wall: "realism", shot: { art: "manet", marks: [arrow([52, 6], [66, 2], [82, 9]), circle(94, 13, 5.5, 13), circle(6, 6, 5, 6)] }, points: ["거울이 ==안 맞는다==", "그 손님은 바로 __우리__", "✓ 곡예사의 초록 신발"] },

  "impression-1": { wall: "", chart: ["a", "b", "c", "e", "f", "g", "h", "i", "v", "j", "p", "u", "k"], hot: ["p", "u", "k"], cam: [50, 53, 1.12], note: "미술 밖에서 온 두 개의 선" },
  "wave-1": { wall: "impressionism", shot: { art: "wave", marks: [circle(63.5, 70, 7, 8)] }, points: ["후지산이 ==파도보다 작다==", "그림자 없는 납작한 색"] },
  "lazare-1": { wall: "impressionism", shot: { art: "lazare", motion: "steam" }, points: ["주인공은 기차가 아니라 ==증기==", "물건이 아니라 __물건에 닿은 빛__"] },
  "lazare-2": { wall: "impressionism", shot: { art: "lazare", cam: [48, 66, 3.2], motion: "steam", slow: true }, points: ["가까이는 ==물감==, 멀리는 ==햇빛==", "놀림이 이름이 되다, __인상주의__"] },
  "lily-1": { wall: "impressionism", shot: { art: "lily", marks: [curve([1, 47], [25, 39], [50, 37], [78, 40], [99, 48])] }, points: ["정원에 놓은 ==일본식 다리==", "마지막 수련은 __오랑주리__에"] },

  "sun-1": { wall: "post-impressionism", shot: { art: "sunflowers" }, points: ["노랑 위에 노랑, 또 ==노랑=="] },
  "sun-2": { wall: "post-impressionism", shot: { art: "sunflowers", cam: [42, 80, 2.8], marks: [line([34, 81], [46, 85])] }, points: ["꽃병에 쓴 이름, ==빈센트==", "친구를 기다리며 그린 그림"] },
  "ear-1": { wall: "post-impressionism", shot: { art: "ear", marks: [circle(29, 45, 9, 12), box(59, 11, 20, 45)] }, points: ["고갱이 떠난 ==직후==", "등 뒤에 건 __일본 판화__"] },
  "cezanne-1": { wall: "post-impressionism", shot: { art: "apples", marks: [eye(17, 7), arrow([18.5, 12], [23, 25], [28, 38]), circle(33, 50, 13, 11), eye(91, 20), arrow([87, 20.5], [76, 22.5], [63, 25]), circle(46.5, 25, 14.5, 7)] }, points: ["접시는 ==위에서==, 그릇은 ==옆에서==", "사과 한 접시가 __원근법__을 무너뜨리다"] },

  "modern-1": { wall: "", chart: ["a", "b", "c", "e", "f", "g", "h", "i", "v", "j", "p", "u", "k", "l", "q", "m", "n", "o"], hot: ["l", "m", "n", "o"], cam: [50, 80, 1.18], note: "색, 형태, 그리고 대상이 사라지다" },
  "derain-1": { wall: "modern", shot: { art: "derain", marks: [circle(32, 30, 10, 19)] }, points: ["그림자가 ==초록==", "“야수들 같다”, __야수파__"] },
  "weeping-1": { wall: "modern", shot: { art: "weeping", marks: [circle(42, 34.5, 7, 5), circle(62, 29, 8, 5.5), curve([71, 26], [76, 40], [77, 49], [68, 50])] }, points: ["얼굴은 옆모습, 눈은 ==두 개==", "세잔의 사과를 __얼굴__에"] },
  "weeping-2": { wall: "modern", shot: { art: "weeping", cam: [54, 52, 1.75], motion: "weep", marks: [circle(56, 56, 11, 7)] }, points: ["손수건을 ==이로 물고==", "1937년, __게르니카__"] },
  "kandinsky-1": { wall: "modern", shot: { art: "kandinsky", marks: [curve([19, 71], [30, 50], [44, 43], [55, 50], [60, 67]), circle(78.5, 47, 3.4, 5.5), circle(87, 46, 3.4, 5.5), circle(95, 46.5, 3.4, 5.5)] }, points: ["✓ 무지개", "✓ 빨간 모자의 ==기병 셋==", "음악처럼 보는 그림, __추상__"] },

  "duchamp-1": { wall: "surrealism", shot: { art: "duchamp" }, points: ["제목은 ==샘==", "1917년"] },
  "duchamp-2": { wall: "surrealism", shot: { art: "duchamp", cam: [56, 70, 2.6], marks: [line([50, 78], [66, 78])] }, points: ["고르고, 이름 붙이고, ==자리를 옮기다==", "손일까, __생각__일까?"] },
  "rothko-1": { wall: "abstract-expressionism", shot: { art: "rothko", cam: [51, 47, 1.7], slow: true }, points: ["찾지 말고 ==앉아 있기=="] },
  "warhol-1": { wall: "contemporary", shot: { art: "warhol", marks: [box(0.8, 1, 48.5, 91), box(51.5, 1, 48, 91)] }, points: ["화려한 ==스타==", "흐려지는 ==사람=="] },

  "hockney-1": { wall: "contemporary", shot: { art: "hockney", cam: [48, 48, 1.25] }, points: ["사람은 없다. 그런데 ==방금 누가 있었다=="] },
  "hockney-2": { wall: "contemporary", shot: { art: "hockney", cam: [49, 62, 2.6], marks: [circle(49, 63, 9, 13)] }, points: ["2초의 물보라를 ==2주== 동안", "사진이 있는데 왜 그려? __이게 대답__"] },
  "hockney-3": { wall: "contemporary", pair: [{ art: "giotto", cam: [50, 38, 1.5] }, { art: "hockney", cam: [48, 47, 1.5] }], points: ["금빛 하늘에서 ==푸른 하늘==까지", "__700년__"] },

  "end-1": { wall: "", chart: "all", hot: ["a", "z"], note: "물려받고, 맞서고" },
  "end-2": { wall: "florence", title: "세 가지 질문", checked: true, board: ["빛은 금박에서, 조명에서, 햇빛에서, ==색 자체==에서", "사람은 무게를 얻고, 조각나고, ==물보라==만 남기고", "누구에게 배우고 맞섰는지, 이제 ==선을 따라가면== 보인다"] },
  "end-3": { wall: "flanders", title: "런던·파리, 두 도시 여덟 개 미술관", checked: true, board: ["# 런던", "내셔널 갤러리", "테이트 브리튼", "코톨드 갤러리", "테이트 모던", "월리스 컬렉션", "# 파리", "루브르 박물관", "오르세미술관", "오랑주리미술관"] },
  "end-4": { wall: "contemporary", cover: "end" },
};

/** 배경 음악. 적힌 화면에서 곡이 바뀌고 다음에 적힌 화면까지 이어진다. 곡은 scripts/talk-music.mjs에서 만든다 */
export type Tune = keyof typeof lengths;
export const music: Record<string, Tune | undefined> = {
  "open-1": "open",
  "giotto-1": "giotto",
  "piero-1": "florence",
  "mona-1": "mona",
  "raphael-1": "florence",
  "north-1": "flanders",
  "holbein-1": "skull",
  "titian-1": "venice",
  "baroque-1": "baroque",
  "rembrandt-1": "rembrandt",
  "swing-1": "rococo",
  "horatii-1": "horatii",
  "liberty-1": "liberty",
  "angelus-1": "angelus",
  "photo-1": "paris",
  "impression-1": "water",
  "sun-1": "sun",
  "modern-1": "modern",
  "weeping-1": "weeping",
  "kandinsky-1": "kandinsky",
  "duchamp-1": "duchamp",
  "rothko-1": "rothko",
  "warhol-1": "warhol",
  "hockney-1": "hockney",
  "end-1": "end",
};

/**
 * 말하는 중간에 들어왔다 나가는 자료 그림. say의 말이 나올 때 들어오고, until의 말이 나올 때 나간다.
 * 둘 다 대본의 자막 한 장 안에 있는 말이어야 하고, 없으면 빌드에서 알린다.
 */
export type Extra = {
  say: string;
  until?: string;
  src: string;
  width: number;
  height: number;
  title?: string;
  /** 출처를 밝혀야 하는 사진 */
  credit?: string;
  /** 가운데 놓을 곳과 가장 큰 폭, 높이. 화면 전체를 100으로 본다 */
  at: [x: number, y: number, w: number, h: number];
  from: "left" | "right" | "top" | "bottom";
  /** cut은 배경을 딴 물건, full은 화면을 가득 채우는 사진, round는 동그란 것, lens는 그림 한 곳을 비춘 돋보기, notes는 떠오르는 음표 */
  /** guide는 투어 페이지의 가이드 소개, voyage는 두 도시를 오가는 기차(Voyage.tsx) */
  look?: "cut" | "full" | "round" | "lens" | "guide" | "voyage" | "notes";
  /** 그림 대신 투어 페이지의 도시 지도를 화면 절반에 놓는다 */
  map?: "london" | "paris";
  /** 지도에서 도드라질 곳. 앞의 말이 나올 때 하나씩 커진다 */
  stops?: [say: string, name: string][];
  /** 돋보기 안에서 동그라미 칠 곳. 왼쪽, 위, 폭, 높이의 퍼센트 */
  ring?: [x: number, y: number, w: number, h: number];
  /** 뒤의 그림을 어둡게 한다 */
  shade?: true;
};
/** 오른쪽 설명 자리. 들어오면 설명 글은 잠시 비켜난다 */
const side: Extra["at"] = [84.5, 50, 27, 62];
const upper: Extra["at"] = [84.5, 27, 25, 36];
const lower: Extra["at"] = [84.5, 74, 25, 36];
const pic = (file: string, width: number, height: number) => ({ src: `/talk/extra/${file}`, width, height });
const piece = (id: ArtId) => ({ src: arts[id].src, width: arts[id].width, height: arts[id].height });
const room = (file: string) => ({ src: `/photos/londonparis-tour/${file}.jpg`, width: 966, height: 645 });
const whole: Extra["at"] = [50, 50, 100, 100];
const threeOf = (i: number): Extra["at"] => [18.5 + i * 31.5, 48, 28, 62];

/** 큰 돋보기 자리. 오른쪽 아래로 뻗는 손잡이만큼 작다 */
const glass: Extra["at"] = [84.5, 46, 21, 50];
const lens = (file: string, title: string) => ({ ...pic(file, 600, 600), title, look: "lens" as const });
const notes = { src: "/museum/tate-modern/kandinsky-cossacks.jpg", width: 1, height: 1, at: whole, from: "bottom" as const, look: "notes" as const };

/**
 * 말하는 순간에 나타날 표시와 설명 글. 화면의 marks, points(또는 board)와 같은 순서이고, null이면 처음부터 보인다.
 * extras처럼 대본의 자막 한 장 안에 있는 말이어야 한다.
 */
export const beats: Record<string, { marks?: (string | null)[]; points?: (string | null)[] }> = {
  // 30분, 700년에 형광펜을 긋고, 뒤의 셋에서 한 입씩 베어 문다
  "open-1": { marks: ["30분 동안", "700년을", "통째로", "씹어먹어", "보겠습니다"] },
  // Opening.tsx의 장면 순서. "왜?" 뒤에 쉬는 만큼 "그 정도야"는 다음 말의 자리에, 계보도는 그다음 자리에 맞췄다
  "open-2": { marks: ["런던이랑", "파리, 유명한", "미술관만", "왜?", "그 답이", "화면에", "이 네모", "런던 아니면", "파리에 있습니다", "미술을 오래", "이 일정표를", "미쳤다고", "반대로", "갸웃하셨고요", "오늘은 그"] },
  "open-3": { marks: ["맨 위가", "맨 아래가", "금빛 하늘", "하늘에서 출발", "출발해서", "푸른 수영장", "수영장에", "도착하는", "여행이에요"] },
  "open-4": { points: ["첫째,", "둘째,", "셋째,"] },
  "giotto-2": { marks: ["하늘이 파랗지", "얼굴이 스티커"], points: ["거룩한 세계", "부엌에서"] },
  // 그림에 그려진 금빛 선 그대로 손에서 손으로, 발에서 발로, 옆구리에서 옆구리로
  "giotto-4": { marks: ["손과 발", "손과 발", "발, 옆구리", "발, 옆구리", "옆구리에 닿아"], points: ["손과 발", "무게와 감정을"] },
  "raphael-2": { marks: ["어머니는 아기를", "아기는 어머니를", "요한은 아기를"] },
  "arnolfini-1": { marks: ["놋쇠 샹들리에", "강아지 털", "창가의 오렌지", "벗어 놓은 나막신"], points: [null, "놋쇠 샹들리에", "강아지 털"] },
  "holbein-1": { marks: ["천구의", "지구의", "해시계", "악기.", "악기 줄이"], points: ["천구의", "지구의", "해시계", "악기."] },
  "emmaus-2": { marks: ["팔꿈치가", "한 손은 화면", "한 손은 어둠", "서 있는 식당 주인"], points: ["팔꿈치가", "우리를 식탁"] },
  "swing-2": { marks: ["신발 찾으셨나요", "애인이 숨어서", "나이 든 남자는"], points: ["신발 찾으셨나요", "애인이 숨어서", "나이 든 남자는"] },
  "horatii-1": { marks: ["아들들,", "아버지,", "여인들."], points: ["아치 셋", "아들들,"] },
  "horatii-2": { marks: ["팔과 다리", "팔과 다리", "팔과 다리", "여인들은 곡선"], points: ["남자들은 직선", "여인들은 곡선", "선과 이성으로"] },
  "liberty-2": { marks: ["프랑스 깃발의", "사람의 옷에도"], points: ["사람의 옷에도", "선보다 색"] },
  "manet-2": { marks: ["저 멀리 오른쪽", "그 앞에 신사도", "초록 신발"], points: ["저 멀리 오른쪽", "바로 우리가", "초록 신발"] },
  "ear-1": { marks: ["붕대를 감고", "오른쪽 벽을"], points: [null, "오른쪽 벽을"] },
  "cezanne-1": { marks: ["왼쪽 접시는", "왼쪽 접시는", "왼쪽 접시는", "가운데 그릇은", "가운데 그릇은", "가운데 그릇은"], points: ["왼쪽 접시는", "원근법을"] },
  "weeping-1": { marks: ["눈은 두 개", "눈은 두 개", "얼굴은 옆모습"], points: ["얼굴은 옆모습", "얼굴에 한"] },
  "kandinsky-1": { marks: ["무지개가 있고", "기병 셋이", "기병 셋이", "기병 셋이"], points: ["무지개가 있고", "기병 셋이", "음악에는"] },
  "warhol-1": { marks: ["왼쪽은 화려한", "오른쪽은 점점"], points: ["왼쪽은 화려한", "오른쪽은 점점"] },
  "end-2": { points: ["금박에서", "무게를 얻고", "그건 이제"] },
};

export const extras: Record<string, Extra[]> = {
  "giotto-4": [{ say: "새들에게 설교하는", ...lens("giotto-birds.jpg", "새들에게 설교하는 성 프란체스코"), at: glass, from: "bottom" }],
  "arnolfini-1": [
    { say: "창가의 오렌지", ...lens("arnolfini-orange.jpg", "창가의 오렌지"), at: upper, from: "top" },
    { say: "벗어 놓은 나막신", ...lens("arnolfini-clogs.jpg", "벗어 놓은 나막신"), at: lower, from: "right" },
  ],
  "holbein-1": [{ say: "악기 줄이", ...lens("holbein-string.jpg", "끊어져 말려 올라간 줄"), ring: [4, 31, 36, 18], at: glass, from: "right" }],
  "holbein-3": [{ say: "왼쪽 맨 위 커튼", ...pic("holbein-cross.jpg", 450, 1110), title: "커튼 뒤에 숨은 십자가", at: side, from: "left" }],
  "emmaus-2": [{ say: "서 있는 식당 주인", ...lens("emmaus-host.jpg", "아무것도 모르는 식당 주인"), at: glass, from: "right" }],
  "cezanne-1": [
    { say: "정말 그렇게", ...room("paris-modern-art-museum-matisse"), title: "마티스의 춤", at: upper, from: "top" },
    { say: "피카소가 모두", src: "/museum/tate-modern/picasso-the-three-dancers.jpg", width: 714, height: 1088, title: "피카소의 세 무용수", at: lower, from: "right" },
  ],
  "kandinsky-1": [{ say: "음악에는", until: "정답을 찾으려고", ...notes }, { say: "노래를 들을 때", ...notes }],
  "piero-2": [{ say: "자와 실과 계산으로", ...pic("durer-lute.jpg", 1230, 850), title: "실을 당겨 원근법을 재는 화가, 뒤러 1525년", at: side, from: "top" }],
  "mona-1": [{ say: "앞에는 늘 사람이", until: "딱 두 군데만", ...room("louvre-mona-lisa"), title: "루브르의 모나리자 앞", at: whole, from: "bottom", look: "full" }],
  "mona-2": [{ say: "사람 몸을 직접", ...pic("leonardo-skull.jpg", 737, 900), title: "다빈치가 해부하고 그린 머리뼈", at: side, from: "right" }],
  "raphael-1": [{ say: "다빈치가 즐겨 쓴", until: "라파엘로는 다빈치와", ...pic("leonardo-saint-anne.jpg", 907, 1200), title: "다빈치의 성 안나와 성모자, 루브르", at: side, from: "right" }],
  "north-1": [
    { say: "남쪽이 자를", ...pic("ruler.svg", 800, 150), at: [21, 22, 37, 40], from: "top", look: "cut" },
    { say: "북쪽은 돋보기를", ...pic("lens.svg", 420, 560), at: [82, 34, 30, 52], from: "top", look: "cut" },
  ],
  "arnolfini-2": [{ say: "마네의 그림에서", until: "거울 크기가", ...piece("manet"), title: "마네의 폴리베르제르의 술집", at: side, from: "right" }],
  "titian-1": [{ say: "청금석이라는", until: "피렌체 화가들은", ...pic("lapis.jpg", 900, 772), title: "아프가니스탄의 청금석", credit: "사진 Hannes Grobe, CC BY-SA 2.5", at: side, from: "top" }],
  "emmaus-3": [{ say: "카라바조 본인도", ...pic("caravaggio.jpg", 644, 900), title: "카라바조의 얼굴, 오타비오 레오니", at: side, from: "right" }],
  "rembrandt-1": [{ say: "평생 자기 얼굴을", until: "그 마지막 무렵", src: "/museum/national-gallery/rembrandt-self-portrait-at-the-age-of-34.jpg", width: 960, height: 1145, title: "34세의 자화상, 내셔널 갤러리", at: side, from: "right" }],
  "swing-1": [{ say: "태양왕 루이", until: "분홍 치마", ...pic("louis-xiv.jpg", 844, 1200), title: "태양왕 루이 14세, 루브르", at: side, from: "top" }],
  "swing-3": [{ say: "프랑스 대혁명이", ...pic("guillotine.jpg", 1200, 778), title: "루이 16세의 처형, 1793년", at: side, from: "right" }],
  "liberty-1": [{ say: "라파엘로의 편안한", until: "신사 모자를", ...piece("raphael"), title: "라파엘로의 아름다운 정원사", at: side, from: "right" }],
  "angelus-1": [{ say: "한때 우리나라 이발소", until: "생각보다 아주", ...pic("barbershop.jpg", 1152, 864), title: "그 시절 이발소 풍경", at: [50, 48, 70, 80], from: "bottom", shade: true }],
  "photo-1": [{ say: "사진이 세상에", until: "이상하지 않나요", ...pic("camera.webp", 934, 758), title: "1839년의 사진기", at: side, from: "top", look: "cut" }],
  "manet-1": [{ say: "얀 반 에이크의 거울이", until: "앞에 놓인", ...pic("mirror.jpg", 380, 380), title: "아르놀피니 부부의 거울", at: side, from: "top", look: "round" }],
  "wave-1": [{ say: "물감이 튜브에", until: "거기에 기차까지", ...pic("tubes.webp", 657, 912), title: "1857년의 물감 튜브", at: side, from: "top", look: "cut" }],
  "lazare-1": [
    { say: "한 번이 아니라", ...pic("lazare-london.jpg", 1200, 862), title: "런던 내셔널 갤러리", at: threeOf(0), from: "left", shade: true },
    { say: "여러 번 그렸습니다", ...pic("lazare-chicago.jpg", 1200, 900), title: "시카고 미술관", at: threeOf(1), from: "bottom", shade: true },
    { say: "시간마다 빛이", ...pic("lazare-harvard.jpg", 1200, 970), title: "하버드 미술관", at: threeOf(2), from: "right", shade: true },
  ],
  "lazare-2": [{ say: "첫 전시 때", until: "미술관에서는", ...pic("impression-sunrise.jpg", 1200, 931), title: "모네의 인상, 해돋이", at: side, from: "right" }],
  "lily-1": [
    { say: "눈이 흐려진", until: "오랑주리미술관의", ...pic("water-lily-late.jpg", 1200, 928), title: "눈이 흐려진 뒤의 같은 다리", at: lower, from: "right" },
    { say: "그림 그리려고", until: "오랑주리미술관의", ...pic("water-lily-new-york.jpg", 960, 1200), title: "같은 다리, 뉴욕", at: upper, from: "top" },
    { say: "오랑주리미술관의", ...room("orangerie-monet-water-lilies-visitors"), title: "오랑주리미술관 수련의 방", at: whole, from: "bottom", look: "full" },
  ],
  "sun-1": [
    { say: "노란 벽 앞에", until: "물감을 어찌나", ...pic("sunflowers-munich.jpg", 959, 1200), title: "뮌헨의 해바라기", at: upper, from: "top" },
    { say: "노랑만으로", until: "물감을 어찌나", ...pic("sunflowers-amsterdam.jpg", 915, 1200), title: "암스테르담의 해바라기", at: lower, from: "right" },
  ],
  "sun-2": [{ say: "친구 고갱이", until: "살아서는", ...pic("gauguin-van-gogh.jpg", 1200, 955), title: "고갱이 그린 해바라기를 그리는 반 고흐", at: side, from: "right" }],
  "ear-1": [{ say: "일본 판화가 걸려", ...pic("geishas.jpg", 713, 1200), title: "반 고흐가 갖고 있던 바로 그 판화", at: side, from: "right" }],
  "modern-1": [
    { say: "비행기가 뜨고", ...pic("first-flight.jpg", 1200, 778), title: "1903년, 라이트 형제의 첫 비행", at: [30, 46, 46, 60], from: "left", shade: true },
    { say: "아인슈타인이", ...pic("einstein.jpg", 688, 900), title: "특허청 직원 아인슈타인", at: [76, 46, 30, 66], from: "right", shade: true },
  ],
  "derain-1": [{ say: "서로의 얼굴을", src: "/museum/tate-modern/matisse-andre-derain.jpg", width: 960, height: 1307, title: "마티스가 그린 드랭, 테이트 모던", at: side, from: "right" }],
  "weeping-1": [
    { say: "세잔이 사과로", until: "이보다 30년", ...piece("apples"), title: "세잔의 사과와 오렌지", at: side, from: "right" },
    { say: "아프리카 가면", ...pic("mask.webp", 266, 736), title: "아프리카 팡족의 가면", credit: "사진 Bartimaeus01, CC BY-SA 4.0", at: side, from: "top", look: "cut" },
  ],
  "weeping-2": [{ say: "1937년", until: "가운데 하얀", ...pic("guernica.jpg", 1200, 878), title: "폭격당한 게르니카, 1937년", credit: "Bundesarchiv, Bild 183-H25224, CC BY-SA 3.0 de", at: [50, 48, 70, 76], from: "bottom", shade: true }],
  "duchamp-2": [{ say: "첫 번째 변기는", ...pic("fountain-1917.jpg", 919, 1200), title: "사라진 첫 번째 샘, 1917년", at: side, from: "right" }],
  "rothko-1": [
    { say: "고급 식당에", until: "그 그림 가운데", ...pic("four-seasons.jpg", 1280, 853), title: "로스코의 벽화가 걸릴 뻔한 식당, 뉴욕 포시즌스", credit: "사진 Mwatt510, CC BY-SA 4.0", at: whole, from: "bottom", look: "full" },
  ],
  "warhol-1": [
    { say: "마릴린 먼로가", until: "왼쪽은 화려한", ...pic("marilyn.jpg", 956, 1200), title: "영화 나이아가라의 마릴린 먼로", at: side, from: "right" },
    { say: "조토의 성인이", until: "왜 같은 얼굴을", ...piece("giotto"), title: "조토의 성 프란체스코", at: side, from: "top" },
  ],
  "hockney-2": [
    { say: "1839년에 나온", until: "하늘과 물은", ...piece("photo"), title: "처음 사람이 찍힌 사진", at: side, from: "right" },
    { say: "강아지 털을", ...pic("dog.jpg", 1000, 760), title: "아르놀피니 부부의 강아지", at: side, from: "right" },
  ],
  "hockney-3": [
    { say: "피에로의 세례", ...piece("piero"), title: "피에로 델라 프란체스카", at: [32, 48, 30, 72], from: "left", shade: true },
    { say: "얀 반 에이크 같은", ...piece("arnolfini"), title: "얀 반 에이크", at: [68, 48, 30, 72], from: "right", shade: true },
  ],
  "end-1": [
    { say: "일본의 파도가", ...piece("wave"), title: "일본의 파도", at: threeOf(0), from: "left", shade: true },
    { say: "모네의 다리도", ...piece("lily"), title: "모네의 다리", at: threeOf(1), from: "bottom", shade: true },
    { say: "반 고흐의 방도", ...piece("ear"), title: "반 고흐의 방", at: threeOf(2), from: "right", shade: true },
  ],
  "end-3": [
    { say: "런던의 내셔널", until: "처음에 드린", map: "london", src: "/photos/londonparis-tour/map-london.jpg", width: 1, height: 1, title: "런던", at: [25.5, 50, 46, 90], from: "left", shade: true, stops: [["내셔널 갤러리", "내셔널 갤러리"], ["테이트 브리튼", "테이트 브리튼"], ["테이트 모던", "테이트 모던"], ["코톨드", "코톨드 갤러리"], ["월리스 컬렉션", "월리스 컬렉션"]] },
    { say: "파리의 루브르", until: "처음에 드린", map: "paris", src: "/photos/londonparis-tour/map-paris.jpg", width: 1, height: 1, title: "파리", at: [74.5, 50, 46, 90], from: "right", shade: true, stops: [["루브르", "루브르 박물관"], ["오르세", "오르세미술관"], ["오랑주리", "오랑주리미술관"]] },
    // 첫 말에서 실이 끊어지고, 다음 말부터 Voyage.tsx의 그림이 차례로 놓인다
    { say: "한 도시만 가면", look: "voyage", src: "/talk/giotto-stigmata.jpg", width: 1, height: 1, at: whole, from: "bottom", stops: ["중간에 끊깁니다", "조토와 모나리자는", "모나리자는 파리에", "얀 반 에이크와", "해바라기는 런던에", "만종은 다시", "우는 여인과", "호크니는 런던에"].map((word) => [word, word]) },
  ],
  "end-4": [
    { say: "모나리자의 입꼬리도", until: "언젠가 그 앞에", ...pic("mona-smile.jpg", 930, 700), title: "모나리자의 입꼬리", at: threeOf(0), from: "left", shade: true },
    { say: "홀바인의 해골도", until: "언젠가 그 앞에", ...pic("holbein-skull.jpg", 666, 900), title: "홀바인의 해골", at: threeOf(1), from: "top", shade: true },
    { say: "렘브란트의 물감도", until: "언젠가 그 앞에", ...pic("rembrandt-paint.jpg", 720, 600), title: "렘브란트의 물감", at: threeOf(2), from: "right", shade: true },
    { say: "저와 함께라면", look: "guide", src: "/photos/londonparis-tour/guide-london-tottenham-stadium.jpg", width: 1, height: 1, at: whole, from: "bottom" },
  ],
};
/** 마지막 가이드 소개에 함께 날아오는 사진 */
export const guidePhotos = [
  { src: "/photos/londonparis-tour/guide-london-tottenham-stadium.jpg", title: "토트넘 경기장에서" },
  { src: "/photos/londonparis-tour/guide-london-abbey-road.jpg", title: "애비로드 바로 앞 거주" },
  { src: "/photos/guide/guide-kbs-walk-the-world.jpg", title: "KBS 걸어서 세계속으로" },
  { src: "/photos/guide/guide-ebs-jungfrau.jpg", title: "EBS 세계테마기행" },
];
/** 이 말이 나오면 화면에 눈물이 흐른다 */
export const tears: Record<string, string> = { "rothko-1": "우는 분들이" };
