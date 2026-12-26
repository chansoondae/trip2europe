import type { ReactNode } from "react";
import OtherTrips from "@/components/OtherTrips";
import { businessInfo, contactHref, site } from "@/lib/site";

type Props = {
  /** 이 여행을 소개한 카페 글. 없으면 카페 첫 화면을 연다. */
  cafePost?: string;
  /** 지금 보는 여행의 주소. 넣으면 나머지 여행을 하단에 소개한다. */
  current?: string;
  /** 문의 버튼 자리에 대신 놓을 버튼 */
  action?: ReactNode;
};

/** 모든 페이지의 하단 정보와 고정 문의 버튼. 버튼을 누르면 카카오톡과 네이버 카페를 고르는 창이 열린다. */
export default function SiteFooter({ cafePost, current, action }: Props) {
  return (
    <>
      {current && <OtherTrips current={current} />}
      <footer>
        <b>{site.name}</b>
        <p>{businessInfo}</p>
        <p>
          {site.address} · <a href={`tel:${site.phone}`}>{site.phone}</a> ·{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </footer>

      {action ?? (
        <>
          <button type="button" className="kakao" popoverTarget="contact">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 3.5C6.5 3.5 2 7 2 11.300c0 2.800 1.900 5.200 4.700 6.600l-.9 3.300c-.1.400.3.700.6.500l3.900-2.600c.6.100 1.100.1 1.700.1 5.500 0 10-3.500 10-7.900S17.500 3.500 12 3.500Z"
              />
            </svg>
            <span>문의하기</span>
          </button>
          <div id="contact" className="contact" popover="auto">
            <a className="talk" href={contactHref} target="_blank" rel="noopener">
              <b>카카오톡 문의</b>
              <span>궁금한 점을 바로 물어보세요</span>
            </a>
            <a className="cafe" href={cafePost ?? site.cafe} target="_blank" rel="noopener">
              <b>아트프렌즈 네이버 카페</b>
              <span>{cafePost ? "여행 소개 글과 댓글 보기" : "카페 둘러보기"}</span>
            </a>
          </div>
        </>
      )}
    </>
  );
}
