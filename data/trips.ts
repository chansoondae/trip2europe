/** 첫 화면에 달 순서로 보여 주는 여행. 날짜와 요금은 각 여행의 자료에서 가져온다. */
import type { StaticImageData } from "next/image";
import { benelux } from "@/data/benelux";
import { londonparis, lowest } from "@/data/londonparis";
import { departures as europeDepartures, price as europePrice } from "@/data/plan-b";
import { departures as spainDepartures, price as spainPrice, spain } from "@/data/spain";
import { swiss } from "@/data/swiss";
import { swissart } from "@/data/swissart";
import { won } from "@/lib/tour";
import basel from "@/public/art/basel.jpg";
import meninas from "@/public/art/las-meninas.jpg";
import paris from "@/public/art/paris.jpg";
import pearl from "@/public/art/pearl.jpg";
import sunflowers from "@/public/photos/londonparis-tour/national-gallery-van-gogh-sunflowers.jpg";
import matterhorn from "@/public/photos/swiss/matterhorn-stars.jpg";

type Trip = {
  href: string;
  month: number;
  title: string;
  nights: string;
  text: string;
  /** 떠나는 날 */
  dates: string[];
  price: string;
  status: "모집 중" | "마감" | "준비 중";
  image: StaticImageData;
  alt: string;
  /** 가로로 자를 때 남길 자리 */
  focus?: string;
  caption: string;
  /** 떠나기 전에 볼거리. 일정 보기 옆에 단다 */
  extras?: { href: string; label: string }[];
};

/** "2027년 1월 2일(토)" → "1월 2일(토)" */
const short = (date: string) => date.replace(/^\d+년 /, "");

export const trips: Trip[] = [
  {
    href: "/benelux",
    month: 1,
    title: "네덜란드·벨기에·프랑스 아트 투어",
    nights: benelux.nights,
    text: "반 고흐와 페르메이르, 겐트 제단화를 만나고 암스테르담에서 임윤찬의 연주를 듣습니다.",
    dates: [short(benelux.start)],
    price: `${won(benelux.price.adult)} (항공권 별도)`,
    status: "마감",
    image: pearl,
    alt: "파란 머릿수건을 두르고 진주 귀걸이를 한 소녀가 돌아보는 그림",
    focus: "50% 28%",
    caption: "페르메이르, 진주 귀걸이를 한 소녀",
  },
  {
    href: "/londonparis",
    month: 2,
    title: londonparis.title,
    nights: londonparis.nights,
    text: "내셔널 갤러리와 테이트, 루브르와 오르세, 오랑주리까지 유로스타로 두 도시의 미술관을 잇습니다.",
    dates: [short(londonparis.start)],
    price: `${won(lowest)}부터 (항공권 별도)`,
    status: "준비 중",
    image: sunflowers,
    alt: "내셔널 갤러리에 걸린 반 고흐의 해바라기, 노란 바탕에 노란 꽃병",
    focus: "50% 42%",
    caption: "반 고흐, 해바라기",
    extras: [
      { href: "/arthistory/talk", label: "▶ 30분 미술사 강연" },
      { href: "/arthistory", label: "미술사 한눈에 보기" },
    ],
  },
  {
    href: "/spain",
    month: 4,
    title: "스페인 아트 투어",
    nights: spain.nights,
    text: "가우디의 바르셀로나, 알함브라 궁전, 마드리드 3대 미술관을 지나 빌바오 구겐하임까지 갑니다.",
    dates: spainDepartures.map(({ start }) => start.replace(/(\d+)\/(\d+)/, "$1월 $2일")),
    price: `${won(spainPrice.adult)} (항공 포함)`,
    status: "모집 중",
    image: meninas,
    alt: "화실에서 흰 드레스의 어린 공주와 시녀들이 서 있는 벨라스케스의 그림",
    focus: "50% 82%",
    caption: "벨라스케스, 시녀들",
  },
  {
    href: "/europe",
    month: 5,
    title: "극가성비 유럽여행, 프랑스·스위스·이탈리아",
    nights: "8박 10일",
    text: "파리에서 로마까지 처음 가는 유럽의 기본 코스입니다. 루브르와 오르세, 융프라우, 베네치아, 바티칸을 모두 봅니다.",
    dates: europeDepartures.map(({ start }) => start),
    price: `${won(europePrice.adult)} (항공 포함)`,
    status: "모집 중",
    image: paris,
    alt: "우산을 쓴 사람들이 비에 젖은 파리의 넓은 교차로를 걷는 그림",
    caption: "카유보트, 파리의 거리, 비 오는 날",
  },
  {
    href: "/swissart",
    month: 6,
    title: "스위스·독일 아트 투어",
    nights: swissart.nights,
    text: "10년에 한 번 열리는 뮌스터 조각 프로젝트와 카셀 도큐멘타, 아트바젤을 한 번에 돌아봅니다.",
    dates: [short(swissart.start)],
    price: "요금 미정",
    status: "준비 중",
    image: basel,
    alt: "초록빛 라인강 건너로 분홍빛 대성당과 색색의 집들이 보이는 바젤 풍경화",
    caption: "키르히너, 바젤과 라인강 풍경",
  },
  {
    href: "/swiss",
    month: 7,
    title: "스위스 그랜드 투어",
    // 7박 9일로 바꿀 예정이다. 새 일정이 나오면 data/swiss.ts를 고치고 swiss.nights로 되돌린다.
    nights: "7박 9일",
    text: "리기산과 융프라우요흐, 고르너그라트에 오르고 시옹성과 라인 폭포를 보며 스위스를 한 바퀴 돕니다.",
    dates: [short(swiss.start)],
    price: "요금 미정",
    status: "준비 중",
    image: matterhorn,
    alt: "별이 가득한 밤하늘 아래 홀로 솟은 마테호른",
    focus: "50% 75%",
    caption: "별이 뜬 마테호른, 사진 차가운순대",
  },
];
