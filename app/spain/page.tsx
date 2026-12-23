import type { Metadata } from "next";
import Image from "next/image";
import DayNav from "@/components/DayNav";
import DaySection from "@/components/DaySection";
import HotelMap from "@/components/HotelMap";
import PrintButton from "@/components/PrintButton";
import Regions from "@/components/Regions";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { departures, hero, nights, price, route, served, spain, stays } from "@/data/spain";
import { site, trips } from "@/lib/site";
import { spainJsonLd } from "@/lib/structured-data";
import { won } from "@/lib/tour";

const title = "스페인 여행 7박 9일 | 가우디·프라도·구겐하임 빌바오 아트 투어";
const description = "바르셀로나 성가족성당과 피카소 미술관, 그라나다 알함브라, 마드리드 프라도와 레이나 소피아, 티센, 구겐하임 빌바오를 한국인 가이드와 도는 스페인 아트 투어. 직항 항공 포함 590만원, 노쇼핑, 노옵션. 2027년 4월 2일과 16일 출발.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/spain" },
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR", url: "/spain", title, description },
};

const SECTIONS = [
  { href: "#hotels", label: "지도" },
  { href: "#days", label: "일정" },
  { href: "#fees", label: "포함" },
  { href: "#ready", label: "안내" },
];

const REGIONS = [
  {
    wall: "spain",
    title: "바르셀로나 여행, 가우디와 피카소",
    text: "여행의 처음과 끝을 바르셀로나에서 보냅니다. 성가족성당과 구엘공원, 피카소 미술관에 들어가고, 고딕지구와 보른지구를 걷습니다. 자유 시간도 두 번 있습니다.",
    links: [
      { day: 2, label: "2일차 성가족성당, 구엘공원" },
      { day: 7, label: "7일차 피카소 미술관, 고딕지구" },
      { day: 8, label: "8일차 바르셀로나 자유 시간" },
    ],
  },
  {
    wall: "spain",
    title: "그라나다·톨레도·마드리드 여행",
    text: "바르셀로나에서 그라나다까지는 비행기로 가서 이동 시간을 줄였습니다. 알함브라 궁전과 헤네랄리페 정원을 보고, 톨레도에서 하루 묵습니다. 마드리드에서는 프라도와 레이나 소피아, 티센까지 3대 미술관을 모두 봅니다.",
    links: [
      { day: 3, label: "3일차 알함브라 궁전, 톨레도" },
      { day: 4, label: "4일차 프라도, 레이나 소피아" },
      { day: 5, label: "5일차 티센 보르네미사" },
    ],
  },
  {
    wall: "spain",
    title: "빌바오 여행, 구겐하임 미술관",
    text: "보통의 스페인 일주에서 빠지기 쉬운 북부 빌바오까지 갑니다. 프랭크 게리가 지은 구겐하임 미술관을 보고, 사라고사의 필라르 대성당에 들릅니다.",
    links: [
      { day: 5, label: "5일차 빌바오로 이동" },
      { day: 6, label: "6일차 구겐하임 빌바오, 사라고사" },
    ],
  },
];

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
              <dd>트리니티항공 왕복 직항, 바르셀로나–그라나다 국내선, 48–50인승 전용 버스</dd>
            </div>
            <div>
              <dt>숙박</dt>
              <dd>호텔 {nights}박</dd>
            </div>
            <div>
              <dt>식사</dt>
              <dd>
                {served.reduce((sum, { count }) => sum + count, 0)}회 ({served.map(({ name, count }) => `${name} ${count}회`).join(", ")}). 해물 파에야, 하몽, 상그리아, 칼라마리 같은 현지 음식이 들어 있습니다.
              </dd>
            </div>
            <div>
              <dt>가이드</dt>
              <dd>전 일정 한국인 가이드</dd>
            </div>
            <div>
              <dt>경비</dt>
              <dd>가이드 경비</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3>입장료가 포함된 곳</h3>
          <ul>
            <li>바르셀로나: 성가족성당, 구엘공원, 피카소 미술관</li>
            <li>그라나다: 알함브라 궁전, 헤네랄리페 정원</li>
            <li>마드리드: 프라도, 레이나 소피아, 티센 보르네미사 미술관</li>
            <li>빌바오: 구겐하임 미술관</li>
          </ul>
        </div>
        <div>
          <h3>불포함</h3>
          <ul>
            <li>싱글차지(1인 객실 사용료)</li>
            <li>8일차 점심</li>
            <li>자유 시간에 쓰는 개인 비용</li>
          </ul>
          <p className="note">쇼핑센터에 들르지 않고, 선택관광도 없습니다.</p>
        </div>
      </div>
    </section>
  );
}

