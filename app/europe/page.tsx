import type { Metadata } from "next";
import Image from "next/image";
import Countries from "@/components/Countries";
import DayNav from "@/components/DayNav";
import DaySection from "@/components/DaySection";
import Faq from "@/components/Faq";
import Fees from "@/components/Fees";
import Guide from "@/components/Guide";
import Overview from "@/components/Overview";
import PlanTabs from "@/components/PlanTabs";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Videos from "@/components/Videos";
import { departures, type PlanB, price } from "@/data/plan-b";
import { findArt, hero } from "@/lib/art";
import { site, trips } from "@/lib/site";
import { europeJsonLd } from "@/lib/structured-data";
import { won } from "@/lib/tour";

/** "5월 15일(토)" → "5/15(토)" */
const short = (date: string) => date.replace(/(\d+)월 (\d+)일/, "$1/$2");

const title = "극가성비 유럽여행 8박 10일 | 프랑스·스위스·이탈리아 서유럽 패키지";
const description = `파리, 융프라우, 베네치아, 피렌체, 로마 바티칸 가이드 투어를 한 번에. 성인 ${won(price.adult)}, 루브르·오르세·바티칸 입장료와 융프라우 VIP 패스 포함. 2027년 ${departures.map(({ start }) => short(start)).join(", ")} 출발.`;

export const metadata: Metadata = {
  title,
  description,
  // ?date=로 고른 주소도 검색에서는 이 페이지 하나로 모은다.
  alternates: { canonical: "/europe" },
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR", url: "/europe", title, description },
};

function Content({ plan }: { plan: PlanB }) {
  const nav = plan.days.map(({ day, art }) => ({
    day: day.day,
    date: day.date,
    // 도하는 갈아타기만 한다.
    city: day.cities.filter((city) => city !== "도하").at(-1) ?? "",
    wall: art ? findArt(art)?.wall : undefined,
  }));
  return (
    <>
      <Overview plan={plan} />
      <div id="days">
        <DayNav days={nav} />
        {plan.days.map(({ day, plan, art }) => (
          <DaySection key={day.day} day={day} plan={plan} art={art ? findArt(art) : undefined} />
        ))}
      </div>
      <Fees plan={plan} />
    </>
  );
}

/** 파리·로마 8박 10일 */
export default function EuropePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: europeJsonLd({ name: title, description }) }} />
      <SiteHeader sections={[{ href: "#days", label: "일정" }, { href: "#fees", label: "포함" }, { href: "#guide", label: "가이드" }, { href: "#videos", label: "영상" }, { href: "#ready", label: "안내" }]} />
      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>
              <em>극가성비</em> 유럽여행{" "}
              <br />
              8박 <em>10일</em>
            </h1>
            <p>파리와 로마를 잇는 그림 속 도시를 걷습니다. 프랑스, 스위스, 이탈리아 3개국을 돌며, 2027년 5월 <em>토요일</em>에 두 번 출발합니다.</p>
            <dl>
              <div className="dates">
                <dt>출발 일정</dt>
                {departures.map(({ id, round, start, back }) => (
                  <dd key={id}>
                    {round} {short(start)} ~ {short(back)}
                  </dd>
                ))}
              </div>
              <div>
                <dt>성인 1인</dt>
                <dd>{won(price.adult)}</dd>
              </div>
              <div>
                <dt>싱글차지</dt>
                <dd>{won(price.single)}</dd>
              </div>
            </dl>
            <div className="actions">
              <a className="button solid" href="#days">
                일정 보기
              </a>
              <PrintButton />
            </div>
          </div>
          <figure>
            <Image src={hero.image} alt={hero.alt} preload sizes="(max-width: 900px) 100vw, 58vw" placeholder="blur" />
            <figcaption>
              {hero.artist}, {hero.title}, {hero.year}
            </figcaption>
          </figure>
        </section>
        <PlanTabs
          plans={departures.map((departure) => ({
            id: departure.id,
            round: departure.round,
            start: departure.start,
            title: departure.title,
            content: <Content plan={departure} />,
          }))}
        />
        <Countries />
        <Guide
          text="스위스 여행 카페 스위스프렌즈와 미술 여행 모임 아트프렌즈를 운영합니다. 스위스에 머무는 이틀 밤을 알차게 쓰도록 일정을 직접 다시 짰고, 융프라우 투어도 직접 안내합니다."
          note="1차와 2차 모두 차가운순대가 인솔합니다."
        />
        <Videos />
        <Faq />
        <section id="ready" className="ready">
          <h2>함께 알아 두세요</h2>
          <ul>
            <li>
              비행기가 토요일 새벽에 떠나므로 <b>전날인 금요일 밤 11시까지</b> 인천공항 제1여객터미널로 오셔야 합니다. {departures.map(({ round, meeting }) => `${round} ${meeting}`).join(", ")}입니다.
            </li>
            <li>카타르항공을 타고 도하에서 갈아타며, 월요일 오후에 인천에 도착합니다.</li>
            <li>항공 시각은 예정이며 바뀔 수 있습니다.</li>
          </ul>
          <ul>
            <li>여권 만료일이 6개월 이상 남아 있어야 합니다.</li>
            <li>항공, 호텔, 관광 순서는 현지 사정에 따라 바뀔 수 있습니다.</li>
          </ul>
        </section>
      </main>
      <SiteFooter cafePost={`${site.cafe}/122819`} others={[trips.spain, trips.benelux]} />
    </>
  );
}
