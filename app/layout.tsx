import type { Metadata } from "next";
import { Hahmlet, IBM_Plex_Sans_KR } from "next/font/google";
import { site } from "@/lib/site";
import { tours } from "@/lib/tour";
import "./globals.css";

const display = Hahmlet({ variable: "--display", weight: ["600"], preload: false });
const body = IBM_Plex_Sans_KR({ variable: "--body", weight: ["400", "600"], preload: false });

const tour = tours[0];

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: `${site.name} 유럽 여행, 서유럽 ${tour.nights}`,
  description: `그림 속 도시를 걷는 유럽 여행. 파리, 인터라켄, 밀라노, 베네치아, 피렌체, 로마를 여행하는 ${tour.nights} 일정과 요금을 안내합니다.`,
  // 공유 제목과 설명은 각 페이지의 title, description을 그대로 쓰고, 이미지는 opengraph-image.jpg를 쓴다.
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
