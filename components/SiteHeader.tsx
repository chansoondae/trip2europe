import Link from "next/link";
import { site } from "@/lib/site";

/** 새 페이지를 만들면 여기에 한 줄 더한다. */
const pages = [
  { href: "/", label: "서유럽 8박 10일" },
  { href: "/plan-b", label: "파리·로마 7박 9일" },
] as const;

type Props = {
  current: (typeof pages)[number]["href"];
  /** 지금 페이지 안에서 이동하는 메뉴 */
  sections: { href: string; label: string }[];
};

export default function SiteHeader({ current, sections }: Props) {
  return (
    <header className="top">
      <Link href="/" className="brand">
        {site.name}
      </Link>
      <nav className="pages" aria-label="여행 상품">
        {pages.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={href === current ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <nav className="sections" aria-label="이 페이지 메뉴">
        {sections.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
