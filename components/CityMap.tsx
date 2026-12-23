"use client";

import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";
import { useEffect, useRef } from "react";
import type { Spot } from "@/data/plan-b";

/** numbered: 번호 핀이 함께 있는 도시. 좁은 화면에서는 이름표를 숨긴다. */
export type Mark = Spot & { numbered?: boolean };
/** label: 순서 대신 핀에 적을 글자 */
export type Pin = Spot & { label?: string };
export type CityMapProps = {
  label: string;
  /** 시내 중심과 관광지. 주황색 점으로 표시한다. */
  marks: Mark[];
  spots: Pin[];
  /** 가까이 볼 호텔의 순서. 비우면 시내 중심과 멀지 않은 호텔을 모두 보여 준다. */
  focus: number | null;
  /** 이동 순서대로 이은 선 */
  path?: [number, number][];
};

const CLOSE_UP = 16;

/** 시내 중심과 예정 호텔을 번호 핀으로 표시한다. 구글 지도 키가 없을 때 쓰는 오픈스트리트맵 지도다. */
export default function CityMap({ label, marks, spots, focus, path }: CityMapProps) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap>(null);
  const view = useRef<() => void>(() => {});

  useEffect(() => {
    view.current = () => {
      if (focus === null) map.current?.fitBounds([...marks, ...spots.filter(({ far }) => !far)].map(({ at }) => at), { padding: [56, 56], maxZoom: CLOSE_UP });
      else map.current?.setView(spots[focus].at, CLOSE_UP);
    };
    view.current();
  }, [marks, spots, focus]);

  useEffect(() => {
    let gone = false;
    import("leaflet").then(({ default: L }) => {
      if (gone || !box.current) return;
      // 페이지를 넘기다 지도에 걸리지 않게 휠 확대와 한 손가락 끌기를 끈다.
      const made = L.map(box.current, { scrollWheelZoom: false, dragging: !L.Browser.mobile, zoomControl: false });
      L.control.zoom({ position: "bottomleft" }).addTo(made);
      map.current = made;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(made);
      if (path) L.polyline(path, { color: "#126f90", weight: 3, opacity: 0.75 }).addTo(made);
      marks.forEach((mark) => {
        L.marker(mark.at, { icon: L.divIcon({ className: "pin center", iconSize: [16, 16] }), alt: mark.name, zIndexOffset: -500 })
          .bindTooltip(mark.name, { permanent: true, direction: "bottom", offset: [0, 8], className: mark.numbered ? "numbered" : "" })
          .addTo(made);
      });
      spots.forEach((spot, i) => {
        L.marker(spot.at, {
          icon: L.divIcon({ className: "pin", html: spot.label ?? String(i + 1), iconSize: [Math.max(30, 14 + 7 * (spot.label?.length ?? 0)), 30] }),
          alt: spot.name,
          // 겹치면 앞 번호가 위로 온다.
          zIndexOffset: (spots.length - i) * 1000,
        })
          .bindTooltip(spot.name, { direction: "top", offset: [0, -14] })
          .addTo(made);
      });
      view.current();
    });
    return () => {
      gone = true;
      map.current?.remove();
      map.current = null;
    };
  }, [marks, spots, path]);

  return <div ref={box} className="citymap" role="region" aria-label={label} />;
}
