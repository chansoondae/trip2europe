"use client";

import { useMemo, useState } from "react";
import CityMap from "@/components/CityMap";
import GoogleCityMap from "@/components/GoogleCityMap";
import type { PlanHotel, Spot } from "@/data/plan-b";

/** .env.local이나 배포 서버의 환경 변수에 넣는다. 브라우저에 보이는 값이라 구글에서 사이트 주소로 제한해 둔다. */
const GOOGLE_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

type Props = { title: string; stays: { hotel: PlanHotel; days: string }[] };

/** 두 곳의 직선거리(km) */
function straight({ at: [lat1, lng1] }: Spot, { at: [lat2, lng2] }: Spot) {
  const rad = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}

function distance(from: Spot, to: Spot) {
  const km = straight(from, to);
  return km < 1 ? `${Math.round(km * 10) * 100}m` : km < 10 ? `${km.toFixed(1)}km` : `${Math.round(km)}km`;
}

/** 묵는 도시를 누르면 그 자리에서 예정 호텔이 펼쳐지고, 지도가 그 도시로 옮겨 간다. */
export default function HotelMap({ title, stays }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);

  const pick = (i: number | null) => {
    setPicked(i);
    setFocus(null);
  };

  const hotel = picked === null ? null : stays[picked].hotel;
  /** 첫 번째 호텔과 동급 호텔 */
  const spots = useMemo<Spot[]>(() => (hotel ? [hotel, ...hotel.others] : []), [hotel]);
  /** 도시를 고르지 않았으면 묵는 도시를 모두 표시한다. */
  const marks = useMemo<Spot[]>(
    () => (hotel ? [hotel.center, ...(hotel.sights ?? [])] : stays.map((stay) => ({ ...stay.hotel.center, name: stay.hotel.city }))),
    [hotel, stays],
  );
  const map = { label: hotel ? `${hotel.city}의 예정 호텔 지도` : "묵는 도시 전체 지도", marks, spots, focus };

  return (
    <section id="hotels" className="hotels" aria-labelledby="hotels-title">
      <header>
        <h2 id="hotels-title">{title} 호텔</h2>
        <p className="note">도시를 누르면 예정 호텔이 지도에 보입니다. 이 중 한 곳에 묵으며, 같은 등급의 다른 호텔로 바뀔 수 있습니다.</p>
      </header>
      <ol className="stays">
        {stays.map(({ hotel: stay, days }, i) => {
          const open = picked === i;
          const far = spots.flatMap((spot, n) => (spot.far ? [`${n + 1}번`] : [])).join(", ");
          return (
            <li key={stay.city} className={`wall-${stay.wall}`}>
              <button type="button" className="stay" aria-expanded={open} onClick={() => pick(open ? null : i)}>
                <span>{days}</span>
                <b>{stay.city}</b>
                <span>{stay.name}</span>
              </button>
              {open && (
                <div className="choices">
                  <ol>
                    {spots.map((spot, n) => (
                      <li key={spot.query}>
                        <button type="button" aria-pressed={focus === n} onClick={() => setFocus(focus === n ? null : n)}>
                          <i>{n + 1}</i>
                          <b>{spot.name}</b>
                        </button>
                        <span>{distance(stay.center, spot)}</span>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.query)}`}
                          target="_blank"
                          rel="noopener"
                          aria-label={`${spot.name} 구글 지도에서 열기`}
                        >
                          구글 지도
                        </a>
                      </li>
                    ))}
                  </ol>
                  <p className="note">
                    {stay.center.name}에서 잰 직선거리입니다.{far && ` ${far}은 멀리 있어 이름을 눌러야 지도에 보입니다.`}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="map">
        {GOOGLE_KEY ? <GoogleCityMap apiKey={GOOGLE_KEY} {...map} /> : <CityMap {...map} />}
        {hotel && (
          <button type="button" className="whole" onClick={() => pick(null)}>
            전체 지도
          </button>
        )}
      </div>
    </section>
  );
}
