import type { Metadata } from "next";
import Image from "next/image";
import DayNav from "@/components/DayNav";
import DaySection from "@/components/DaySection";
import HotelMap from "@/components/HotelMap";
import PrintButton from "@/components/PrintButton";
import Prose from "@/components/Prose";
import Regions from "@/components/Regions";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { benelux, hero, nights, route, served, stays } from "@/data/benelux";
import { site, trips } from "@/lib/site";
import { beneluxJsonLd } from "@/lib/structured-data";
import { won } from "@/lib/tour";

const title = "네덜란드 벨기에 프랑스 미술관 여행 7박 9일 | 반 고흐·페르메이르 아트 투어";
const description = "암스테르담 반 고흐 미술관, 헤이그 〈진주 귀걸이를 한 소녀〉, 겐트 제단화, 파리 루브르와 오르세까지 미술관 13곳을 도는 아트 투어. 임윤찬 암스테르담 공연 포함, 2027년 1월 2일 출발 확정.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/benelux" },
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR", url: "/benelux", title, description },
};

/** 미술관 이름으로 찾는 사람을 위한 나라별 소개. 일정에 있는 내용만 적는다. */
const MUSEUMS = [
  {
    wall: "netherlands",
    title: "네덜란드 미술관 여행",
    text: "헤이그 마우리츠하위스에서 〈진주 귀걸이를 한 소녀〉를, 크뢸러 뮐러 미술관에서 〈밤의 카페 테라스〉를 봅니다. 암스테르담에서는 반 고흐 미술관과 라익스 뮤지엄을 하루에 돌아보고 콘세르트헤바우 공연까지 봅니다.",
    links: [
      { day: 5, label: "5일차 마우리츠하위스, 크뢸러 뮐러" },
      { day: 6, label: "6일차 반 고흐 미술관, 라익스, 임윤찬 공연" },
    ],
  },
  {
    wall: "belgium",
    title: "벨기에 미술관 여행",
    text: "겐트 성 바보 대성당에서 반 에이크의 제단화를 보고 구시가지에 묵습니다. 브뤼셀에서는 그랑플라스를 걷고 벨기에 왕립미술관과 르네 마그리트 미술관을 이어서 봅니다.",
    links: [
      { day: 3, label: "3일차 겐트 제단화" },
      { day: 4, label: "4일차 브뤼셀 왕립미술관, 마그리트" },
    ],
  },
  {
    wall: "france",
    title: "파리 미술관 여행",
    text: "루브르와 오르세는 공인 가이드의 해설로 봅니다. 루이비통 재단, 오랑주리, 그랑팔레, 마르모탕 모네 미술관에서는 이번 겨울에 열리는 특별전을 만납니다.",
    links: [
      { day: 2, label: "2일차 루이비통 재단, 루브르" },
      { day: 7, label: "7일차 그랑팔레 세잔 특별전" },
      { day: 8, label: "8일차 오르세, 마르모탕 모네" },
    ],
  },
];

const SECTIONS = [
  { href: "#hotels", label: "지도" },
  { href: "#days", label: "일정" },
  { href: "#fees", label: "포함" },
  { href: "#ready", label: "안내" },
];

