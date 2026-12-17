"use client";

import { useEffect, useRef } from "react";
import type { CityMapProps } from "@/components/CityMap";

const CLOSE_UP = 16;
const COLORS = { hotel: "#126f90", center: "#fb8500", ink: "#0b2533" };

let loading: Promise<void> | undefined;
/** 구글 지도 코드를 한 번만 불러온다. */
function loadGoogle(key: string) {
  loading ??= new Promise<void>((resolve, reject) => {
    Object.assign(window, { onGoogleMaps: () => resolve() });
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&language=ko&loading=async&callback=onGoogleMaps`;
    script.async = true;
    script.onerror = () => {
      loading = undefined;
      reject(new Error("구글 지도를 불러오지 못했습니다."));
    };
    document.head.append(script);
  });
  return loading;
}

/** 시내 중심과 예정 호텔을 번호 핀으로 표시한 구글 지도 */
export default function GoogleCityMap({ apiKey, label, marks, spots, focus }: CityMapProps & { apiKey: string }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map>(null);
  const view = useRef<() => void>(() => {});

  useEffect(() => {
    view.current = () => {
      if (!map.current) return;
      const toLatLng = ([lat, lng]: [number, number]) => ({ lat, lng });
      if (focus !== null) {
        map.current.setZoom(CLOSE_UP);
        map.current.setCenter(toLatLng(spots[focus].at));
        return;
      }
      const bounds = new google.maps.LatLngBounds();
      [...marks, ...spots.filter(({ far }) => !far)].forEach(({ at }) => bounds.extend(toLatLng(at)));
      map.current.fitBounds(bounds, 56);
    };
    view.current();
  }, [marks, spots, focus]);

  useEffect(() => {
    let gone = false;
    const markers: google.maps.Marker[] = [];
    loadGoogle(apiKey)
      .then(() => Promise.all([google.maps.importLibrary("maps"), google.maps.importLibrary("marker"), google.maps.importLibrary("core")]))
      .then(() => {
        if (gone || !box.current) return;
        const made = new google.maps.Map(box.current, {
          // 페이지를 넘기다 지도에 걸리지 않게 한 손가락 끌기와 휠 확대를 막는다.
          gestureHandling: "cooperative",
          mapTypeControl: false,
          streetViewControl: false,
        });
        map.current = made;
        const pin = (color: string, scale: number, labelOrigin?: google.maps.Point): google.maps.Symbol => ({
          path: google.maps.SymbolPath.CIRCLE,
          scale,
          fillColor: color,
          fillOpacity: 1,
          strokeColor: "#fff",
          strokeWeight: 2,
          labelOrigin,
        });
        marks.forEach((mark) => {
          markers.push(
            new google.maps.Marker({
              map: made,
              position: { lat: mark.at[0], lng: mark.at[1] },
              title: mark.name,
              icon: pin(COLORS.center, 8, new google.maps.Point(0, 3)),
              label: { className: "mark", text: mark.name, color: COLORS.ink, fontSize: "14px", fontWeight: "600" },
              zIndex: 0,
            }),
          );
        });
        spots.forEach((spot, i) => {
          markers.push(
            new google.maps.Marker({
              map: made,
              position: { lat: spot.at[0], lng: spot.at[1] },
              title: spot.name,
              icon: pin(COLORS.hotel, 14),
              label: { text: String(i + 1), color: "#fff", fontSize: "14px", fontWeight: "600" },
              // 겹치면 앞 번호가 위로 온다.
              zIndex: spots.length - i,
            }),
          );
        });
        view.current();
      })
      .catch((error: unknown) => console.error(error));
    return () => {
      gone = true;
      markers.forEach((marker) => marker.setMap(null));
      map.current = null;
    };
  }, [apiKey, marks, spots]);

  return <div ref={box} className="citymap" role="region" aria-label={label} />;
}
