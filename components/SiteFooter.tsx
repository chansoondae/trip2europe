import { businessInfo, contactHref, site } from "@/lib/site";

/** 모든 페이지의 하단 정보와 고정 문의 버튼 */
export default function SiteFooter() {
  return (
    <>
      <footer>
        <b>{site.name}</b>
        <p>{businessInfo}</p>
        <p>
          {site.address} · <a href={`tel:${site.phone}`}>{site.phone}</a> ·{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </footer>

      <a className="kakao" href={contactHref} target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 3.5C6.5 3.5 2 7 2 11.300c0 2.800 1.900 5.200 4.700 6.600l-.9 3.300c-.1.400.3.700.6.500l3.900-2.600c.6.100 1.100.1 1.700.1 5.500 0 10-3.500 10-7.900S17.500 3.500 12 3.500Z"
          />
        </svg>
        <span>카카오톡 문의</span>
      </a>
    </>
  );
}
