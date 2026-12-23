"use client";

import { useEffect, useRef, useState } from "react";
import type { CityMapProps } from "@/components/CityMap";

const CLOSE_UP = 16;
const COLORS = { hotel: "#126f90", mark: "#fb8500", ink: "#0b2533" };
const toLatLng = ([lat, lng]: [number, number]) => ({ lat, lng });

let loading: Promise<unknown> | undefined;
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
  }).then(() => Promise.all([google.maps.importLibrary("maps"), google.maps.importLibrary("marker"), google.maps.importLibrary("core")]));
  return loading;
}

const pin = (color: string, scale: number, labelOrigin?: google.maps.Point): google.maps.Symbol => ({
  path: google.maps.SymbolPath.CIRCLE,
  scale,
  fillColor: color,
  fillOpacity: 1,
  strokeColor: "#fff",
  strokeWeight: 2,
  labelOrigin,
});

/**
 * 시내 중심과 예정 호텔을 번호 핀으로 표시한 구글 지도.
 * 구글은 지도를 새로 열 때마다 요금을 세므로, 화면에 가까워질 때 한 번만 열고 도시를 바꿔도 같은 지도를 쓴다.
 */
export default function GoogleCityMap({ apiKey, label, marks, spots, focus, path }: CityMapProps & { apiKey: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);

  useEffect(() => {
    const target = box.current;
    if (!target) return;
    let gone = false;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watcher.disconnect();
        loadGoogle(apiKey)
          .then(() => {
            if (gone) return;
            setMap(
              new google.maps.Map(target, {
                // 페이지를 넘기다 지도에 걸리지 않게 한 손가락 끌기와 휠 확대를 막는다.
                gestureHandling: "cooperative",
                mapTypeControl: false,
                // 오른쪽 아래에는 카카오톡 버튼이 있다.
                cameraControlOptions: { position: google.maps.ControlPosition.LEFT_BOTTOM },
                streetViewControl: false,
              }),
            );
          })
          .catch((error: unknown) => console.error(error));
      },
      { rootMargin: "600px" },
    );
    watcher.observe(target);
    return () => {
      gone = true;
      watcher.disconnect();
    };
  }, [apiKey]);

  useEffect(() => {
    if (!map) return;
    const markers = [
      ...marks.map(
        (mark) =>
          new google.maps.Marker({
            map,
            position: toLatLng(mark.at),
            title: mark.name,
            icon: pin(COLORS.mark, 8, new google.maps.Point(0, 3)),
            label: { className: mark.numbered ? "mark numbered" : "mark", text: mark.name, color: COLORS.ink, fontSize: "14px", fontWeight: "600" },
            zIndex: 0,
          }),
      ),
      ...spots.map(
        (spot, i) =>
          new google.maps.Marker({
            map,
            position: toLatLng(spot.at),
            title: spot.name,
            icon: pin(COLORS.hotel, !spot.label || spot.label.length < 2 ? 14 : spot.label.length > 3 ? 20 : 17),
            label: { text: spot.label ?? String(i + 1), color: "#fff", fontSize: (spot.label?.length ?? 0) > 3 ? "12px" : "14px", fontWeight: "600" },
            // 겹치면 앞 번호가 위로 온다.
            zIndex: spots.length - i,
          }),
      ),
    ];
    return () => markers.forEach((marker) => marker.setMap(null));
  }, [map, marks, spots]);

  useEffect(() => {
    if (!map || !path) return;
    const line = new google.maps.Polyline({
      map,
      path: path.map(toLatLng),
      strokeColor: COLORS.hotel,
      strokeOpacity: 0.75,
      strokeWeight: 3,
      // 가는 방향을 화살표로 보여 준다.
      icons: [{ icon: { path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW, scale: 2.6, strokeOpacity: 1, fillColor: COLORS.hotel, fillOpacity: 1 }, offset: "45px", repeat: "90px" }],
    });
    return () => line.setMap(null);
  }, [map, path]);

  useEffect(() => {
    if (!map) return;
    if (focus !== null) {
      map.setZoom(CLOSE_UP);
      map.setCenter(toLatLng(spots[focus].at));
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    [...marks, ...spots.filter(({ far }) => !far)].forEach(({ at }) => bounds.extend(toLatLng(at)));
    // 전체 경로는 위아래로 길어 여백을 줄이고 확대 단계를 잘게 나눠 화면에 꽉 차게 한다.
    map.setOptions({ isFractionalZoomEnabled: Boolean(path) });
    map.fitBounds(bounds, path ? { top: 24, right: 28, bottom: 54, left: 28 } : 64);
  }, [map, marks, spots, focus, path]);

  return <div ref={box} className="citymap" role="region" aria-label={label} />;
}
