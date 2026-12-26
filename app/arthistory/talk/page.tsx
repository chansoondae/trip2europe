import type { Metadata } from "next";
import { Talk } from "@/components/talk/Talk";
import { readTalk } from "@/lib/talk";
import "./talk.css";

// 강연할 때만 쓰는 화면이라 검색에 내지 않는다
export const metadata: Metadata = { title: "조토에서 호크니까지, 30분 미술사", robots: { index: false, follow: false } };

export default function TalkPage() {
  return <Talk speech={readTalk()} />;
}
