/**
 * 첫 화면의 일자별 장소에 작게 넣는 사진. 일차와 장소 이름으로 찾는다.
 * 파일은 받은 원본을 4:3(720×540)으로 자른 것이다. 파일 이름은 원본(public/photos/europe)과 같다. 장소마다 세 장까지 한 줄에 놓인다.
 */
import type { StaticImageData } from "next/image";
import bocca from "@/public/photos/tour/rome-mouth-of-truth.jpg";
import colosseumFront from "@/public/photos/tour/rome-colosseum-front.jpg";
import colosseum from "@/public/photos/tour/rome-colosseum-side.jpg";
import delacroix from "@/public/photos/tour/louvre-delacroix-liberty.jpg";
import duomoDome from "@/public/photos/tour/florence-duomo-dome.jpg";
import duomo from "@/public/photos/tour/florence-duomo-facade.jpg";
import eiffel from "@/public/photos/tour/paris-eiffel-tower.jpg";
import firstCart from "@/public/photos/tour/first-mountain-cart.jpg";
import first from "@/public/photos/tour/first-cliff-walk.jpg";
import forumView from "@/public/photos/tour/rome-forum-viewpoint.jpg";
import forum from "@/public/photos/tour/rome-forum-columns.jpg";
import gilli from "@/public/photos/tour/florence-gilli-tiramisu.jpg";
import giotto from "@/public/photos/tour/florence-giotto-bell-tower.jpg";
import grandcanal from "@/public/photos/tour/venice-grand-canal.jpg";
import grindelwald from "@/public/photos/tour/grindelwald-village.jpg";
import jungfrauFlag from "@/public/photos/tour/jungfraujoch-swiss-flag.jpg";
import jungfrauHike from "@/public/photos/tour/jungfrau-hiking-map.jpg";
import jungfrau from "@/public/photos/tour/jungfrau-summit.jpg";
import lauterbrunnen from "@/public/photos/tour/lauterbrunnen-staubbach-falls.jpg";
import lavauxVillage from "@/public/photos/tour/lavaux-village.jpg";
import lavaux from "@/public/photos/tour/lavaux-vineyard-path.jpg";
import louvre from "@/public/photos/tour/louvre-pyramid.jpg";
import michelangelo from "@/public/photos/tour/florence-piazzale-michelangelo.jpg";
import monalisa from "@/public/photos/tour/louvre-mona-lisa.jpg";
import murrenHotel from "@/public/photos/tour/murren-hotel-alpenruh.jpg";
import murrenTerrace from "@/public/photos/tour/murren-terrace.jpg";
import murrenView from "@/public/photos/tour/murren-tree-stump.jpg";
import orsay from "@/public/photos/tour/orsay-clock.jpg";
import repubblica from "@/public/photos/tour/florence-piazza-repubblica.jpg";
import rialto from "@/public/photos/tour/venice-rialto-gondola.jpg";
import sanmarco from "@/public/photos/tour/venice-san-marco-square.jpg";
import trevi from "@/public/photos/tour/rome-trevi-fountain.jpg";
import vangoghSelf from "@/public/photos/tour/orsay-van-gogh-self-portrait.jpg";
import vangoghStarry from "@/public/photos/tour/orsay-van-gogh-starry-night-over-the-rhone.jpg";
import vaticanAthens from "@/public/photos/tour/vatican-school-of-athens.jpg";
import vaticanPigna from "@/public/photos/tour/vatican-pigna-courtyard.jpg";
import vaticanPinacoteca from "@/public/photos/tour/vatican-pinacoteca-raphael.jpg";
import vecchio from "@/public/photos/tour/florence-ponte-vecchio.jpg";

export type Photo = {
  image: StaticImageData;
  alt: string;
  /** 사진 아래에 적는 말. 장소 이름만으로 알 수 없는 사진에만 단다. */
  label?: string;
};

