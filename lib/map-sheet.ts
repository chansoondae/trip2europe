/** 직접 그린 스위스 지도의 좌표. 지도는 가로세로 1000칸이고 바탕 그림은 사방으로 더 넓다. */
export type Point = [number, number];
const mercator = ([lat, lng]: Point): Point => [(lng + 180) / 360, (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2];

/** 위도와 경도를 지도의 칸으로 바꾼다. span은 1000칸이 덮는 메르카토르 너비(세계 = 1)다. */
export function projector(center: Point, span: number) {
  const [cx, cy] = mercator(center);
  // 서버와 브라우저의 소수점 끝자리가 달라지지 않게 반올림한다.
  return (at: Point): Point => {
    const [x, y] = mercator(at);
    return [Math.round((500 + ((x - cx) / span) * 1000) * 10) / 10, Math.round((500 + ((y - cy) / span) * 1000) * 10) / 10];
  };
}

/** 가로 km를 메르카토르 너비로 바꾼다. */
export const spanOf = (km: number, lat: number) => (km * 1000) / (40075016 * Math.cos((lat * Math.PI) / 180));

export const place = ([x, y]: Point) => ({ left: `${x / 10}%`, top: `${y / 10}%` });
