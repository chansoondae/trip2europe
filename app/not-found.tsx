import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `페이지를 찾을 수 없습니다, ${site.name}` };

export default function NotFound() {
  return (
    <>
      <SiteHeader sections={[]} />
      <main className="missing">
        <h1>페이지를 찾을 수 없습니다</h1>
        <p>주소가 바뀌었거나 잘못 입력되었습니다. 일정은 첫 화면에서 볼 수 있습니다.</p>
        <Link className="button solid" href="/">
          첫 화면으로 가기
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
