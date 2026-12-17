"use client";

import { useMemo, useState } from "react";
import CityMap from "@/components/CityMap";
import GoogleCityMap from "@/components/GoogleCityMap";
import type { PlanHotel, Spot } from "@/data/plan-b";

/** .env.local이나 배포 서버의 환경 변수에 넣는다. 브라우저에 보이는 값이라 구글에서 사이트 주소로 제한해 둔다. */
const GOOGLE_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

type Props = { title: string; stays: { hotel: PlanHotel; days: string }[] };

const place = (spot: Spot) => encodeURIComponent(spot.query);

/** 길찾기 지도에 호텔을 차례로 넣어 모두 표시한다. API 키가 필요 없다. */
const embed = ([first, ...rest]: string[]) =>
  `https://maps.google.com/maps?saddr=${first}&daddr=${rest.join("+to:")}&dirflg=d&hl=ko&output=embed`;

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

  const marks = useMemo<Spot[]>(() => (hotel ? [hotel.center, ...(hotel.sights ?? [])] : []), [hotel]);

  const far = spots.flatMap((spot, i) => (spot.far ? [`${i + 1}번`] : [])).join(", ");

  const cityMap = hotel && { label: `${hotel.city} 시내 중심과 예정 호텔 지도`, marks, spots, focus };

  return (
    <section className="hotels" aria-labelledby="hotels-title">
      <div className="list">
        <h2 id="hotels-title">{title} 호텔</h2>
        <ol>
          {stays.map(({ hotel, days }, i) => (
            <li key={hotel.city}>
              <button type="button" aria-pressed={picked === i} onClick={() => pick(i)}>
                <span>
                  {days} {hotel.city}
                </span>
                <b>{hotel.name}</b>
                <span>
                  {hotel.center.name}에서 {distance(hotel.center, hotel)}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="note">거리는 직선거리입니다. 같은 등급의 다른 호텔로 바뀔 수 있습니다.</p>
      </div>
      <div className="map">
        <div className="cities" role="group" aria-label="지도에서 볼 도시">
          <button type="button" aria-pressed={picked === null} onClick={() => pick(null)}>
            전체
          </button>
          {stays.map(({ hotel }, i) => (
            <button key={hotel.city} type="button" aria-pressed={picked === i} onClick={() => pick(i)}>
              {hotel.city}
            </button>
          ))}
        </div>
        <div className="where" aria-live="polite">
          {hotel ? (
            <>
              <p>
                <b>예정 호텔 {spots.length}곳</b> 이 중 한 곳에 묵습니다. 거리는 {hotel.center.name}에서 잰 직선거리입니다.
              </p>
              <ol>
                {spots.map((spot, i) => (
                  <li key={spot.query}>
                    <button type="button" aria-pressed={focus === i} onClick={() => setFocus(focus === i ? null : i)}>
                      <i>{i + 1}</i>
                      <b>{spot.name}</b>
                    </button>
                    <span>{distance(hotel.center, spot)}</span>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${place(spot)}`} target="_blank" rel="noopener" aria-label={`${spot.name} 구글 지도에서 열기`}>
                      구글 지도
                    </a>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p>도시를 누르면 시내 중심과 예정 호텔이 모두 보입니다.</p>
          )}
        </div>
        {hotel && cityMap ? (
          GOOGLE_KEY ? (
            <GoogleCityMap key={hotel.city} apiKey={GOOGLE_KEY} {...cityMap} />
          ) : (
            <CityMap key={hotel.city} {...cityMap} />
          )
        ) : (
          <iframe
            src={embed(stays.map((stay) => place(stay.hotel)))}
            title="묵는 호텔 전체를 표시한 구글 지도"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}
        <p className="note">
          {hotel
            ? `호텔 이름을 누르면 가까이 보이고, 한 번 더 누르면 처음으로 돌아갑니다.${far && ` ${far}은 멀리 있어 이름을 눌러야 보입니다.`}`
            : "파란 선은 구글이 호텔 사이를 이은 자동차 길입니다. 실제 이동 경로와 다를 수 있습니다."}
        </p>
      </div>
    </section>
  );
}