function Fees() {
  const { price } = benelux;
  return (
    <section id="fees" className="info fees" aria-labelledby="fees-title">
      <h2 id="fees-title">포함 사항</h2>
      <div className="lists">
        <div>
          <h3>포함</h3>
          <dl>
            <div>
              <dt>교통</dt>
              <dd>파리 공항–호텔 전용 밴, 일정표에 적힌 구간의 전용 차량, 암스테르담–파리 유로스타 1등석</dd>
            </div>
            <div>
              <dt>숙박</dt>
              <dd>시내 3–4성급 호텔 {nights}박</dd>
            </div>
            <div>
              <dt>식사</dt>
              <dd>
                {served.reduce((sum, { count }) => sum + count, 0)}회 ({served.map(({ name, count }) => `${name} ${count}회`).join(", ")})
              </dd>
            </div>
            <div>
              <dt>해설</dt>
              <dd>루브르와 오르세 공인 가이드 해설</dd>
            </div>
            <div>
              <dt>공연</dt>
              <dd>임윤찬과 로열 콘세르트헤바우 오케스트라</dd>
            </div>
            <div>
              <dt>체험</dt>
              <dd>바토 파리지앵 센강 디너 크루즈</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3>입장료가 포함된 곳</h3>
          <ul>
            <li>프랑스: 루이비통 재단, 루브르, 오랑주리, 그랑팔레, 오르세, 마르모탕 모네</li>
            <li>벨기에: 겐트 제단화, 왕립미술관, 르네 마그리트 미술관</li>
            <li>네덜란드: 마우리츠하위스, 크뢸러 뮐러, 반 고흐 미술관, 라익스 뮤지엄</li>
          </ul>
        </div>
        <div>
          <h3>불포함</h3>
          <ul>
            <li>항공권</li>
            <li>현지 가이드 경비 {price.tip}유로</li>
            <li>싱글차지(1인 객실 사용료) {won(price.single)}</li>
            <li>저녁 식사(7일차 디너 크루즈 제외), 7일차 점심</li>
            <li>자유 시간에 쓰는 개인 비용</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/** 네덜란드·벨기에·프랑스 7박 9일. 그날 만나는 그림을 건다. */
export default function BeneluxPage() {
  const nav = benelux.days.map(({ day, art }) => ({ day: day.day, date: day.date, city: day.cities.at(-1) ?? "", wall: art?.wall }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: beneluxJsonLd({ name: title, description }) }} />
      <SiteHeader sections={SECTIONS} />
      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>
              <em>네덜란드·벨기에·프랑스</em>
              <br />
              겨울 아트 투어 <em>9일</em>
            </h1>
            <p>
              <Prose>〈진주 귀걸이를 한 소녀〉와 〈꽃 피는 아몬드 나무〉, 겐트 제단화를 차례로 만납니다. 파리에서는 반 고흐와 고갱, 모네, 세잔의 특별전을 보고, 암스테르담에서는</Prose> <em>임윤찬</em>의 연주를 듣습니다.
            </p>
            <dl>
              <div>
                <dt>출발</dt>
                <dd>{benelux.start}</dd>
              </div>
              <div>
                <dt>귀국</dt>
                <dd>{benelux.back}</dd>
              </div>
              <div>
                <dt>1인 (항공권 별도)</dt>
                <dd>{won(benelux.price.adult)}</dd>
              </div>
              <div>
                <dt>모집</dt>
                <dd>출발 확정, 마감</dd>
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
            <figcaption>
              {hero.artist}, {hero.title}, {hero.year}
            </figcaption>
          </figure>
        </section>

        <HotelMap title={benelux.title} stays={stays} route={route} confirmed />

        <section className="overview" aria-labelledby="overview-title">
          <h2 id="overview-title">한눈에 보는 {benelux.days.length}일</h2>
          <ol>
            {benelux.days.map(({ day, brief, art }) => (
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
          {benelux.days.map(({ day, plan, art, air }) => (
            <DaySection key={day.day} day={day} plan={plan} art={art} air={air} />
          ))}
        </div>
        <Fees />
        <Regions title="세 나라 미술관 13곳" lead="유럽 미술관 여행에서 꼭 보고 싶은 그림을 7박 9일에 모았습니다." regions={MUSEUMS} />

        <section id="ready" className="ready">
          <h2>함께 알아 두세요</h2>
          <ul>
            <li>항공 시각은 대한항공 (구, 아시아나) 기준입니다. 다른 항공편을 타는 분은 1일차의 만나는 곳을 확인해 주세요.</li>
            <li>관람 시각과 이동 순서는 파업, 날씨 등 현지 사정에 따라 바뀔 수 있습니다.</li>
            <li>식사 메뉴는 식당 사정에 따라 바뀔 수 있습니다.</li>
          </ul>
          <ul>
            <li>여권과 귀중품은 호텔 객실이나 차, 부치는 짐에 두지 말고 늘 몸에 지녀 주세요.</li>
            <li>꼭 먹어야 하는 약은 짐이 늦게 올 때를 대비해 비행기에 들고 타 주세요. 처방전 같은 증명서도 함께 챙기면 좋습니다.</li>
          </ul>
        </section>
      </main>
      <SiteFooter cafePost={`${site.cafe}/122817`} others={[trips.europe, trips.spain]} />
    </>
  );
}
