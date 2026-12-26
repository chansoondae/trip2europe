import type { Metadata } from "next";
import Image from "next/image";
import ArtHistoryBand from "@/components/ArtHistoryBand";
import DayNav from "@/components/DayNav";
import Guide from "@/components/Guide";
import DaySection from "@/components/DaySection";
import LondonParisMap from "@/components/LondonParisMap";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { airfares, hero, londonparis, lowest, price, stays, tickets } from "@/data/londonparis";
import { site } from "@/lib/site";
import { londonparisJsonLd } from "@/lib/structured-data";
import { won } from "@/lib/tour";
import guideAbbeyRoad from "@/public/photos/londonparis-tour/guide-london-abbey-road.jpg";
import guidePainting from "@/public/photos/londonparis-tour/guide-london-blue-painting.jpg";
import guideTottenham from "@/public/photos/londonparis-tour/guide-london-tottenham-stadium.jpg";

const title = `런던·파리 아트 투어 ${londonparis.nights} | 루브르·오르세 미술관 여행`;
const description = `내셔널 갤러리와 테이트 모던, 루브르, 오르세, 오랑주리를 보는 런던·파리 미술관 여행. 파리 3대 미술관 입장권과 루브르 해설 포함, 2027년 2월 20일 출발, ${won(lowest)}부터(항공 별도). 매일 전용 버스, 노쇼핑, 노옵션.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/londonparis" },
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR", url: "/londonparis", title, description },
};

const SECTIONS = [
  { href: "#how", label: "비결" },
  { href: "#days", label: "일정" },
  { href: "#map", label: "지도" },
  { href: "#fees", label: "요금" },
  { href: "#air", label: "항공" },
  { href: "#guide", label: "가이드" },
  { href: "#ready", label: "안내" },
];

function Fees() {
  const breakfasts = londonparis.days.filter(({ day }) => day.meals.조식?.menu === "호텔식").length;
  return (
    <section id="fees" className="info fees" aria-labelledby="fees-title">
      <h2 id="fees-title">요금과 포함 사항</h2>
      <p className="promise">
        <b>NO 쇼핑</b>
        <b>NO 옵션</b>
        <span>쇼핑센터에 들르지 않고, 추가로 돈을 내는 선택관광도 없습니다.</span>
      </p>
      <div className="lists">
        <div>
          <h3>포함</h3>
          <dl>
            <div>
              <dt>교통</dt>
              <dd>유로스타(런던–파리), 매일 호텔과 미술관을 오가는 48–50인승 전용 버스</dd>
            </div>
            <div>
              <dt>숙박</dt>
              <dd>
                호텔 {stays.reduce((sum, { nights }) => sum + nights, 0)}박 ({stays.map(({ hotel, nights }) => `${hotel.city} ${nights}박`).join(", ")})
              </dd>
            </div>
            <div>
              <dt>식사</dt>
              <dd>호텔 조식 {breakfasts}회</dd>
            </div>
            <div>
              <dt>입장권</dt>
              <dd>
                <b>루브르, 오르세, 오랑주리미술관</b> 단체 입장권 (빠른 입장)
              </dd>
            </div>
            <div>
              <dt>가이드</dt>
              <dd>
                현지 가이드가 전체 일정 진행, <b>루브르 내부 해설 가이드</b>
              </dd>
            </div>
            <div>
              <dt>보험</dt>
              <dd>1억원 여행자보험</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3>성인 1인 요금 (항공 불포함)</h3>
          <dl>
            {price.groups.map(({ size, adult }) => (
              <div key={size}>
                <dt>{size}명</dt>
                <dd>
                  <b>{won(adult)}</b>
                </dd>
              </div>
            ))}
          </dl>
          <p className="note">20명, 30명이 함께 갈 때 기준입니다. 항공권은 따로 내며, 예약할 때 시세에 따라 바뀝니다.</p>
        </div>
        <div>
          <h3>불포함</h3>
          <ul>
            <li>
              왕복 항공권 <a href="#air">({won(airfares[0].fare)}부터)</a>
            </li>
            <li>
              가이드·기사 경비 <strong className="extra">{price.tip}유로</strong>
            </li>
            <li>1인 객실 사용료 {won(price.single)}</li>
            <li>점심과 저녁 식사</li>
            <li>코톨드 갤러리 등 그 밖의 입장료</li>
            <li>기타 개인 비용</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

const guidePhotos = [
  { image: guidePainting, alt: "파란 물감이 두껍게 칠해진 벽 앞에서 붓을 든 아이", label: "런던 거주 2년" },
  { image: guideAbbeyRoad, alt: "런던 애비로드 횡단보도를 건너는 두 사람과 빨간 이층 버스", label: "비틀즈 애비로드 바로 앞 거주" },
  { image: guideTottenham, alt: "토트넘 경기장 관중석에서 아이와 함께 사진을 찍는 차가운순대", label: "손흥민 떠나면서 같이 떠남" },
];

/** 항공권은 따로 사지만 고르기 쉽게 세 가지를 나란히 보여 준다. */
function Airfares() {
  return (
    <section id="air" className="airfares" aria-labelledby="air-title">
      <h2 id="air-title">항공권은 이렇게 고르세요</h2>
      <p>항공권은 여행 요금에 들어 있지 않습니다. 같은 날짜에 떠나는 가장 저렴한 편을 세 가지로 추렸습니다.</p>
      <ul>
        {airfares.map(({ tag, airline, fare, out, back }) => (
          <li key={tag}>
            <h3>{tag}</h3>
            <p className="airline">{airline}</p>
            <p className="cost">
              {won(fare)} <span>1인 왕복</span>
            </p>
            {[
              { name: "가는 편", date: "2월 20일(토)", leg: out, from: "인천", to: "런던 히스로" },
              { name: "오는 편", date: "2월 27일(토)", leg: back, from: "파리 샤를 드골", to: "인천", next: true },
            ].map(({ name, date, leg, from, to, next }) => (
              <div key={name} className="leg">
                <h4>
                  {name} <span>{date}</span>
                </h4>
                <p>
                  <b>{leg.from}</b>
                  {from}
                </p>
                <p className={leg.via ? "line via" : "line"}>
                  {leg.duration}
                  <span>{leg.via ? `${leg.via} 경유` : "직항"}</span>
                </p>
                <p>
                  <b>{leg.to}</b>
                  {to}
                  {next && <small>다음 날</small>}
                </p>
              </div>
            ))}
            <p className="sum">
              여행 요금과 더하면 <b>{won(fare + lowest)}</b>
            </p>
          </li>
        ))}
      </ul>
      <p className="note">2026년 12월 24일에 8명으로 검색한 1인 요금이며, 예약할 때 시세와 좌석에 따라 바뀝니다. 합계는 30명 기준 여행 요금 {won(lowest)}을 더한 금액입니다. 시각은 모두 현지 시각입니다.</p>
    </section>
  );
}

/** 런던·파리 아트 투어 7박 9일. 그날 가는 미술관의 작품 사진을 건다. */
export default function LondonParisPage() {
  const nav = londonparis.days.map(({ day, brief, wall }) => ({ day: day.day, date: day.date, city: day.flights.length || !day.hotels.length ? (day.cities.at(-1) ?? "") : brief.split(",")[0], wall }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: londonparisJsonLd({ name: title, description }) }} />
      <SiteHeader sections={SECTIONS} />
      <main className="museums">
        <section className="hero twin">
          <div className="hero-text">
            <h1>
              <em>런던·파리</em>
              <br />
              아트 투어
            </h1>
            <p>런던에서 세 밤, 파리에서 네 밤. 내셔널 갤러리의 해바라기에서 오르세의 마네, 오랑주리의 수련까지, 두 도시의 미술관을 깊이 봅니다. 루브르, 오르세, 오랑주리 입장권이 요금에 들어 있습니다.</p>
            <dl>
              <div>
                <dt>출발</dt>
                <dd>{londonparis.start}</dd>
              </div>
              <div>
                <dt>귀국</dt>
                <dd>{londonparis.back}</dd>
              </div>
              <div>
                <dt>성인 1인 (항공 불포함)</dt>
                <dd>{won(lowest)}부터</dd>
              </div>
              <div>
                <dt>항공 (별도)</dt>
                <dd>왕복 {won(airfares[0].fare)}부터</dd>
              </div>
            </dl>
            <div className="actions">
              <a className="button solid" href="#days">
                일정 보기
              </a>
              <PrintButton />
            </div>
          </div>
          <figure>
            {hero.map(({ image, city, place, alt, focus }) => (
              <div key={city}>
                <Image src={image} alt={alt} preload sizes="(max-width: 900px) 100vw, 58vw" placeholder="blur" style={{ objectPosition: focus }} />
                <span>
                  {city}, {place}
                </span>
              </div>
            ))}
          </figure>
        </section>

        <section id="how" className="how" aria-labelledby="how-title">
          <h2 id="how-title">
            가장 저렴하게
            <br />
            <em>런던–파리</em> 아트 투어 하는 법
          </h2>
          <ol>
            <li>
              <h3>잠은 공항 근처 3성급 호텔에서</h3>
              <p>비싼 시내 대신 공항 가까운 3성급 호텔에 묵습니다. 잠만 자는 곳에 드는 돈을 줄이고, 아침은 호텔에서 먹고 나섭니다.</p>
            </li>
            <li>
              <h3>미술관까지는 매일 전용 버스로</h3>
              <p>호텔 앞에서 타고 미술관 가까이에서 내립니다. 지하철을 갈아타거나 표를 살 일이 없고, 교통비도 요금에 들어 있습니다.</p>
            </li>
            <li>
              <h3>낮은 온전히 미술관에서</h3>
              <p>미술관은 대개 오전 10시부터 오후 6시까지 엽니다. 아침에 버스로 나가 저녁에 돌아오면 되니, 호텔이 시내가 아니어도 관람에 지장이 없습니다.</p>
            </li>
          </ol>
          <p className="fare">
            <b>지하철 1회 5,000원대</b>
            <span>요즘 런던 지하철은 시내 가장 가까운 구간도 한 번 타는 데 이만큼 듭니다. 히스로공항에서 시내까지는 편도 약 1만 원입니다. 전용 버스로 다니면 이 돈이 들지 않습니다.</span>
            <small>런던교통공사 2026년 3월 요금 1존 £3.00–3.10, 히스로–1존 £5.90. 1파운드 약 1,707원(2026년 12월 24일) 기준.</small>
          </p>
        </section>

        <section className="peaks" aria-labelledby="tickets-title">
          <h2 id="tickets-title">
            이 가격에 파리 <em>3대 미술관 입장권</em>까지 포함
          </h2>
          <p className="promise">
            <b>입장권 3곳 포함</b>
            <b>루브르 내부 해설 포함</b>
            <b>단체로 빠른 입장</b>
            <span>줄이 긴 루브르, 오르세, 오랑주리를 단체 예약으로 빠르게 들어갑니다. 루브르에서는 해설 가이드가 안내합니다.</span>
          </p>
          <ol>
            {tickets.map(({ day, name, perk, work, text, image, alt }) => (
              <li key={name}>
                <a href={`#day-${day}`}>
                  <Image src={image} alt={alt} sizes="(max-width: 900px) 92vw, 34vw" placeholder="blur" />
                  <b>{work}</b>
                  <h3>{name}</h3>
                  <em>{perk}</em>
                  <p>{text}</p>
                  <span>{day}일차 일정 보기</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <ArtHistoryBand />

        <section className="overview" aria-labelledby="overview-title">
          <h2 id="overview-title">한눈에 보는 {londonparis.days.length}일</h2>
          <ol>
            {londonparis.days.map(({ day, brief, wall }) => (
              <li key={day.day} className={`wall-${wall}`}>
                <a href={`#day-${day.day}`}>
                  <span>
                    <b>{day.day}일차</b> {day.date}
                  </span>
                  <strong>{day.cities.join(" – ")}</strong>
                  <span>{brief}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <div id="days">
          <DayNav days={nav} />
          {londonparis.days.map(({ day, plan, art, air, wall }) => (
            <DaySection key={day.day} day={day} plan={plan} art={art} air={air} wall={wall} />
          ))}
        </div>
        <LondonParisMap title={londonparis.title} />
        <Fees />
        <Airfares />
        <Guide
          text="런던에서 2년, 비틀즈의 애비로드 바로 앞에 살았습니다. 토트넘 경기장에서 손흥민을 응원하다가, 손흥민이 떠나면서 같이 떠났습니다. 지금은 미술 여행 모임 아트프렌즈를 운영합니다."
          photos={guidePhotos}
        />

        <section id="ready" className="ready">
          <h2>함께 알아 두세요</h2>
          <ul>
            <li>인솔자 없이 현지 가이드가 전체 일정을 진행합니다.</li>
            <li>항공 시각과 항공료는 예정이며 바뀔 수 있습니다.</li>
            <li>관람 순서는 예정이며, 미술관 예약과 현지 사정에 따라 바뀔 수 있습니다.</li>
            <li>단체로 빠르게 입장하더라도 보안 검색은 받아야 합니다.</li>
            <li>호텔은 공항 근처 3성급이며, 시내 미술관까지 매일 전용 버스로 오갑니다.</li>
          </ul>
          <ul>
            <li>여권 만료일이 6개월 이상 남아 있어야 합니다.</li>
            <li>영국에 들어가려면 전자여행허가(ETA)를 미리 받아야 합니다.</li>
            <li>무료 입장은 상설 전시 기준입니다. 특별전은 입장료를 따로 냅니다.</li>
          </ul>
        </section>
      </main>
      <SiteFooter current="/londonparis" />
    </>
  );
}
