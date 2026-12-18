import Image from "next/image";
import DayNav from "@/components/DayNav";
import DaySection from "@/components/DaySection";
import Fees from "@/components/Fees";
import HotelMap from "@/components/HotelMap";
import Overview from "@/components/Overview";
import PlanTabs from "@/components/PlanTabs";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { departures, hotels, type PlanB, type PlanHotel } from "@/data/plan-b";
import { findArt, hero } from "@/lib/art";
import { site } from "@/lib/site";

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
      <Overview plan={plan} />
      <div id="days">
        <DayNav days={nav} />
        {plan.days.map(({ day, plan, art, air }) => (
          <DaySection key={day.day} day={day} plan={plan} art={art ? findArt(art) : undefined} air={air} />
        ))}
      </div>
      <HotelMap title={plan.title} stays={staysOf(plan)} />
      <Fees plan={plan} />
    </>
  );
}

/** 첫 화면. 파리·로마 7박 9일 */
export default function Home() {
  return (
    <>
      <SiteHeader sections={[{ href: "#days", label: "일정" }, { href: "#hotels", label: "호텔" }, { href: "#fees", label: "포함" }, { href: "#ready", label: "안내" }]} />
      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>
              <em>파리</em>와 <em>로마</em>를 잇는
              <br />
              그림 속 도시의 <em>9일</em>
            </h1>
            <p>화가들이 이젤을 세웠던 거리와 호수, 광장을 지나갑니다. 프랑스, 스위스, 이탈리아 7박 9일, 2027년 5월 12일부터 <em>매주 수요일</em>에 출발합니다.</p>
            <dl>
              {[...new Set(departures.map(({ title }) => title))].map((title) => (
                <div key={title}>
                  <dt>{title} 출발</dt>
                  {departures
                    .filter((departure) => departure.title === title)
                    .map(({ id, start }) => (
                      <dd key={id}>{start}</dd>
                    ))}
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
              {/* 파일은 scripts/make_quote.py로 만든다. 일정을 고치면 다시 만든다. */}
              <a className="button" href="/quote-artfrnd-7n9d.xlsx" download="quote-artfrnd-7n9d.xlsx">
                견적서
              </a>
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
            <li>수요일에 출발해 다음 주 목요일에 인천에 도착합니다.</li>
            <li>출발일마다 시작하는 도시가 다릅니다.</li>
            <li>항공 시각은 예정이며 바뀔 수 있습니다.</li>
            <li>요금은 아직 정해지지 않았습니다.</li>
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
