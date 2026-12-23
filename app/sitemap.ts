import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** 검색에 알릴 페이지. 메뉴에 없고 주소로만 여는 /swiss, /swissart는 넣지 않는다. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, { url: `${site.url}/spain` }, { url: `${site.url}/benelux` }];
}
