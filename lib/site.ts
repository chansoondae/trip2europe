/** 아트프렌즈 사이트 설정. 사업자 정보와 연락처는 여기서 고친다. */
export const site = {
  name: "아트프렌즈",
  /** 공개할 주소(예: https://example.com). 카카오톡 미리보기 이미지가 이 주소로 연결되므로 공개 전에 꼭 채운다. */
  url: "https://europearttour.com",
  company: "(주) 몽트래블",
  ceo: "서찬수",
  businessNumber: "584-88-00262",
  mailOrderNumber: "제 2016-서울서초-0090 호",
  tourismNumber: "제 2016-000003호",
  address: "서울시 서초구 사임당로28 나이스빌딩 5층 578호",
  phone: "070-7918-3582",
  email: "info@mongtravel.net",
  /** 구글 태그 관리자 컨테이너 ID */
  gtm: "GTM-TVBR7WCQ",
  /** 그 안에 연결된 구글 애널리틱스 측정 ID */
  ga: "G-NB6PBCVSM5",
  kakao: "https://pf.kakao.com/_gIxlNb/chat",
  /** 아트프렌즈 네이버 카페 */
  cafe: "https://cafe.naver.com/amateurmagician",
};

/** 문의 버튼이 여는 주소 */
export const contactHref = site.kakao;

export const businessInfo = [
  site.company,
  `대표이사 ${site.ceo}`,
  `사업자등록번호 ${site.businessNumber}`,
  `통신판매업 신고번호 ${site.mailOrderNumber}`,
  `관광사업자 등록번호 ${site.tourismNumber}`,
].join(" · ");
