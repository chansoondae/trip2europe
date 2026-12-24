"use client";

import { Fragment, type ReactNode, useMemo, useState } from "react";
import CityMap, { type Mark, type Pin } from "@/components/CityMap";
import GoogleCityMap from "@/components/GoogleCityMap";
import type { PlanHotel, Spot } from "@/data/plan-b";

/** .env.local이나 배포 서버의 환경 변수에 넣는다. 브라우저에 보이는 값이라 구글에서 사이트 주소로 제한해 둔다. */
const GOOGLE_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

type Props = {
  title: string;
  stays: { hotel: PlanHotel; days: string }[];
  /** 지나는 순서대로 적은 도시. 넣으면 전체 지도에 경로와 묵는 순서를 함께 그린다. */
  route?: Spot[];
  /** 도시를 고르기 전에 보여 줄, 직접 그린 전체 지도 */
  drawn?: ReactNode;
  /** 도시를 고르면 보여 줄, 직접 그린 확대 지도. stays와 같은 순서다. */
  drawnCities?: ReactNode[];
  /** 예약이 끝난 호텔이면 넣는다. 동급 호텔 안내가 빠진다. */
  confirmed?: true;
};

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
export default function HotelMap({ title, stays, route, drawn, drawnCities, confirmed }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);

  const pick = (i: number | null) => {
    setPicked(i);
    setFocus(null);
  };

  const hotel = picked === null ? null : stays[picked].hotel;
  /** 첫 번째 호텔과 동급 호텔 */
  const spots = useMemo<Pin[]>(() => {
    if (hotel) return [hotel, ...hotel.others];
    if (!route) return [];
    // 전체 지도의 핀에는 묵는 일차를 적는다. 같은 호텔에 다시 묵으면 "3·7"처럼 묶는다.
    const pins = new Map<string, Pin>();
    for (const { hotel: stay, days } of stays) {
      const label = [pins.get(stay.query)?.label, days.replace("일차", "")].filter(Boolean).join("·");
      pins.set(stay.query, { name: stay.name, query: stay.query, at: stay.at, label });
    }
    return [...pins.values()];
  }, [hotel, route, stays]);
  /** 도시를 고르지 않았으면 묵는 도시를 모두 표시한다. */
  const marks = useMemo<Mark[]>(
    () => {
      if (hotel) return [hotel.center, ...(hotel.sights ?? [])];
      // 여러 번 지나는 도시는 한 번만 표시한다.
      if (route) {
        return route
          .filter((spot, i) => route.findIndex(({ name }) => name === spot.name) === i)
          .map((spot) => ({ ...spot, numbered: stays.some((stay) => stay.hotel.city === spot.name) }));
      }
      return stays.map((stay) => ({ ...stay.hotel.center, name: stay.hotel.city }));
    },
    [hotel, route, stays],
  );
  const path = useMemo(() => (hotel ? undefined : route?.map(({ at }) => at)), [hotel, route]);
  const map = { label: hotel ? `${hotel.city}의 ${confirmed ? "" : "예정 "}호텔 지도` : route ? "전체 경로와 숙박 위치 지도" : "묵는 도시 전체 지도", marks, spots, focus, path };

  return (
    <section id="hotels" className={route ? "hotels tourmap" : "hotels"} aria-labelledby="hotels-title">
      <header>
        <h2 id="hotels-title">{route || drawn ? `${title} 전체 지도` : `${title} 호텔`}</h2>
        <p className="note">
          {drawn && "선은 이동 순서, 번호는 그곳에 묵는 일차입니다. 사진을 누르면 그날 일정으로 갑니다. "}
          {route && "선은 이동 순서, 번호는 그곳에 묵는 일차입니다. "}
          {confirmed
            ? "도시를 누르면 예약을 마친 호텔과 가까운 미술관이 지도에 보입니다."
            : drawn
              ? "지도의 번호나 목록의 도시를 누르면 예정 호텔과 가까운 명소가 크게 보입니다. 호텔은 같은 등급의 다른 곳으로 바뀔 수 있습니다."
              : "도시를 누르면 예정 호텔이 지도에 보입니다. 이 중 한 곳에 묵으며, 같은 등급의 다른 호텔로 바뀔 수 있습니다."}
        </p>
      </header>
      <ol className="stays">
        {stays.map(({ hotel: stay, days }, i) => {
          const open = picked === i;
          const far = spots.flatMap((spot, n) => (spot.far ? [`${n + 1}번`] : [])).join(", ");
          return (
            <li key={days} className={`wall-${stay.wall}`}>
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
                        {drawnCities ? (
                          <b>{spot.name}</b>
                        ) : (
                          <button type="button" aria-pressed={focus === n} onClick={() => setFocus(focus === n ? null : n)}>
                            <i>{n + 1}</i>
                            <b>{spot.name}</b>
                          </button>
                        )}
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
      <div
        className="map"
        onClick={({ target }) => {
          // 직접 그린 지도의 번호 버튼
          const button = (target as Element).closest<HTMLElement>("[data-stay]");
          if (button) pick(Number(button.dataset.stay));
        }}
      >
        {drawn && picked === null ? drawn : drawnCities && picked !== null ? <Fragment key={picked}>{drawnCities[picked]}</Fragment> : GOOGLE_KEY ? <GoogleCityMap apiKey={GOOGLE_KEY} {...map} /> : <CityMap {...map} />}
        {hotel && (
          <button type="button" className="whole" onClick={() => pick(null)}>
            전체 지도
          </button>
        )}
      </div>
    </section>
  );
}
