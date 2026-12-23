import Script from "next/script";
import { site } from "@/lib/site";

/**
 * 구글 태그 관리자. 구글 애널리틱스는 이 컨테이너 안에 연결되어 있어 코드에 따로 넣지 않는다.
 * 카카오톡 문의, 유튜브, 카페처럼 밖으로 나가는 링크 클릭은 애널리틱스의 "향상된 측정"이 기록한다.
 * 개발 중인 화면(npm run dev)은 세지 않는다.
 */
export default function Analytics() {
  if (process.env.NODE_ENV !== "production") return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtm}');`}
    </Script>
  );
}
