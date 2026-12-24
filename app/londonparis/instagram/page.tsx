import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Whole } from "@/components/LondonParisMap";
import { londonparis, lowest, price } from "@/data/londonparis";
import ebs from "@/public/photos/guide/guide-ebs-jungfrau.jpg";
import kbs from "@/public/photos/guide/guide-kbs-walk-the-world.jpg";
import sbs from "@/public/photos/guide/guide-sbs-special.jpg";
import greatCourt from "@/public/photos/londonparis-tour/british-museum-great-court.jpg";
import bigBen from "@/public/photos/londonparis-tour/london-big-ben.jpg";
import liberty from "@/public/photos/londonparis-tour/louvre-delacroix-liberty.jpg";
import venus from "@/public/photos/londonparis-tour/louvre-venus-de-milo.jpg";
import monaLisa from "@/public/photos/londonparis-tour/louvre-mona-lisa.jpg";
import nike from "@/public/photos/londonparis-tour/louvre-winged-victory.jpg";
import sunflowers from "@/public/photos/londonparis-tour/national-gallery-van-gogh-sunflowers.jpg";
import titian from "@/public/photos/londonparis-tour/national-gallery-titian.jpg";
import liliesVisitors from "@/public/photos/londonparis-tour/orangerie-monet-water-lilies-visitors.jpg";
import ovalRoom from "@/public/photos/londonparis-tour/orangerie-oval-room.jpg";
import clock from "@/public/photos/londonparis-tour/orsay-clock.jpg";
import luncheon from "@/public/photos/londonparis-tour/orsay-manet-luncheon-on-the-grass.jpg";
import notreDame from "@/public/photos/londonparis-tour/paris-notre-dame-facade.jpg";
import serpentine from "@/public/photos/londonparis-tour/serpentine-zaha-hadid-extension.jpg";
import bacon from "@/public/photos/londonparis-tour/tate-britain-bacon.jpg";
import hockney from "@/public/photos/londonparis-tour/tate-britain-hockney.jpg";
import giacometti from "@/public/photos/londonparis-tour/tate-modern-giacometti.jpg";
import rothko from "@/public/photos/londonparis-tour/tate-modern-rothko.jpg";
import turbine from "@/public/photos/londonparis-tour/tate-modern-turbine-hall.jpg";
import greatGallery from "@/public/photos/londonparis-tour/wallace-collection-great-gallery.jpg";
import "./ads.css";

/** 광고 이미지를 만드는 내부용 페이지라 검색에 나오지 않게 한다. */
export const metadata: Metadata = {
  title: "런던·파리 인스타그램 광고 이미지",
  robots: { index: false, follow: false },
  alternates: { canonical: "/londonparis/instagram" },
};

const man = (value: number) => `${value / 10_000}만원`;
const DIR = "/instagram/londonparis";

