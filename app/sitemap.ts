import type { MetadataRoute } from "next";
import { trips } from "@/data/trips";
import { site } from "@/lib/site";

/** 검색에 알릴 페이지. 첫 화면과 거기에 소개한 여행, 미술사와 강연, 읽는 미술사 페이지다. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...trips.map(({ href }) => ({ url: `${site.url}${href}` })), { url: `${site.url}/arthistory` }, { url: `${site.url}/arthistory/talk` }, { url: `${site.url}/arthistory/story` }];
}
