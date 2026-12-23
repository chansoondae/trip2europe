import type { NextConfig } from "next";

// Cache Components는 켜지 않는다. 이전 출발일 페이지가 숨은 채 DOM에 남아
// #day-3 같은 일자 링크의 id가 겹친다. 모든 페이지가 정적이라 필요하지도 않다.
const nextConfig: NextConfig = {
  // 예전 주소로 공유한 링크가 끊기지 않게 새 주소로 보낸다.
  redirects: async () => [
    // 5월 여행이 첫 화면이던 때 공유한 출발일 주소. ?date=는 그대로 따라간다.
    { source: "/", has: [{ type: "query", key: "date" }], destination: "/europe", permanent: false },
    { source: "/plan-b", destination: "/europe", permanent: false },
    { source: "/:date(\\d{4}-\\d{2}-\\d{2})", destination: "/europe", permanent: false },
    { source: "/original/:path*", destination: "/europe", permanent: false },
  ],
};

export default nextConfig;
