import type { Metadata } from "next";
import Image from "next/image";
import DayNav from "@/components/DayNav";
import DaySection from "@/components/DaySection";
import HotelMap from "@/components/HotelMap";
import PlanTabs from "@/components/PlanTabs";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { departures, hotels, type PlanB, type PlanHotel } from "@/data/plan-b";
import { findArt, hero } from "@/lib/art";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} 유럽 여행, 파리·로마 7박 9일`,
  description: "파리와 로마를 잇는 유럽 여행. 매주 수요일에 출발해 인터라켄, 밀라노, 피렌체에도 묵는 7박 9일 일정과 호텔 위치를 안내합니다.",
  // 요금이 정해지기 전이라 검색에는 나오지 않게 한다.
  robots: { index: false },
};

/** 같은 호텔에 이어서 묵는 날을 묶는다. */
function staysOf(plan: PlanB) {
  const stays: { hotel: PlanHotel; from: number; to: number }[] = [];
  plan.days.forEach((day, i) => {
    if (!day.hotel) return;
    const hotel = hotels[day.hotel];
    const last = stays.at(-1);
    if (last?.hotel === hotel) last.to = i + 1;
    else stays.push({ hotel, from: i + 1, to: i + 1 });
  });
  return stays.map(({ hotel, from, to }) => ({ hotel, days: from === to ? `${from}일차` : `${from}–${to}일차` }));
}

function Content({ plan }: { plan: PlanB }) {
  const nav = plan.days.map(({ day, art }) => ({
    day: day.day,
    date: day.date,
    city: day.cities.at(-1) ?? "",
    wall: art ? findArt(art)?.wall : undefined,
  }));
  return (
    <>
      <HotelMap title={plan.title} stays={staysOf(plan)} />
      <div id="days">
        <DayNav days={nav} />
        {plan.days.map(({ day, plan, art, air }) => (
          <DaySection key={day.day} day={day} plan={plan} art={art ? findArt(art) : undefined} air={air} />
        ))}
      </div>
    </>
  );
}

export default function PlanBPage() {
  return (
    <>
      <SiteHeader current="/plan-b" sections={[{ href: "#hotels-title", label: "호텔" }, { href: "#days", label: "일정" }, { href: "#ready", label: "안내" }]} />
      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>
              파리와 로마를 잇는
              <br />
              그림 속 도시의 9일
            </h1>
            <p>화가들이 이젤을 세웠던 거리와 호수, 광장을 지나갑니다. 프랑스, 스위스, 이탈리아 7박 9일, 2027년 5월 12일부터 매주 수요일에 출발합니다.</p>
            <dl>
              {[...new Set(departures.map(({ title }) => title))].map((title) => (
                <div key={title}>
                  <dt>{title} 출발</dt>
                  <dd>
                    {departures
                      .filter((departure) => departure.title === title)
                      .map(({ start }) => start.replace(/\(.\)/, ""))
                      .join(", ")}
                  </dd>
                </div>
              ))}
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
              {hero.artist}, {hero.title}, {hero.year}
            </figcaption>
          </figure>
        </section>
        <PlanTabs
          plans={departures.map((departure) => ({
            id: departure.id,
            start: departure.start,
            title: departure.title,
            lead: departure.lead,
            back: departure.back,
            content: <Content plan={departure} />,
          }))}
        />
        <section id="ready" className="ready">
          <h2>함께 알아 두세요</h2>
          <ul>
            <li>수요일에 출발해 다음 주 목요일에 인천에 도착합니다. 출발일마다 시작하는 도시가 다릅니다.</li>
            <li>파리에서 시작하는 일정의 항공 시각과 전체 요금은 아직 정해지지 않았습니다.</li>
            <li>선택관광은 원하는 분만 따로 신청합니다.</li>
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