export const photos: Record<number, Record<string, Photo[]>> = {
  1: { 에펠탑: [{ image: eiffel, alt: "해 질 무렵 파리 에펠탑과 앞 잔디밭에 앉아 쉬는 사람들" }] },
  2: {
    "루브르 박물관": [
      { image: louvre, alt: "파리 루브르 박물관 광장의 유리 피라미드와 입장을 기다리는 관람객", label: "유리 피라미드" },
      { image: monalisa, alt: "루브르 박물관에 걸린 레오나르도 다빈치의 모나리자", label: "다빈치 〈모나리자〉" },
      { image: delacroix, alt: "루브르 박물관에 있는 들라크루아의 민중을 이끄는 자유의 여신, 깃발을 든 여인이 사람들을 이끄는 그림", label: "들라크루아 〈민중을 이끄는 자유의 여신〉" },
    ],
    "오르세 미술관": [
      { image: orsay, alt: "파리 오르세 미술관의 커다란 시계 창 앞에 선 관람객", label: "시계 창" },
      { image: vangoghStarry, alt: "오르세 미술관에 있는 반 고흐의 론강의 별이 빛나는 밤, 별빛이 강물에 비치는 그림", label: "반 고흐 〈론강의 별이 빛나는 밤〉" },
      { image: vangoghSelf, alt: "오르세 미술관에 걸린 푸른 배경의 반 고흐 자화상", label: "반 고흐 〈자화상〉" },
    ],
  },
  3: {
    "라우터브루넨 마을": [{ image: lauterbrunnen, alt: "스위스 라우터브루넨 마을과 절벽에서 떨어지는 슈타우프바흐 폭포" }],
    뮈렌: [
      { image: murrenHotel, alt: "스위스 뮈렌 마을의 꽃으로 꾸민 목조 호텔과 뒤로 보이는 설산" },
      { image: murrenTerrace, alt: "알프스 설산이 보이는 뮈렌의 야외 테라스에 앉은 여행자" },
      { image: murrenView, alt: "뮈렌 산길의 나무 그루터기에 앉은 여행자와 알프스 설산" },
    ],
    "라보 포도밭": [
      { image: lavaux, alt: "스위스 레만 호수를 따라 비탈에 펼쳐진 라보 포도밭과 산책길" },
      { image: lavauxVillage, alt: "포도밭 너머로 레만 호수가 보이는 라보의 마을" },
    ],
  },
  4: {
    "차가운순대와 함께하는 융프라우 투어": [
      { image: jungfrau, alt: "스위스 융프라우요흐에서 본 눈 덮인 융프라우 봉우리와 설원의 여행자들" },
      { image: jungfrauFlag, alt: "융프라우요흐 설원에서 스위스 국기를 펼쳐 든 여행자들" },
      { image: jungfrauHike, alt: "융프라우 하이킹 길의 이정표 앞에서 설산을 마주하고 지도를 보는 여행자들" },
    ],
  },
  5: {
    피르스트: [
      { image: first, alt: "그린델발트 피르스트의 절벽을 따라 놓인 전망 산책로와 설산", label: "피르스트 전망대" },
      { image: firstCart, alt: "헬멧을 쓰고 마운틴 카트로 그린델발트 피르스트 산길을 내려가는 여행자", label: "마운틴 카트" },
      { image: grindelwald, alt: "아이거 북벽 아래 초원에 집들이 흩어진 스위스 그린델발트 마을", label: "그린델발트" },
    ],
  },
  6: {
    "산 마르코 광장": [
      { image: sanmarco, alt: "종탑과 산 마르코 대성당이 보이는 베네치아 산 마르코 광장", label: "산 마르코 광장" },
      { image: grandcanal, alt: "배가 오가는 베네치아 대운하와 둥근 지붕의 산타 마리아 델라 살루테 성당", label: "대운하" },
      { image: rialto, alt: "베네치아 리알토 다리 앞을 지나는 곤돌라", label: "리알토 다리와 곤돌라" },
    ],
  },
  7: {
    "피렌체 두오모": [
      { image: duomo, alt: "흰색과 초록색 대리석으로 꾸민 피렌체 두오모 정면과 종탑", label: "두오모 정면" },
      { image: duomoDome, alt: "붉은 지붕들 사이로 솟은 피렌체 두오모의 돔", label: "두오모 돔" },
      { image: giotto, alt: "피렌체 두오모 옆에 높이 솟은 조토의 종탑", label: "조토의 종탑" },
    ],
    "미켈란젤로 광장": [{ image: michelangelo, alt: "미켈란젤로 광장에서 내려다본 피렌체 시내와 두오모" }],
    "자유 시간": [
      { image: vecchio, alt: "피렌체 아르노강 위에 집들이 늘어선 베키오 다리", label: "베키오 다리" },
      { image: gilli, alt: "피렌체 카페 질리의 티라미수 한 조각", label: "카페 질리의 티라미수" },
      { image: repubblica, alt: "회전목마가 있는 피렌체 레푸블리카 광장", label: "레푸블리카 광장" },
    ],
  },
  8: {
    "바티칸 박물관과 시스티나 예배당": [
      { image: vaticanAthens, alt: "바티칸 박물관에 있는 라파엘로의 벽화 아테네 학당과 그 앞에 들어 보인 입장권", label: "라파엘로 〈아테네 학당〉" },
      { image: vaticanPinacoteca, alt: "라파엘로의 그림 세 점이 걸린 바티칸 회화관과 관람객", label: "회화관의 라파엘로 전시실" },
      { image: vaticanPigna, alt: "금빛 구 모양 조각이 놓인 바티칸 박물관의 피냐 정원", label: "피냐 정원" },
    ],
  },
  9: {
    콜로세움: [
      { image: colosseumFront, alt: "로마 콜로세움 정면과 광장을 가득 메운 여행자들" },
      { image: colosseum, alt: "푸른 하늘 아래 옆에서 본 로마 콜로세움의 아치 외벽" },
    ],
    "포로 로마노": [
      { image: forum, alt: "신전 기둥과 개선문이 남아 있는 로마 포로 로마노 유적" },
      { image: forumView, alt: "전망대에서 로마 포로 로마노 유적을 내려다보는 여행자들" },
    ],
    "트레비 분수": [
      { image: trevi, alt: "바로크 조각상이 늘어선 로마 트레비 분수", label: "트레비 분수" },
      { image: bocca, alt: "로마 진실의 입 대리석 조각 앞에 선 여행자들", label: "진실의 입" },
    ],
  },
};
