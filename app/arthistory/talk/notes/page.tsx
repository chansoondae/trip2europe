import type { Metadata } from "next";
import { Notes } from "@/components/talk/Talk";
import { readTalk } from "@/lib/talk";
import "../talk.css";

export const metadata: Metadata = { title: "발표자 화면 | 30분 미술사", robots: { index: false, follow: false } };

export default function NotesPage() {
  return <Notes speech={readTalk()} />;
}
