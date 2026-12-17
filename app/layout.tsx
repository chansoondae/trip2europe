import type { Metadata } from "next";
import { Hahmlet, IBM_Plex_Sans_KR } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = Hahmlet({ variable: "--display", weight: ["600"], preload: false });
const body = IBM_Plex_Sans_KR({ variable: "--body", weight: ["400", "600"], preload: false });

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: `${site.name} 유럽 여행, 파리·로마 7박 9일`,
  description: "파리와 로마를 잇는 유럽 여행. 매주 수요일에 출발해 인터라켄, 밀라노, 피렌체에도 묵는 7박 9일 일정과 호텔 위치를 안내합니다.",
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
