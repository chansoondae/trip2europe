import type { Metadata } from "next";
import Image from "next/image";
import DayNav from "@/components/DayNav";
import DaySection from "@/components/DaySection";
import HotelMap from "@/components/HotelMap";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { freeMeals, hero, nights, route, served, stays, swissart } from "@/data/swissart";
import { site, trips } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} ${swissart.title} ${swissart.nights}`,
  description: "뮌스터 조각 프로젝트, 카셀 도큐멘타 16, 아트바젤을 한 번에 보고 스트라스부르, 비트라 캠퍼스, 루체른과 리기산, 콜마르까지 도는 7박 9일. 2027년 6월 12일 출발 일정을 안내합니다.",
  alternates: { canonical: "/swissart" },
};

const SECTIONS = [
  { href: "#hotels", label: "지도" },
  { href: "#days", label: "일정" },
  { href: "#fees", label: "포함" },
  { href: "#ready", label: "안내" },
];

/** "21회 (조식 7회, 중식 7회)" */
const mealText = (meals: typeof served) =>
  `${meals.reduce((sum, { count }) => sum + count, 0)}회 (${meals.map(({ name, count }) => `${name} ${count}회`).join(", ")})`;

function Fees() {
  return (
    <section id="fees" className="info fees" aria-labelledby="fees-title">
      <h2 id="fees-title">포함 사항</h2>
      <div className="lists">
        <div>
          <h3>포함</h3>
          <dl>
            <div>
              <dt>교통</dt>
              <dd>대한항공 왕복 직항, 전용 차량</dd>
            </div>
            <div>
              <dt>숙박</dt>
              <dd>3–4성급 호텔 {nights}박</dd>
            </div>
            <div>
              <dt>식사</dt>
              <dd>{mealText(served)}</dd>
            </div>
            <div>
              <dt>관광</dt>
              <dd>루체른 호수 유람선, 리기산 산악열차</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3>불포함</h3>
          <ul>
            <li>자유식 {mealText(freeMeals)}</li>
            <li>로젠가르트 미술관 입장권 (개별 구매)</li>
            <li>물값과 자유 시간에 쓰는 개인 비용</li>
            <li>식당, 객실 등의 매너 팁</li>
          </ul>
        </div>
        <div>
          <h3>전시와 입장권</h3>
          <ul>
            <li>뮌스터 조각 프로젝트는 무료입니다.</li>
            <li>도큐멘타, 아트바젤과 스트라스부르 현대미술관, 비트라 디자인 미술관, 운터린덴 미술관, 슈테델 미술관 입장권은 아트프렌즈에서 따로 준비합니다.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/** 뮌스터·카셀·바젤 7박 9일. 그날 가는 도시를 그린 그림을 건다. */
export default function SwissArtPage() {
  const nav = swissart.days.map(({ day, art }) => ({ day: day.day, date: day.date, city: day.cities.at(-1) ?? "", wall: art?.wall }));
  return (
    <>
      <SiteHeader sections={SECTIONS} />
      <main className="alps">
        <section className="hero">
          <div className="hero-text">
            <h1>
              <em>뮌스터·카셀·바젤</em>
              <br />
              미술 축제와 알프스 <em>9일</em>
            </h1>
            <p>10년마다 열리는 <em className="festival">뮌스터 조각 프로젝트</em>와 5년마다 열리는 <em className="festival">카셀 도큐멘타</em>, 해마다 열리는 <em className="festival">아트바젤</em>. 세 행사가 겹치는 2027년 6월에 한 번에 돌아봅니다. 사이에는 비트라 캠퍼스와 콜마르의 이젠하임 제단화를 보고, 터너가 그린 리기산에 오릅니다.</p>
            <dl>
              <div>
                <dt>출발</dt>
                <dd>{swissart.start}</dd>
              </div>
              <div>
                <dt>귀국</dt>
                <dd>{swissart.back}</dd>
              </div>
              <div>
                <dt>성인 1인</dt>
                <dd>미정</dd>
              </div>
              <div>
                <dt>참가 조건</dt>
                <dd>{site.name}</dd>
              </div>
            </dl>
            <div className="actions">
              <a className="button solid" href="#hotels">
                전체 지도 보기
              </a>
              <a className="button" href={swissart.source} target="_blank" rel="noopener">
                하나투어 원래 상품
              </a>
              {/* 파일은 scripts/make_quote_swissart.py로 만든다. 일정을 고치면 다시 만든다. */}
              <a className="button" href="/quote-artfrnd-swissart-7n9d.xlsx" download="quote-artfrnd-swissart-7n9d.xlsx">
                견적서
              </a>
            </div>
          </div>
          <figure>
            <Image src={hero.image} alt={hero.alt} preload sizes="(max-width: 900px) 100vw, 58vw" placeholder="blur" />
            <figcaption>
              {hero.title}, {hero.artist}, {hero.year}
            </figcaption>
          </figure>
        </section>

        <HotelMap title={swissart.title} stays={stays} route={route} />

        <section className="overview" aria-labelledby="overview-title">
          <h2 id="overview-title">한눈에 보는 {swissart.days.length}일</h2>
          <ol>
            {swissart.days.map(({ day, brief, art }) => (
              <li key={day.day} className={`wall-${art?.wall ?? "france"}`}>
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
          {swissart.days.map(({ day, plan, art, air }) => (
            <DaySection key={day.day} day={day} plan={plan} art={art} air={air} />
          ))}
        </div>
        <Fees />

        <section id="ready" className="ready">
          <h2>함께 알아 두세요</h2>
          <ul>
            <li>항공 시각은 예정이며 바뀔 수 있습니다.</li>
            <li>요금은 아직 정해지지 않았습니다.</li>
            <li>도큐멘타, 조각 프로젝트, 아트바젤의 관람 시간과 전시 내용은 주최 측 사정에 따라 바뀔 수 있습니다.</li>
          </ul>
          <ul>
            <li>여권 만료일이 6개월 이상 남아 있어야 합니다.</li>
            <li>항공, 호텔, 관광 순서는 현지 사정에 따라 바뀔 수 있습니다.</li>
          </ul>
        </section>
      </main>
      <SiteFooter cafePost={`${site.cafe}/122272`} others={[trips.spain, trips.europe]} />
    </>
  );
}
