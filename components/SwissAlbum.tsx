import Image, { type StaticImageData } from "next/image";
import cows from "@/public/photos/swiss/alpine-cows.jpg";
import aescher from "@/public/photos/swiss/ebenalp-aescher.jpg";
import cake from "@/public/photos/swiss/food-carrot-cake.jpg";
import fondue from "@/public/photos/swiss/food-fondue.jpg";
import korean from "@/public/photos/swiss/food-korean.jpg";
import ribs from "@/public/photos/swiss/food-ribs.jpg";
import viewpoint from "@/public/photos/swiss/mannlichen-viewpoint.jpg";
import stellisee from "@/public/photos/swiss/stellisee-matterhorn.jpg";
import bachalpsee from "@/public/photos/swiss/bachalpsee.jpg";
import cliffWalk from "@/public/photos/swiss/first-cliff-walk.jpg";
import lavaux from "@/public/photos/swiss/lavaux-vineyard-path.jpg";
import cruise from "@/public/photos/swiss/lucerne-lake-cruise.jpg";
import riffelsee from "@/public/photos/swiss/riffelsee.jpg";

type Shot = { image: StaticImageData; title: string; alt: string; /** 휴대폰에서 가로로 자를 때 남길 자리 */ focus?: string };

/** 한 줄에 놓는 사진. 가로세로 비율대로 폭을 나누어 높이를 맞춘다. */
const LAND: Shot[][] = [
  [
    { image: riffelsee, title: "리펠 호수에 비친 마테호른", alt: "잔잔한 리펠 호수에 거꾸로 비친 마테호른과 호숫가의 여행자들" },
    { image: stellisee, title: "스텔리 호수에 비친 마테호른", alt: "두 바위 사이로 잔잔한 스텔리 호수에 거꾸로 비친 마테호른" },
    { image: aescher, title: "에베날프 애셔 산장", alt: "거대한 절벽 아래 붙어 있는 나무집 애셔 산장과 산길을 걷는 사람들" },
  ],
  [
    { image: cows, title: "알프스의 소", alt: "눈 덮인 알프스 봉우리 앞 풀밭에서 카메라를 바라보는 얼룩소" },
    { image: viewpoint, title: "멘리헨 전망대", alt: "왕관 모양의 멘리헨 전망대에 선 아이와 뒤로 펼쳐진 알프스 봉우리" },
    { image: cruise, title: "루체른 호수 유람선", alt: "유람선 뒤편에서 스위스 국기와 산, 호수를 배경으로 든 샴페인 잔" },
  ],
  [
    { image: bachalpsee, title: "그린델발트 바흐알프 호수", alt: "바흐알프 호숫가 긴 의자에 앉아 설산을 바라보는 네 사람" },
    { image: cliffWalk, title: "피르스트 클리프 워크", alt: "절벽 바깥으로 뻗은 피르스트 클리프 워크와 맞은편의 아이거" },
    { image: lavaux, title: "라보 포도밭", alt: "레만 호수를 따라 비탈에 펼쳐진 라보 포도밭과 산책길" },
  ],
];
const FOOD: Shot[] = [
  { image: fondue, title: "고기 퐁뒤", alt: "냄비를 가운데 두고 고기와 감자튀김을 곁들여 먹는 고기 퐁뒤" },
  { image: ribs, title: "폭립과 와인", alt: "채소와 감자튀김을 곁들인 폭립과 레드 와인" },
  { image: cake, title: "산 위의 당근 케이크", alt: "설산이 보이는 야외 카페 탁자에 놓인 당근 케이크", focus: "50% 78%" },
  { image: korean, title: "한식", alt: "철판 고기볶음과 김치찌개, 흰밥이 놓인 한식 상차림" },
];

function Row({ shots }: { shots: Shot[] }) {
  return (
    <div className="strip">
      {shots.map(({ image, title, alt, focus }) => (
        <figure key={title} style={{ flexGrow: image.width / image.height }}>
          <Image src={image} alt={alt} sizes={`(max-width: 900px) 92vw, ${Math.round(90 / shots.length)}vw`} placeholder="blur" style={{ objectPosition: focus }} />
          <figcaption>{title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** 차가운순대가 스위스에서 찍은 사진. 일정에 없는 곳과 음식은 그렇다고 적는다. */
export default function SwissAlbum() {
  return (
    <section id="album" className="album" aria-labelledby="album-title">
      <h2 id="album-title">차가운순대가 찍은 스위스</h2>
      <p>그동안 스위스를 다니며 찍은 사진입니다. 리펠·스텔리·바흐알프 호수, 에베날프, 멘리헨, 피르스트, 유람선, 라보 포도밭은 이번 일정에 들어 있지 않습니다.</p>
      {LAND.map((shots) => (
        <Row key={shots[0].title} shots={shots} />
      ))}
      <h3>스위스에서 먹은 것</h3>
      <Row shots={FOOD} />
      <p className="note">음식 사진은 예시이며, 실제 식사는 일정표를 따릅니다.</p>
    </section>
  );
}