/** 스페인 7박 9일. 그날 가는 도시와 미술관의 그림이나 건축을 건다. */
export default function SpainPage() {
  const nav = spain.days.map(({ day, art }) => ({ day: day.day, date: day.date, city: day.cities.at(-1) ?? "", wall: art?.wall ?? "spain" }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: spainJsonLd({ name: title, description }) }} />
      <SiteHeader sections={SECTIONS} />
      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>
              <em>스페인</em> 아트 투어
              <br />
              7박 <em>9일</em>
            </h1>
            <p>
              가우디의 바르셀로나에서 시작해 알함브라와 마드리드 3대 미술관을 보고, 북쪽 <em>빌바오 구겐하임</em>까지 갑니다. 긴 구간은 비행기로 한 번에 건너뜁니다.
            </p>
            <dl>
              <div className="dates">
                <dt>출발 일정</dt>
                {departures.map(({ round, start, back }) => (
                  <dd key={round}>
                    {round} {start} ~ {back}
                  </dd>
                ))}
              </div>
              <div>
                <dt>성인 1인 (항공 포함)</dt>
                <dd>{won(price.adult)}</dd>
              </div>
              <div>
                <dt>항공</dt>
                <dd>왕복 직항</dd>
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
            <Image src={hero.image} alt={hero.alt} preload sizes="(max-width: 900px) 100vw, 58vw" placeholder="blur" />
            <figcaption>{hero.caption}</figcaption>
          </figure>
        </section>

        <HotelMap title={spain.title} stays={stays} route={route} />

        <section className="overview" aria-labelledby="overview-title">
          <h2 id="overview-title">한눈에 보는 {spain.days.length}일</h2>
          <ol>
            {spain.days.map(({ day, brief }) => (
              <li key={day.day} className="wall-spain">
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
          {spain.days.map(({ day, plan, art, air }) => (
            <DaySection key={day.day} day={day} plan={plan} art={art} air={air} wall="spain" />
          ))}
        </div>
        <Fees />
        <Regions title="바르셀로나에서 빌바오까지, 스페인 일주" lead="항공과 숙소, 한국인 가이드를 한 번에 묶은 7박 9일 스페인 여행입니다." regions={REGIONS} />

        <section id="ready" className="ready">
          <h2>함께 알아 두세요</h2>
          <ul>
            <li>일찍 가거나 더 머물고 싶으면 항공권을 따로 사서 와도 됩니다. 항공 제외 요금은 성인 1인 {won(price.noFlight)}입니다.</li>
            <li>항공 시각은 예정이며 바뀔 수 있습니다.</li>
            <li>호텔은 예정이며, 예약할 때 빈방에 따라 같은 등급의 다른 호텔로 바뀔 수 있습니다.</li>
          </ul>
          <ul>
            <li>여권 만료일이 6개월 이상 남아 있어야 합니다.</li>
            <li>관광 순서와 이동 시간은 현지 사정에 따라 바뀔 수 있습니다.</li>
          </ul>
        </section>
      </main>
      <SiteFooter cafePost={`${site.cafe}/121107`} others={[trips.europe, trips.benelux]} />
    </>
  );
}
