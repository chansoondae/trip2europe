import Image from "next/image";
import DayNav from "@/components/DayNav";
import DaySection from "@/components/DaySection";
import Departures from "@/components/Departures";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { itinerary } from "@/data/itinerary";
import { artByDay, hero } from "@/lib/art";
import { site } from "@/lib/site";
import { idOf, longDate, meetingTime, staysOf, type Tour, won } from "@/lib/tour";

export default function TourPage({ tour }: { tour: Tour }) {
  const first = tour.days[0];
  const last = tour.days[tour.days.length - 1];
  const year = idOf(tour).slice(0, 4);
  const stays = staysOf(tour);
  const art = artByDay(tour);
  const navDays = tour.days.map((day) => ({
    day: day.day,
    date: day.date,
    wall: stays.find((stay) => day.day >= stay.from && day.day <= stay.to)?.wall,
    city: day.cities.filter((c) => c !== "도하").at(-1) ?? day.cities[0],
  }));

  return (
    <>
      <SiteHeader current="/" sections={[{ href: "#days", label: "일정" }, { href: "#price", label: "요금" }, { href: "#ready", label: "출발 안내" }]} />

      <main id="main">
        <section className="hero">
          <div className="hero-text">
            <h1>파리에서 로마까지,<br />그림 속 도시를 걷는 {parseInt(tour.nights.split("박")[1])}일</h1>
            <p>
              화가들이 이젤을 세웠던 거리와 호수, 광장을 차례로 지나갑니다. 프랑스, 스위스, 이탈리아 {tour.nights}.
            </p>
            <dl>
              <div>
                <dt>출발</dt>
                <dd>
                  {year}년 {longDate(first.date)}
                </dd>
              </div>
              <div>
                <dt>귀국</dt>
                <dd>
                  {year}년 {longDate(last.date)}
                </dd>
              </div>
              <div>
                <dt>성인 1인</dt>
                <dd>{tour.price.adult && won(tour.price.adult)}</dd>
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

        <Departures current={idOf(tour)} />

        <section className="route" aria-label="여행 경로">
          <ol>
            {stays.map((stay, i) => (
              <li key={stay.city} className={`wall-${stay.wall}`} style={{ gridColumn: `${stay.from} / ${stay.to + 1}` }}>
                <p className="country">{stay.country !== stays[i - 1]?.country && stay.country}</p>
                <a href={`#day-${stay.from}`}>{stay.city}</a>
                <p>{stay.nights}박</p>
                <p className="move">
                  {i === 0 ? `${first.flights.at(-1)?.to.time} 도착` : stay.moves.join(", ")}
                </p>
              </li>
            ))}
            <li className="home" style={{ gridColumn: last.day }}>
              <p className="country">귀국</p>
              <a href={`#day-${last.day}`}>인천</a>
              <p className="move">{last.flights.at(-1)?.to.time} 도착</p>
            </li>
          </ol>
        </section>

        <div id="days">
          <DayNav days={navDays} />
          {tour.days.map((day) => (
            <DaySection key={day.day} day={day} plan={itinerary[day.day]} art={art.get(day.day)} />
          ))}
        </div>

        <section id="price" className="info">
          <h2>요금</h2>
          <div className="prices">
            <table>
              <thead>
                <tr>
                  <th scope="col">구분</th>
                  <th scope="col">성인</th>
                  <th scope="col">아동</th>
                  <th scope="col">유아</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "기본 상품", price: tour.price },
                  { label: "현지 합류", price: tour.localJoinPrice },
                ].map(
                  ({ label, price }) =>
                    price && (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        {[price.adult, price.child, price.infant].map((value, i) => (
                          <td key={i}>{value === null ? "문의" : won(value)}</td>
                        ))}
                      </tr>
                    ),
                )}
              </tbody>
            </table>
            <p className="note">
              {tour.singleRoom && `1인 객실 사용료는 ${won(tour.singleRoom)}입니다. `}
              유가와 환율에 따라 요금이 바뀔 수 있습니다.
            </p>
          </div>
          <div className="lists">
            <div>
              <h3>포함</h3>
              <dl>
                {tour.included.map((group) => (
                  <div key={group.label}>
                    <dt>{group.label}</dt>
                    <dd>{group.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3>불포함</h3>
              <ul>
                <li>일정표에 불포함으로 표시된 식사</li>
                <li>선택관광</li>
                {tour.excluded.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="ready" className="ready">
          <h2>출발 전날 밤, 공항에서 만납니다</h2>
          <div>
            <p className="when">{meetingTime(tour)}</p>
            <p>{tour.meeting.place}</p>
            <p>
              비행기는 {longDate(first.date)} {first.flights[0]?.from.time}에 출발합니다. 날짜가 바뀌기 전에 공항에 도착해야 합니다.
            </p>
          </div>
          <ul>
            <li>여권 만료일이 6개월 이상 남아 있어야 합니다.</li>
            {tour.minimum && (
              <li>
                성인 {tour.minimum}명 이상 모이면 출발합니다{tour.seats && ` (전체 ${tour.seats}석)`}.
              </li>
            )}
            <li>항공, 호텔, 관광 순서는 현지 사정에 따라 바뀔 수 있습니다.</li>
          </ul>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
