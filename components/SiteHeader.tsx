import Link from "next/link";
import { site } from "@/lib/site";

type Props = {
  /** 지금 페이지 안에서 이동하는 메뉴 */
  sections: { href: string; label: string }[];
};

export default function SiteHeader({ sections }: Props) {
  return (
    <header className="top">
      <Link href="/" className="brand">
        {site.name}
      </Link>
      {sections.length > 0 && (
        <nav className="sections" aria-label="이 페이지 메뉴">
          {sections.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
