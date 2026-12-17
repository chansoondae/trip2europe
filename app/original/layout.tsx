import type { Metadata } from "next";

/** 메뉴에 없고 주소로만 여는 페이지라 검색에는 나오지 않게 한다. */
export const metadata: Metadata = { robots: { index: false } };

export default function OriginalLayout({ children }: LayoutProps<"/original">) {
  return children;
}
