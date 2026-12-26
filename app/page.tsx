import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Guide from "@/components/Guide";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { trips } from "@/data/trips";
import { site } from "@/lib/site";
import { homeJsonLd } from "@/lib/structured-data";

const title = "아트프렌즈 유럽여행 2027 | 스페인·프랑스·스위스·이탈리아 아트 투어";
const description = "미술관과 알프스를 함께 걷는 아트프렌즈 유럽여행. 1월 네덜란드·벨기에·프랑스, 2월 런던·파리, 4월 스페인, 5월 프랑스·스위스·이탈리아, 6월 스위스·독일, 7월 스위스 일정과 요금을 한눈에 비교해 보세요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR", url: "/", title, description },
};

/** 첫 화면. 여행을 달 순서로 고른다. */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeJsonLd() }} />
      <SiteHeader sections={[{ href: "#trips", label: "여행" }, { href: "#guide", label: "가이드" }]} />
      <main>
        <section className="intro">
          <h1>
            그림을 보러 떠나는 <em>2027년 유럽여행</em>
          </h1>
          <p>미술 여행 모임 아트프렌즈가 떠나는 유럽 여행입니다. 가고 싶은 달을 골라 일정을 살펴보세요.</p>
        </section>

        <ol id="trips" className="trips">
          {trips.map(({ href, month, title, nights, text, dates, price, status, image, alt, focus, caption, extras }, i) => (
            <li key={href}>
              <p className="month">
                {month}
                <span>월</span>
              </p>
              <figure>
                <Image src={image} alt={alt} preload={i === 0} sizes="(max-width: 900px) 100vw, 44vw" placeholder="blur" style={{ objectPosition: focus }} />
                <figcaption>{caption}</figcaption>
              </figure>
              <div>
                <p className={status === "모집 중" ? "status open" : "status"}>{status}</p>
                <h2>
                  <Link href={href}>{title}</Link>
                </h2>
                <p>{text}</p>
                <dl>
                  <div>
                    <dt>출발</dt>
                    <dd>{dates.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>기간</dt>
                    <dd>{nights}</dd>
                  </div>
                  <div>
                    <dt>성인 1인</dt>
                    <dd>{price}</dd>
                  </div>
                </dl>
                <span className="more" aria-hidden="true">
                  일정 보기
                </span>
                {/* 미술사 쪽 스타일이 이 페이지와 섞이지 않게 새로 연다 */}
                {extras?.map(({ href, label }) => (
                  <a key={href} className="more" href={href}>
                    {label}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <Guide text="스위스 여행 카페 스위스프렌즈와 미술 여행 모임 아트프렌즈를 운영합니다. 여행 가이드로 시작해 지금은 아트 투어를 직접 기획하고 인솔합니다." />
      </main>
      <SiteFooter />
    </>
  );
}
