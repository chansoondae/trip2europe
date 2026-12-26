import type { ArtId } from "@/data/talk";

/** 글 사이에 넣는 작은 자료 그림 */
type Aside = { src: string; width: number; height: number; title: string; credit?: string };
const extra = (file: string, width: number, height: number, title: string, credit?: string): Aside => ({ src: `/talk/extra/${file}`, width, height, title, credit });

/** content/art-history-story.md의 장 순서대로 벽 색을 가져올 시대 */
export const chapterEras = ["gothic", "gothic", "florence", "flanders", "venice", "baroque", "rococo", "neoclassic-romantic", "realism", "impressionism", "post-impressionism", "modern", "surrealism", "contemporary", "gothic"];

/** 글의 [번호]마다 함께 거는 그림과, 유튜브 강연에서 그 이야기가 시작되는 때(초) */
export const storyPictures: Record<string, { at: number; art?: ArtId; aside?: Aside }> = {
  why: { at: 8 },
  questions: { at: 52 },
  gold: { at: 76, art: "cimabue" },
  giotto: { at: 128, art: "giotto", aside: extra("giotto-birds.jpg", 600, 600, "새들에게 설교하는 성 프란체스코") },
  perspective: { at: 220, art: "piero", aside: extra("durer-lute.jpg", 1230, 850, "실을 당겨 원근법을 재는 화가, 뒤러 1525년") },
  "mona-lisa": { at: 281, art: "mona", aside: extra("mona-smile.jpg", 930, 700, "선이 없는 모나리자의 입꼬리") },
  raphael: { at: 366, art: "raphael", aside: extra("leonardo-saint-anne.jpg", 907, 1200, "라파엘로가 배운 구도, 다빈치의 성 안나와 성모자") },
  arnolfini: { at: 413, art: "arnolfini", aside: extra("mirror.jpg", 380, 380, "뒷벽의 거울에 비친 두 사람") },
  ambassadors: { at: 490, art: "holbein", aside: extra("holbein-skull.jpg", 666, 900, "옆에서 보면 나타나는 해골") },
  titian: { at: 562, art: "titian", aside: extra("lapis.jpg", 900, 772, "아프가니스탄의 청금석", "사진 Hannes Grobe, CC BY-SA 2.5") },
  caravaggio: { at: 637, art: "emmaus", aside: extra("caravaggio.jpg", 644, 900, "카라바조의 얼굴, 오타비오 레오니") },
  rembrandt: { at: 739, art: "rembrandt", aside: extra("rembrandt-paint.jpg", 720, 600, "그대로 주름이 된 물감") },
  swing: { at: 786, art: "swing", aside: extra("louis-xiv.jpg", 844, 1200, "태양왕 루이 14세, 루브르 박물관") },
  horatii: { at: 851, art: "horatii" },
  liberty: { at: 899, art: "liberty" },
  angelus: { at: 961, art: "angelus" },
  photography: { at: 985, art: "photo", aside: extra("camera.webp", 934, 758, "1839년의 사진기") },
  manet: { at: 1030, art: "manet" },
  japan: { at: 1078, art: "wave", aside: extra("tubes.webp", 657, 912, "1857년의 물감 튜브") },
  impressionism: { at: 1121, art: "lazare", aside: extra("impression-sunrise.jpg", 1200, 931, "인상주의라는 이름을 준 모네의 인상, 해돋이") },
  "water-lilies": { at: 1178, art: "lily", aside: { src: "/photos/londonparis-tour/orangerie-monet-water-lilies-visitors.jpg", width: 966, height: 645, title: "오랑주리미술관 수련의 방" } },
  sunflowers: { at: 1208, art: "sunflowers", aside: extra("gauguin-van-gogh.jpg", 1200, 955, "고갱이 그린, 해바라기를 그리는 반 고흐") },
  "bandaged-ear": { at: 1260, art: "ear", aside: extra("geishas.jpg", 713, 1200, "반 고흐가 갖고 있던 바로 그 일본 판화") },
  cezanne: { at: 1279, art: "apples" },
  fauvism: { at: 1315, art: "derain", aside: { src: "/museum/tate-modern/matisse-andre-derain.jpg", width: 960, height: 1307, title: "마티스가 그린 드랭, 테이트 모던" } },
  "weeping-woman": { at: 1372, art: "weeping", aside: extra("mask.webp", 266, 736, "아프리카 팡족의 가면", "사진 Bartimaeus01, CC BY-SA 4.0") },
  abstract: { at: 1421, art: "kandinsky" },
  fountain: { at: 1451, art: "duchamp", aside: extra("fountain-1917.jpg", 919, 1200, "사라진 첫 번째 샘, 1917년") },
  rothko: { at: 1506, art: "rothko" },
  warhol: { at: 1543, art: "warhol" },
  hockney: { at: 1578, art: "hockney" },
  dialogue: { at: 1660 },
  where: { at: 1710 },
};
