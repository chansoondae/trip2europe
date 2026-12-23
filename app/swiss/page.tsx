import type { Metadata } from "next";
import Image from "next/image";
import DayNav from "@/components/DayNav";
import DaySection from "@/components/DaySection";
import HotelMap from "@/components/HotelMap";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { hero, options, stays, swiss } from "@/data/swiss";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} 스위스 일주 ${swiss.nights}`,
  description: "융프라우요흐, 리기산, 체르마트, 루체른, 베른을 도는 스위스 일주 7박 9일. 2027년 6월 13일 출발 일정을 안내합니다.",
  alternates: { canonical: "/swiss" },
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
              <dd>대한항공 왕복 직항, 전용 차량</dd>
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
              <dt>등정</dt>
              <dd>융프라우요흐, 리기산</dd>
            </div>
            <div>
              <dt>관광</dt>
              <dd>그뤼에르 치즈 공장</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3>불포함</h3>
          <ul>
            <li>
              자유식 {total(free)}회 ({list(free)})
            </li>
            <li>선택관광</li>
            <li>물값과 자유 시간에 쓰는 개인 비용</li>
          </ul>
        </div>
        <div>
          <h3>선택관광</h3>
          <ul>
            {options.map(({ day, title, price }) => (
              <li key={title}>
                {day}일차 {title} <span className="note">{price?.split(" / ")[0]}</span>
              </li>
            ))}
          </ul>
          <p className="note">원하는 분만 하며, 현지에서 현금으로 냅니다.</p>
        </div>
      </div>
    </section>
  );
}

/** 스위스 일주 7박 9일. 명화 대신 그날 가는 곳의 사진을 건다. */
export default function SwissPage() {
  const nav = swiss.days.map(({ day, photo }) => ({ day: day.day, date: day.date, city: day.cities.at(-1) ?? "", wall: photo?.wall }));
  return (
    <>
      <SiteHeader sections={[{ href: "#days", label: "일정" }, { href: "#hotels", label: "호텔" }, { href: "#fees", label: "포함" }, { href: "#ready", label: "안내" }]} />
      <main className="alps">
        <section className="hero">
          <div className="hero-text">
            <h1>
              <em>알프스</em>를 한 바퀴,
              <br />
              스위스 일주 <em>9일</em>
            </h1>
            <p>융프라우요흐와 리기산에 오르고, 체르마트에서 마테호른을 마주합니다. 베른에서 사흘, 루체른에서 이틀을 묵으며 천천히 돕니다.</p>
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
            </div>
          </div>
          <figure>
            <Image src={hero.image} alt={hero.alt} preload sizes="(max-width: 900px) 100vw, 58vw" placeholder="blur" />
            <figcaption>
              {hero.title}, {hero.artist}, {hero.year}
            </figcaption>
          </figure>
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
        <HotelMap title={swiss.title} stays={stays} />
        <Fees />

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
      <SiteFooter />
    </>
  );
}
