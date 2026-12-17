import type { NextConfig } from "next";

// Cache Components는 켜지 않는다. 이전 출발일 페이지가 숨은 채 DOM에 남아
// #day-3 같은 일자 링크의 id가 겹친다. 모든 페이지가 정적이라 필요하지도 않다.
const nextConfig: NextConfig = {};

export default nextConfig;
