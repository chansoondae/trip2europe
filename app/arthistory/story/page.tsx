import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { eras, museums, type Museum } from "@/data/arthistory";
import { arts, type Art } from "@/data/talk";
import { site } from "@/lib/site";
import { readStory } from "@/lib/story";
import "./story.css";

const title = "읽는 서양미술사 700년, 모나리자의 미소부터 뒤샹의 변기까지";
const description = "모나리자는 왜 웃는 듯 마는 듯할까? 홀바인의 대사들에는 왜 해골이 있을까? 런던과 파리의 미술관에서 만나는 명화로, 조토에서 호크니까지 서양미술사를 질문과 답으로 쉽게 풀었습니다.";
const url = `${site.url}/arthistory/story`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/arthistory/story" },
  openGraph: { type: "article", siteName: site.name, locale: "ko_KR", url: "/arthistory/story", title, description, images: "/arthistory/talk/opengraph-image.jpg" },
};

const film = (at: number) => `https://www.youtube.com/watch?v=1b5hz6XGBSM&t=${at}s`;
const clock = (at: number) => `${Math.floor(at / 60)}:${String(at % 60).padStart(2, "0")}`;
const placeOf = ({ at }: Art) => (at ? `${museums[at].city} ${museums[at].name}` : "");

const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  image: `${site.url}/arthistory/talk/opengraph-image.jpg`,
  datePublished: "2026-12-26",
  inLanguage: "ko",
  mainEntityOfPage: url,
  author: { "@type": "Person", name: "차가운순대", jobTitle: "아트프렌즈 여행 가이드" },
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

/** 이 글에 나온 그림을 미술관별로 */
function Where() {
  const list = Object.values(arts) as Art[];
  return (
    <dl className="where">
      {(Object.keys(museums) as Museum[])
        .map((key) => ({ ...museums[key], key, works: list.filter(({ at }) => at === key) }))
        .filter(({ works }) => works.length)
        .map(({ key, city, name, works }) => (
          <div key={key}>
            <dt>
              {city} {name}
            </dt>
            <dd>{works.map(({ by, title }) => `${by}, ${title}`).join(" / ")}</dd>
          </div>
        ))}
    </dl>
  );
}

export default function StoryPage() {
  const chapters = readStory();
  return (
    <>
      <SiteHeader sections={[]} />
      <main className="story">
        <header className="story-head">
          <h1>읽는 서양미술사 700년</h1>
          <p>조토에서 호크니까지, 런던과 파리의 미술관에서 만나는 그림을 질문과 답으로 풀었습니다. 가이드 차가운순대의 30분 강연을 글로 옮겼습니다.</p>
          <p className="ways">
            <a href="/arthistory/talk">목소리로 듣기</a>
            <Link href="/arthistory">계보도로 보기</Link>
          </p>
          <nav aria-label="차례">
            <ol>
              {chapters.map(({ title, items }) => (
                <li key={title}>
                  <b>{title}</b>
                  {items.map(({ id, question }) => (
                    <a key={id} href={`#${id}`}>
                      {question}
                    </a>
                  ))}
                </li>
              ))}
            </ol>
          </nav>
        </header>
        <article>
          {chapters.map(({ title, era, items }) => {
            const { wall, ink } = eras.find(({ id }) => id === era)!;
            return (
              <section key={title} style={{ "--wall": wall, "--on-wall": ink } as CSSProperties}>
                <h2>{title}</h2>
                {items.map(({ id, question, text, art: key, aside, at }) => {
                  const art: Art | undefined = key && arts[key];
                  return (
                    <div key={id} id={id} className="question" data-plain={!art || undefined}>
                      {art && (
                        <figure>
                          <Image src={art.src} width={art.width} height={art.height} alt={`${art.by}의 ${art.title}`} sizes="(max-width: 860px) 100vw, 42vw" />
                          <figcaption>
                            <b>{art.title}</b> {[art.by, art.year, placeOf(art)].filter(Boolean).join(", ")}
                          </figcaption>
                        </figure>
                      )}
                      <div className="words">
                        <h3>{question}</h3>
                        {text.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                        {id === "where" && <Where />}
                        {aside && (
                          <figure className="aside">
                            <Image src={aside.src} width={aside.width} height={aside.height} alt={aside.title} sizes="220px" />
                            <figcaption>
                              {aside.title}
                              {aside.credit && <small>{aside.credit}</small>}
                            </figcaption>
                          </figure>
                        )}
                        <a className="watch" href={film(at)} target="_blank" rel="noopener">
                          이 부분 영상으로 보기 {clock(at)}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </section>
            );
          })}
        </article>
        <section className="go" aria-labelledby="go-title">
          <h2 id="go-title">이제 진짜 그림 앞에 서 볼까요?</h2>
          <p>런던과 파리의 미술관을 7박 9일 동안 함께 걷습니다.</p>
          <Link className="button solid" href="/londonparis">
            런던·파리 아트 투어 보기
          </Link>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      </main>
      <SiteFooter />
    </>
  );
}
