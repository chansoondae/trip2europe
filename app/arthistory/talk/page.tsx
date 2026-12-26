import type { Metadata } from "next";
import { Talk } from "@/components/talk/Talk";
import { site } from "@/lib/site";
import { readTalk } from "@/lib/talk";
import "./talk.css";

const title = "조토에서 호크니까지, 30분에 보는 서양미술사 700년";
const description = "모나리자는 왜 웃는 듯 마는 듯할까? 런던·파리 미술관에 걸린 명화로 서양미술사 700년을 30분 만에 듣는 강연입니다. 목소리와 자막, 움직이는 그림으로 미술이 처음인 분도 편하게 보실 수 있습니다.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/arthistory/talk" },
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR", url: "/arthistory/talk", title, description },
};

export default function TalkPage() {
  return <Talk speech={readTalk()} />;
}
