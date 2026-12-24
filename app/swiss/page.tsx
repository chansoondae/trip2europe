import type { Metadata } from "next";
import Image from "next/image";
import DayNav from "@/components/DayNav";
import DaySection from "@/components/DaySection";
import Guide from "@/components/Guide";
import HotelMap from "@/components/HotelMap";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SwissAlbum from "@/components/SwissAlbum";
import SwissCityMap from "@/components/SwissCityMap";
import SwissMap from "@/components/SwissMap";
import { hero, peaks, stays, swiss } from "@/data/swiss";
import { site } from "@/lib/site";

const title = `스위스 그랜드 투어 ${swiss.nights} | 융프라우·마테호른·리기산 스위스 일주`;
const description = "리기산과 융프라우요흐, 고르너그라트에 오르고 시옹성, 그뤼에르, 라인 폭포를 보는 스위스 일주 6박 8일. 스위스항공 취리히 직항으로 2027년 7월 3일 토요일에 떠납니다.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/swiss" },
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR", url: "/swiss", title, description },
};

const MEALS = ["조식", "중식", "석식"] as const;

/** 포함 사항. 식사 횟수는 일정표에서 센다. */
function Fees() {
  const menus = (name: (typeof MEALS)[number]) => swiss.days.flatMap(({ day }) => day.meals[name]?.menu ?? []);
  const count = (keep: (menu: string) => boolean) => MEALS.map((name) => ({ name, count: menus(name).filter(keep).length })).filter(({ count }) => count > 0);
  const served = count((menu) => menu !== "자유식" && menu !== "기내식");
  const free = count((menu) => menu === "자유식");
  const total = (list: { count: number }[]) => list.reduce((sum, { count }) => sum + count, 0);
  const list = (meals: { name: string; count: number }[]) => meals.map(({ name, count }) => `${name} ${count}회`).join(", ");

  return (
    <section id="fees" className="info fees" aria-labelledby="fees-title">
      <h2 id="fees-title">포함 사항</h2>
      <div className="lists">
        <div>
          <h3>포함</h3>
          <dl>
            <div>
              <dt>교통</dt>
              <dd>스위스항공 왕복 직항, 전용 차량</dd>
            </div>
            <div>
              <dt>숙박</dt>
              <dd>호텔 {swiss.days.filter(({ day }) => day.hotels.length > 0).length}박</dd>
            </div>
            <div>
              <dt>식사</dt>
              <dd>
                {total(served)}회 ({list(served)})
              </dd>
            </div>
            <div>
              <dt>산</dt>
              <dd>리기산, 융프라우요흐, 고르너그라트</dd>
            </div>
            <div>
              <dt>관광</dt>
              <dd>시옹성 내부, 라우펜성 내부</dd>
            </div>
            <div>
              <dt>경비</dt>
              <dd>투어매니저와 기사 경비</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3>불포함</h3>
          <ul>
            <li>
              자유식 {total(free)}회 ({list(free)})
            </li>
            <li>1인 객실 사용료</li>
            <li>물값과 자유 시간에 쓰는 개인 비용</li>
          </ul>
          <p className="note">쇼핑센터에 들르지 않고, 선택관광도 없습니다.</p>
        </div>
      </div>
    </section>
  );
}

/** 스위스 그랜드 투어 6박 8일. 명화 대신 그날 가는 곳의 사진을 건다. */
export default function SwissPage() {
  const nav = swiss.days.map(({ day, photo }) => ({ day: day.day, date: day.date, city: day.cities.at(-1) ?? "", wall: photo?.wall }));
  return (
    <>
      <SiteHeader sections={[{ href: "#days", label: "일정" }, { href: "#hotels", label: "호텔" }, { href: "#fees", label: "포함" }, { href: "#guide", label: "가이드" }, { href: "#ready", label: "안내" }]} />
      <main className="alps">
        <section className="hero starry">
          <div className="hero-text">
            <h1>
              <em>스위스</em>
              <br />
              그랜드 투어
            </h1>
            <p>여섯 밤 동안 세 개의 산에 오릅니다. 융프라우요흐의 만년설부터 쏟아지는 라인 폭포까지, 취리히 직항으로 스위스만 한 바퀴 돕니다.</p>
            <dl>
              <div>
                <dt>출발</dt>
                <dd>{swiss.start}</dd>
              </div>
              <div>
                <dt>귀국</dt>
                <dd>{swiss.back}</dd>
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
              <a className="button solid" href="#days">
                일정 보기
              </a>
              <PrintButton />
              {/* scripts/page-jpg.mjs로 만든 그림. 페이지를 고치면 다시 만든다. */}
              <a className="button" href="/download/swiss.jpg" download="스위스 그랜드 투어 일정표.jpg">
                JPG 저장
              </a>
            </div>
          </div>
          <figure>
            <Image src={hero.image} alt={hero.alt} preload sizes="100vw" placeholder="blur" />
            <figcaption>
              {hero.title}, {hero.artist}, {hero.year}
            </figcaption>
          </figure>
        </section>

        <section className="peaks" aria-labelledby="peaks-title">
          <h2 id="peaks-title">스위스 인기 <em>Top3</em> 명산 모두 갑니다</h2>
          <ol>
            {peaks.map(({ day, name, height, text, image, alt, focus }) => (
              <li key={name}>
                <a href={`#day-${day}`}>
                  <Image src={image} alt={alt} sizes="(max-width: 900px) 92vw, 34vw" placeholder="blur" style={{ objectPosition: focus }} />
                  <b>{height}</b>
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <span>{day}일차 일정 보기</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="overview" aria-labelledby="overview-title">
          <h2 id="overview-title">한눈에 보는 {swiss.days.length}일</h2>
          <ol>
            {swiss.days.map(({ day, brief, photo }) => (
              <li key={day.day} className={`wall-${photo?.wall ?? "swiss"}`}>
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
          {swiss.days.map(({ day, plan, photo, air }) => (
            <DaySection key={day.day} day={day} plan={plan} art={photo} air={air} />
          ))}
        </div>
        <SwissAlbum />
        <HotelMap title={swiss.title} stays={stays} drawn={<SwissMap />} drawnCities={swiss.days.flatMap(({ day, hotel }) => (hotel ? [<SwissCityMap key={day.day} city={hotel} />] : []))} />
        <Fees />
        <Guide text="스위스 여행 카페 스위스프렌즈와 미술 여행 모임 아트프렌즈를 운영합니다. 스위스 패키지여행 가이드로 시작했고, EBS와 KBS의 스위스 편에 출연했습니다." />

        <section id="ready" className="ready">
          <h2>함께 알아 두세요</h2>
          <ul>
            <li>항공 시각은 예정이며 바뀔 수 있습니다.</li>
            <li>요금은 아직 정해지지 않았습니다.</li>
            <li>스위스는 에어컨이 없는 호텔이 많습니다.</li>
          </ul>
          <ul>
            <li>여권 만료일이 6개월 이상 남아 있어야 합니다.</li>
            <li>항공, 호텔, 관광 순서는 현지 사정에 따라 바뀔 수 있습니다.</li>
          </ul>
        </section>
      </main>
      <SiteFooter current="/swiss" />
    </>
  );
}
