import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import Prose from "@/components/Prose";
import type { Plan } from "@/data/itinerary";
import type { Artwork } from "@/lib/art";
import type { Day, Flight } from "@/lib/tour";

const MEALS = ["조식", "중식", "석식"] as const;

/** "현지식[양식]" → "현지식(양식)", 쉼표 뒤 메뉴 이름은 원고에서 따로 보여 준다. */
const menuName = (menu: string) => menu.replace(/\[(.+?)\].*/, "($1)");
const duration = (value: string) => value.replace(/^0/, "").replace(/ 00분$/, "");

/** 한 줄의 사진이 모두 가로이거나 모두 세로이면 같은 비율로 잘라 높이를 맞춘다. 섞여 있으면 자르지 않는다. */
const rowShape = (photos: { image: StaticImageData }[]) =>
  // 방송 화면은 자막과 로고가 잘리지 않게 16:9로 둔다.
  photos.every(({ image }) => image.width / image.height > 1.7) ? "film" : photos.every(({ image }) => image.width > image.height) ? "wide" : photos.every(({ image }) => image.width < image.height) ? "high" : "";

function Flights({ flights }: { flights: Flight[] }) {
  return (
    <ul className="flights">
      {flights.map((flight) => (
        <li key={flight.number}>
          <div>
            <b>{flight.from.time}</b>
            {flight.from.city} {flight.from.code}
          </div>
          <div className="line">
            {flight.number}
            <span>{duration(flight.duration)}</span>
          </div>
          <div>
            <b>{flight.to.time}</b>
            {flight.to.city} {flight.to.code}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="row">
      <h3>{label}</h3>
      <div>{children}</div>
    </div>
  );
}

export default function DaySection({ day, plan, art, air, wall }: { day: Day; plan: Plan; art?: Artwork; air?: string; /** 그림이 없는 날의 벽 색 */ wall?: Artwork["wall"] }) {
  const airline = day.flights[0]?.airline;

  return (
    <section id={`day-${day.day}`} className={`day wall-${art?.wall ?? wall ?? (day.cities.includes("로마") ? "italy" : "france")}`}>
      {art ? (
        <figure className={art.image.height > art.image.width ? "wall tall" : "wall"}>
          <div className="hang">
          <Image
            className={art.oval ? "oval" : undefined}
            src={art.image}
            alt={art.alt}
            sizes="(max-width: 900px) 100vw, 42vw"
            placeholder="blur"
          />
          <figcaption>
            <b>{art.title}</b>
            <span>
              {art.artist}, {art.year}
            </span>
            <p>
              <Prose>{art.note}</Prose>
            </p>
          </figcaption>
          {art.more && (
            <ul className="more">
              {art.more.map((work) => (
                <li key={work.title} style={{ flexGrow: work.image.width / work.image.height }}>
                  {work.blurred ? (
                    <a className="original" href={work.source} target="_blank" rel="noopener" aria-label={`${work.title} 원본 보기`}>
                      <Image src={work.image} alt="" sizes={art.more?.length === 1 ? "(max-width: 900px) 92vw, 34vw" : "(max-width: 900px) 46vw, 17vw"} />
                      <span>원본 보기</span>
                    </a>
                  ) : (
                    <Image src={work.image} alt={work.alt} sizes={art.more?.length === 1 ? "(max-width: 900px) 92vw, 34vw" : "(max-width: 900px) 46vw, 17vw"} placeholder="blur" />
                  )}
                  <b>{work.title}</b>
                  <span>
                    {work.artist}, {work.year}
                  </span>
                </li>
              ))}
            </ul>
          )}
          </div>
        </figure>
      ) : (
        <div className="wall board">
          <h3>
            {day.day === 1 ? "가는 편" : "오는 편"} <span>{airline ?? air ?? "항공편 미정"}</span>
          </h3>
          <Flights flights={day.flights} />
        </div>
      )}

      <div className="plan">
        <header>
          <p>
            {day.day}일차 <span>{day.date}</span>
          </p>
          <h2>{day.cities.join(" – ")}</h2>
          <p className="summary">{plan.summary}</p>
        </header>

        {plan.stops.length > 0 && (
          <ol className="stops">
            {plan.stops.map((stop) => (
              <li key={stop.city}>
                {stop.arrive && <p className="arrive">{stop.arrive}</p>}
                <h3>{stop.city}</h3>
                {stop.places.length > 0 && (
                  <ul>
                    {stop.places.map((place) => (
                      <li key={place.name} className={place.main && "main"}>
                        <h4>{place.name}</h4>
                        {place.mode && place.mode !== place.name && <span>{place.mode}</span>}
                        {place.map && (
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.map)}`}
                            target="_blank"
                            rel="noopener"
                            aria-label={`${place.name} 구글 지도에서 열기`}
                          >
                            구글 지도
                          </a>
                        )}
                        {place.link && (
                          <a href={place.link.href} target="_blank" rel="noopener">
                            {place.link.label}
                          </a>
                        )}
                        <p>
                          <Prose>{place.text}</Prose>
                        </p>
                        {place.photos && (
                          <div className={`photos ${rowShape(place.photos)}`}>
                            {place.photos.map(({ image, alt, label }) => (
                              <figure key={image.src}>
                                <Image src={image} alt={alt} sizes={rowShape(place.photos ?? []) === "film" ? "(max-width: 900px) 46vw, 330px" : "(max-width: 900px) 31vw, 210px"} placeholder="blur" />
                                {label && (
                                  <figcaption>
                                    <Prose>{label}</Prose>
                                  </figcaption>
                                )}
                              </figure>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        )}

        {art && day.flights.length > 0 && (
          <Row label="항공">
            <Flights flights={day.flights} />
          </Row>
        )}

        {art && air && (
          <Row label="항공">
            <p>{air}</p>
          </Row>
        )}

        {Object.keys(day.meals).length > 0 && (
        <Row label="식사">
          <dl className="meals">
            {MEALS.map((name) => {
              const meal = day.meals[name];
              if (!meal) return null;
              const dish = plan.dishes?.[name];
              return (
                <div key={name} className={meal.menu === "불포함" ? "off" : meal.menu === "자유식" ? "free" : undefined}>
                  <dt>{name}</dt>
                  <dd>
                    {dish ?? menuName(meal.menu)}
                    {dish && <span>{menuName(meal.menu)}</span>}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Row>
        )}

        {day.hotels.length > 0 && (
          <Row label="숙소">
            <p className="hotel">
              <b>{day.hotels[0].name}</b>
              <span>
                {day.hotels[0].nameEn !== day.hotels[0].name && `${day.hotels[0].nameEn}, `}
                {day.hotels[0].stars}성급{day.hotels.length === 1 && !day.hotels[0].confirmed && " 또는 동급"}
              </span>
            </p>
            {day.hotels.length > 1 && (
              <details>
                <summary>외 동급 호텔</summary>
                <ul>
                  {day.hotels.slice(1).map((hotel) => (
                    <li key={hotel.nameEn}>
                      {hotel.name}
                      {hotel.nameEn !== hotel.name && <span>{hotel.nameEn}</span>}
                    </li>
                  ))}
                </ul>
                <p className="note">이 중 한 곳에 묵으며, 출발 3일 전까지 확정됩니다.</p>
              </details>
            )}
          </Row>
        )}

        {day.options.length > 0 && (
          <Row label="선택관광">
            <ul className="options">
              {day.options.map((option) => (
                <li key={option.title}>
                  <b>{option.title}</b>
                  <span>{option.price?.split(" / ")[0]}</span>
                  <p className="note">
                    {[option.duration, option.minimum && `최소 ${option.minimum}`].filter(Boolean).join(", ")}. 신청하지 않으면{" "}
                    {option.title.includes("로마") ? "걸어서 주요 관광지를 둘러봅니다." : option.title.includes("수상택시") ? "일반 배로 돌아갑니다." : "자유 시간을 보냅니다."}
                  </p>
                </li>
              ))}
            </ul>
          </Row>
        )}

        {plan.notes && (
          <Row label="유의사항">
            <ul className="notes">
              {plan.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </Row>
        )}
      </div>
    </section>
  );
}
