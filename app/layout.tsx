import type { Metadata } from "next";
import { Hahmlet, IBM_Plex_Sans_KR } from "next/font/google";
import Analytics from "@/components/Analytics";
import { site } from "@/lib/site";
import "./globals.css";

const display = Hahmlet({ variable: "--display", weight: ["600"], preload: false });
const body = IBM_Plex_Sans_KR({ variable: "--body", weight: ["400", "600"], preload: false });

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: `극가성비 유럽여행 8박 10일 | ${site.name}`,
  description: "🇫🇷 프랑스 🇨🇭 스위스 🇮🇹 이탈리아 3개국 8박 10일. 파리, 융프라우, 베네치아, 피렌체, 바티칸까지 아트프렌즈와 함께합니다.",
  // 공유 제목과 설명은 각 페이지의 title, description을 그대로 쓰고, 이미지는 opengraph-image.jpg를 쓴다.
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