function Photo({ image, alt, label, focus, className }: { image: StaticImageData; alt: string; label?: string; focus?: string; className?: string }) {
  return (
    <figure className={className}>
      <Image src={image} alt={alt} unoptimized loading="eager" style={{ objectPosition: focus }} />
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}

/** 한 장에 한 가지 이야기. file은 저장되는 JPG의 이름이다. */
const ADS: { file: string; name: string; look: string; body: ReactNode }[] = [
  {
    file: "01-price",
    name: "가격",
    look: "cover",
    body: (
      <>
        <Photo image={sunflowers} alt="내셔널 갤러리에 걸린 반 고흐의 해바라기" focus="50% 38%" />
        <div className="text">
          <p className="lead">런던·파리 미술관 여행 {londonparis.nights}</p>
          <h2>
            <em>{man(lowest)}</em>부터
          </h2>
          <p className="with">루브르·오르세·오랑주리 입장권 포함</p>
          <p>1인 요금, 30명 기준, 항공 별도</p>
        </div>
      </>
    ),
  },
  {
    file: "02-how",
    name: "비결",
    look: "how-ad",
    body: (
      <>
        <h2>어떻게 이 가격일까?</h2>
        <ol>
          <li>
            <b>잠은 공항 근처 3성급</b>
            비싼 시내 호텔값을 줄입니다
          </li>
          <li>
            <b>매일 미술관까지 전용 버스</b>
            지하철 갈아탈 일이 없습니다
          </li>
          <li>
            <b>낮은 온전히 미술관에서</b>
            {londonparis.nights} 동안 11곳을 봅니다
          </li>
        </ol>
        <p className="no">
          <b>NO 쇼핑</b>
          <b>NO 옵션</b>
        </p>
      </>
    ),
  },
  {
    file: "03-map",
    name: "지도",
    look: "map-ad",
    body: (
      <>
        <h2>
          두 도시, 미술관 <em>11곳</em>
        </h2>
        <dl>
          <div>
            <dt>런던 7곳</dt>
            <dd>영국박물관, 내셔널 갤러리, 테이트 브리튼, 테이트 모던, 코톨드, 월리스, 서펜타인</dd>
          </div>
          <div>
            <dt>파리 4곳</dt>
            <dd>루브르, 오르세, 오랑주리, 파리 시립 현대미술관</dd>
          </div>
        </dl>
        <div className="sightmap">
          <Whole />
        </div>
      </>
    ),
  },
  {
    file: "04-london-free",
    name: "런던 무료 미술관",
    look: "grid-ad",
    body: (
      <>
        <h2>
          런던 미술관 <em>6곳은 무료 입장</em>
        </h2>
        <div className="grid">
          <Photo image={greatCourt} alt="영국박물관 그레이트 코트" label="영국박물관" />
          <Photo image={titian} alt="내셔널 갤러리에서 티치아노의 그림을 보는 관람객들" label="내셔널 갤러리" />
          <Photo image={bacon} alt="테이트 브리튼에 걸린 베이컨의 세 폭 그림" label="테이트 브리튼" />
          <Photo image={turbine} alt="테이트 모던 터빈 홀" label="테이트 모던" focus="50% 40%" />
          <Photo image={greatGallery} alt="월리스 컬렉션 대전시실" label="월리스 컬렉션" />
          <Photo image={serpentine} alt="자하 하디드가 지은 서펜타인 노스의 흰 지붕" label="서펜타인 갤러리" />
        </div>
        <p className="small">특별전 입장료는 별도</p>
      </>
    ),
  },
  {
    file: "05-tate-rothko",
    name: "테이트",
    look: "rothko-ad",
    body: (
      <>
        <Photo image={rothko} alt="테이트 모던 로스코 방에 앉은 관람객들" />
        <div className="text">
          <h2>로스코의 방에 앉아 보는 시간</h2>
        </div>
        <div className="row two">
          <Photo image={hockney} alt="테이트 브리튼에 걸린 호크니의 그림" label="호크니, 테이트 브리튼" />
          <Photo image={giacometti} alt="테이트 모던 탱크스의 자코메티 조각" label="자코메티, 테이트 모던" />
        </div>
      </>
    ),
  },
  {
    file: "06-tickets",
    name: "입장권 포함",
    look: "ticket-ad",
    body: (
      <>
        <h2>
          이 가격에
          <br />
          <em>입장권까지 포함</em>
        </h2>
        <ol>
          {[
            { image: monaLisa, alt: "루브르에서 관람객들 너머로 보이는 모나리자", name: "루브르 박물관", extra: "내부 해설 가이드도 포함" },
            { image: clock, alt: "오르세미술관의 커다란 시계", name: "오르세 미술관" },
            { image: liliesVisitors, alt: "모네의 수련 앞에 나란히 앉은 관람객들", name: "오랑주리 미술관" },
          ].map(({ image, alt, name, extra }) => (
            <li key={name}>
              <Photo image={image} alt={alt} />
              <div>
                <b>{name}</b>
                입장권 포함
                {extra && <strong>+ {extra}</strong>}
              </div>
            </li>
          ))}
        </ol>
        <p className="fast">
          줄 긴 미술관, <b>단체로 빠르게 입장</b>
        </p>
      </>
    ),
  },
  {
    file: "07-louvre",
    name: "루브르",
    look: "louvre-ad",
    body: (
      <>
        <h2>
          모나리자만 보고
          <br />
          나오지 않습니다
        </h2>
        <p className="tag">루브르 내부 해설 가이드와 함께, 입장권 포함</p>
        <div className="mosaic">
          <Photo image={venus} alt="밀로의 비너스" label="밀로의 비너스" className="tall" />
          <Photo image={liberty} alt="들라크루아의 민중을 이끄는 자유의 여신" label="들라크루아" focus="50% 30%" />
          <Photo image={nike} alt="사모트라케의 니케" label="사모트라케의 니케" focus="50% 40%" />
        </div>
      </>
    ),
  },
  {
    file: "08-orsay-orangerie",
    name: "오르세와 오랑주리",
    look: "orsay-ad",
    body: (
      <>
        <Photo image={luncheon} alt="오르세미술관에 걸린 마네의 풀밭 위의 점심 식사" label="마네, 오르세" focus="50% 45%" />
        <div className="text">
          <h2>마네를 만나고, 수련 속으로</h2>
          <p className="tag">오르세, 오랑주리 입장권 포함</p>
        </div>
        <Photo image={ovalRoom} alt="오랑주리미술관의 타원형 전시실과 모네의 수련" label="모네, 오랑주리" focus="50% 80%" />
      </>
    ),
  },
  {
    file: "09-guide",
    name: "가이드",
    look: "guide-ad",
    body: (
      <>
        <Photo image={ebs} alt="EBS 세계테마기행에 출연한 차가운순대" label="EBS 세계테마기행" />
        <div className="text">
          <p className="lead">가이드 차가운순대</p>
          <h2>런던에서 2년 살았습니다</h2>
          <p>
            2026년 해외 아트 투어 <b>22회 인솔</b>
          </p>
          <ul>
            <li>
              회원 <em>4만 명</em> 아트프렌즈
            </li>
            <li>
              회원 <em>17만 명</em> 스위스프렌즈
            </li>
          </ul>
        </div>
        <div className="row two">
          <Photo image={kbs} alt="KBS 걸어서 세계속으로에 출연한 차가운순대" label="KBS 걸어서 세계속으로" focus="80% 50%" />
          <Photo image={sbs} alt="SBS 스페셜에 출연한 차가운순대" label="SBS 스페셜" />
        </div>
      </>
    ),
  },
  {
    file: "10-apply",
    name: "문의",
    look: "apply-ad",
    body: (
      <>
        <div className="row two">
          <Photo image={bigBen} alt="런던 빅벤과 빨간 이층 버스" focus="50% 72%" />
          <Photo image={notreDame} alt="파리 노트르담 대성당" focus="50% 38%" />
        </div>
        <div className="text">
          <h2>2027년 2월 20일 출발</h2>
          <ul>
            {price.groups.map(({ size, adult }) => (
              <li key={size}>
                {size}명 기준 1인 <b>{man(adult)}</b>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>포함</dt>
              <dd>루브르·오르세·오랑주리 입장권, 루브르 해설, 호텔과 조식, 유로스타, 전용 버스</dd>
            </div>
            <div>
              <dt>별도</dt>
              <dd>항공권, 가이드·기사 경비 {price.tip}유로, 점심과 저녁</dd>
            </div>
          </dl>
          <p className="go">프로필 링크에서 일정 보기</p>
        </div>
      </>
    ),
  },
];

export default function Page() {
  return (
    <main className="ads">
      <header>
        <h1>런던·파리 인스타그램 광고 이미지</h1>
        <p>4:5 세로형 1080 × 1350픽셀, 10장입니다. 번호 순서대로 올리면 됩니다.</p>
        <p>
          <a className="button solid" href={`${DIR}/london-paris-art-tour-instagram.zip`} download>
            10장 한꺼번에 저장
          </a>{" "}
          <Link className="button" href="/londonparis">
            여행 페이지 보기
          </Link>
        </p>
      </header>
      <ol>
        {ADS.map(({ file, name, look, body }, i) => (
          <li key={file}>
            <div className="frame">
              <article className={`ad ${look}`} data-file={`london-paris-art-tour-${file}.jpg`} inert>
                {body}
                <span className="brand-mark">아트프렌즈</span>
              </article>
            </div>
            <p>
              <b>
                {i + 1}. {name}
              </b>
              <a href={`${DIR}/london-paris-art-tour-${file}.jpg`} download aria-label={`${i + 1}. ${name} JPG 저장`}>
                JPG 저장
              </a>
            </p>
          </li>
        ))}
      </ol>
    </main>
  );
}
