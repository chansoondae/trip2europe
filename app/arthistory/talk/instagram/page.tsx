import type { Metadata } from "next";
import Reel from "@/components/talk/Reel";
import "./reel.css";

export const metadata: Metadata = { title: "유럽 아트 투어 미리 보기 | 1분 릴스", robots: { index: false, follow: false } };

export default function InstagramPage() {
  return <Reel />;
}
