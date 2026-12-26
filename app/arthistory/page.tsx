import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Crop from "@/components/Crop";
import HistoryLines, { type Edge, type Person } from "@/components/HistoryLines";
import Lecture from "@/components/Lecture";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { byId, chart, chartLines, eras, isArtist, museums, nodes, trunk, type Artist, type Museum, type Node, type Outside, type Relation, type Work } from "@/data/arthistory";
import credits from "@/data/arthistory-credits.json";
import { faces, images } from "@/data/arthistory-images";
import { site } from "@/lib/site";
import "./history.css";

const title = "🇬🇧 런던 🇫🇷 파리 아트 투어, 가야 하는 이유 한눈에 보기";
const description = "미술에 막 관심이 생겼다면 여기서 시작하세요. 모나리자, 해바라기, 수련까지 런던·파리 미술관에서 만나는 명화로 조토에서 호크니까지 서양미술사 700년을 한눈에 봅니다. 사조를 누르면 그 시대 작품으로 바로 갑니다.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/arthistory" },
  openGraph: { type: "website", siteName: site.name, locale: "ko_KR", url: "/arthistory", title, description },
};

/** 구글이 읽는 영상 정보 */
const video = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "조토에서 호크니까지, 서양미술사 700년을 30분에",
  description: "모나리자, 대사들, 그네, 만종, 해바라기, 우는 여인, 더 큰 첨벙까지, 런던과 파리의 미술관에서 만나는 그림으로 서양미술사 700년을 듣는 30분 강연입니다.",
  thumbnailUrl: ["https://i.ytimg.com/vi/1b5hz6XGBSM/maxresdefault.jpg"],
  uploadDate: "2026-12-26T03:51:01-08:00",
  duration: "PT29M31S",
  embedUrl: "https://www.youtube.com/embed/1b5hz6XGBSM",
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

const artists = nodes.filter(isArtist);
const wallOf = Object.fromEntries(eras.map((era) => [era.id, era]));
const small = ({ src, width, height }: { src: string; width: number; height: number }) => ({ src, width, height });
const picture = (work: Work) => ({ image: small(images[work.image]), title: work.title, year: work.by ? `${work.by} 그림, ${work.year}` : work.year, place: work.at && museums[work.at].name });

/** 스승과 제자를 부르는 말. 앞은 제자에게, 뒤는 스승에게 적는다 */
const SCHOOL = {
  sure: ["의 제자", "의 스승"],
  said: ["의 제자로 전해짐", "의 스승으로 전해짐"],
  shop: [" 공방의 수석 조수", "를 조수로 둔 공방 주인"],
} as const;

const edges: Edge[] = artists.flatMap(({ id, name, from = [] }) =>
  from.map(({ from: source, how, against, teacher, pair }) => ({
    from: source,
    to: id,
    how,
    against,
    school: teacher && `${name}, ${byId[source].name}${SCHOOL[teacher][0]}.`,
    always: trunk.includes(`${source}>${id}`),
    pictures: pair && [pair[0] && picture(pair[0]), pair[1] && picture(pair[1])],
  })),
);
const people: Record<string, Person> = Object.fromEntries(
  eras.flatMap(({ wall, ink, rows }) =>
    rows.flat(2).map((node) => [
      node.id,
      {
        name: node.name,
        wall,
        ink,
        text: node.text,
        picture: isArtist(node) ? picture(node.works[0]) : node.image && { image: small(images[node.image]), title: node.caption ?? node.name, year: "" },
      },
    ]),
  ),
);

type Tie = { id: string; other: string; relation: Relation };
/** 뒤에 이 사람을 이어받은 화가들 */
const heirs = (id: string): Tie[] => artists.flatMap(({ id: other, from = [] }) => from.filter((relation) => relation.from === id && !relation.against).map((relation) => ({ id: other, other, relation })));

const caption = ({ title, year, at }: Work) => [title, year, at && museums[at].name].filter(Boolean).join(", ");
const nameOf = (id: string) => byId[id].name;

/** 스승과 제자. 이름 바로 아래에 적어 가장 먼저 보이게 한다 */
function School({ node }: { node: Artist }) {
  const masters = (node.from ?? []).filter(({ teacher }) => teacher);
  const pupils = heirs(node.id).filter(({ relation }) => relation.teacher);
  if (!masters.length && !pupils.length) return null;
  return (
    <p className="school">
      {masters.map(({ from, teacher }) => (
        <a key={from} href={`#${from}`} data-pair={`${from}>${node.id}`}>
          <b>{nameOf(from)}</b>
          {SCHOOL[teacher!][0]}
        </a>
      ))}
      {pupils.map(({ other, relation }) => (
        <a key={other} href={`#${other}`} data-pair={`${node.id}>${other}`}>
          <b>{nameOf(other)}</b>
          {SCHOOL[relation.teacher!][1]}
        </a>
      ))}
    </p>
  );
}

/** 누르면 두 그림을 나란히 보여 주는 이름표 */
function Chip({ id, edge, against }: { id: string; edge: string; against?: boolean }) {
  const face = faces[id];
  return (
    <a className="chip" href={`#${id}`} data-pair={edge}>
      {face && <Image src={face} alt="" sizes="32px" />}
      <span>
        {nameOf(id)}
        {against && <em>에 맞서</em>}
      </span>
    </a>
  );
}

function Ties({ node, long }: { node: Artist; long?: boolean }) {
  const from = (node.from ?? []).filter(({ teacher }) => long || !teacher);
  const next = heirs(node.id).filter(({ relation }) => !relation.teacher);
  return (
    <div className="ties">
      {from.length > 0 &&
        (long ? (
          <ul>
            {from.map(({ from: source, how, against }) => (
              <li key={source}>
                <a className="tie" href={`#${source}`} data-pair={`${source}>${node.id}`}>
                  {faces[source] && <Image src={faces[source]} alt="" sizes="44px" />}
                  <span>
                    <b>
                      {nameOf(source)}
                      {against && "에 맞서"}
                    </b>
                    {how}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div>
            <span>이어받은 사람</span>
            {from.map(({ from: source, against }) => (
              <Chip key={source} id={source} edge={`${source}>${node.id}`} against={against} />
            ))}
          </div>
        ))}
      {next.length > 0 && (
        <div>
          <span>영향을 준 화가</span>
          {next.map(({ other }) => (
            <Chip key={other} id={other} edge={`${node.id}>${other}`} />
          ))}
        </div>
      )}
    </div>
  );
}

function Works({ node, sizes, works = node.works }: { node: Artist; sizes: string; works?: Work[] }) {
  return (
    <div className="works">
      {works.map((work) => {
        const image = images[work.image];
        return (
          <figure key={work.image} style={{ "--ratio": image.width / image.height } as CSSProperties}>
            <a href={image.src} data-zoom={`${work.by ?? node.name}, ${caption(work)}`}>
              <Image src={image} alt={`${work.by ?? node.name}의 ${work.title}`} sizes={sizes} />
            </a>
            <figcaption>
              <b>{work.title}</b> {work.by && `${work.by} 그림, `}
              {work.year}
              {work.at && (
                <span>
                  {museums[work.at].name} <i>{work.away ?? `${museums[work.at].day}일차`}</i>
                </span>
              )}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/** 접어 둔 화가. 얼굴과 작은 그림만 보이고, 누르면 펼친다 */
function Minor({ node }: { node: Artist }) {
  const face = faces[node.id];
  return (
    <div className="minor" id={node.id} data-node={node.id}>
      <details>
        <summary>
          {face && (
            <span className="face" data-face>
              <Image src={face} alt="" sizes="60px" />
            </span>
          )}
          <span className="name" data-face={face ? undefined : true}>
            <b>{node.name}</b>
            {node.years}
          </span>
          <Image className="thumb" src={images[node.works[0].image]} alt="" sizes="120px" />
        </summary>
        <Works node={node} sizes="(max-width: 760px) 92vw, 30vw" />
        <p>{node.text}</p>
        <Ties node={node} />
      </details>
      <School node={node} />
    </div>
  );
}

function OutsideCard({ node }: { node: Outside }) {
  return (
    <div className="outside" id={node.id} data-node={node.id}>
      <div data-face>
        <h3>{node.name}</h3>
        <span>{node.years}</span>
      </div>
      <p>{node.text}</p>
      {node.image && node.id !== "antiquity" && <Image src={images[node.image]} alt={node.caption ?? ""} sizes="(max-width: 760px) 60vw, 20vw" />}
    </div>
  );
}

function Card({ node, alone }: { node: Node; alone: boolean }) {
  if (!isArtist(node)) return <OutsideCard node={node} />;
  if (node.rank === "minor") return <Minor node={node} />;
  const face = faces[node.id];
  const big = node.rank === "pivot" || node.rank === "master";
  const pivot = node.rank === "pivot";
  // 전환점의 화가는 첫 그림만 크게 걸고 나머지는 글 아래에 둔다
  const works = pivot ? node.works.slice(0, 1) : node.works;
  const ratio = works.reduce((sum, { image }) => sum + images[image].width / images[image].height, 0);
  const kind = pivot ? "artist pivot" : `artist${big ? " master" : ""}${alone ? " solo" : ""}`;
  return (
    <article id={node.id} data-node={node.id} className={kind} style={{ "--sum": ratio } as CSSProperties}>
      <header>
        <button type="button" data-pick={face ? node.id : undefined} aria-pressed="false" disabled={!face}>
          {face && (
            <span className="face" data-face>
              <Image src={face} alt="" sizes="128px" />
            </span>
          )}
          <span className="name" data-face={face ? undefined : true}>
            <b>{node.name}</b>
            {node.years}
          </span>
        </button>
        <School node={node} />
      </header>
      <Works node={node} works={works} sizes={big ? "(max-width: 760px) 100vw, 70vw" : "(max-width: 760px) 92vw, 45vw"} />
      <div className="about">
        <p>{node.text}</p>
        {node.group && (
          <div className="group">
            <h3>
              {node.group.name} <span>{node.group.years}</span>
            </h3>
            <p>{node.group.text}</p>
          </div>
        )}
        {pivot && node.works.length > 1 && <Works node={node} works={node.works.slice(1)} sizes="240px" />}
        <Ties node={node} long={big} />
      </div>
    </article>
  );
}

/** 사조만 뽑아 한 장에 담은 계보도 */
function Chart() {
  const at = Object.fromEntries(chart.map((stop) => [stop.id, stop]));
  return (
    <nav className="chart" aria-label="조토에서 호크니까지 미술 사조의 계보도">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {chartLines.map(([from, to, against]) => (
          <line key={from + to} x1={at[from].x} y1={at[from].y} x2={at[to].x} y2={at[to].y} className={against ? "against" : undefined} />
        ))}
      </svg>
      {chart.map(({ id, era, label, year, x, y, to, image, crop }) => (
        <a key={id} href={`#${to}`} className={image ? undefined : "out"} style={{ left: `${x}%`, top: `${y}%`, background: era && wallOf[era].wall, color: era && wallOf[era].ink }}>
          {image && crop && <Crop image={images[image]} crop={crop} />}
          <span>
            <b>{label}</b>
            {year}
          </span>
        </a>
      ))}
    </nav>
  );
}

/** 투어 날짜 순서로 다시 모은 작품 */
function ByMuseum() {
  const list = (Object.keys(museums) as Museum[]).map((key) => ({
    key,
    ...museums[key],
    works: artists.flatMap(({ id, name, works }) => works.filter(({ at }) => at === key).map((work) => ({ id, name, ...work }))).sort((a, b) => Number(Boolean(a.away)) - Number(Boolean(b.away))),
  }));
  return (
    <section className="rooms-index" aria-labelledby="museums-title">
      <h2 id="museums-title">미술관에 가면 이 그림부터</h2>
      <p>런던·파리 아트 투어에서 들르는 날짜 순서입니다. 그림을 누르면 위의 설명으로 돌아갑니다.</p>
      <ol>
        {list.map(({ key, name, city, day, works }) => (
          <li key={key}>
            <h3>{name}</h3>
            <p>
              {day}일차, {city}
            </p>
            <ul>
              {works.map((work) => (
                <li key={work.image}>
                  <a href={`#${work.id}`}>
                    <Image src={images[work.image]} alt="" sizes="160px" />
                    <span>
                      <b>{work.title}</b> {work.by ?? work.name}
                      {work.away && <i>{work.away}</i>}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <Link className="button solid" href="/londonparis">
        런던·파리 아트 투어 일정 보기
      </Link>
      <p className="note">전시 작품은 미술관 사정에 따라 바뀔 수 있습니다. 코톨드 갤러리 입장료는 여행 요금에 들어 있지 않습니다.</p>
    </section>
  );
}

function Credits() {
  const name = (id: string, kind: string) => (kind === "artists" ? `${byId[id]?.name ?? id} 초상` : (artists.flatMap(({ works }) => works).find(({ image }) => image.endsWith(`/${id}`))?.title ?? (id.startsWith("hokusai") ? "가나가와의 큰 파도" : "탕플 대로")));
  return (
    <details className="credits">
      <summary>사진 출처</summary>
      <p>초상은 위키미디어 공용에서 받아 얼굴 부분만 잘랐습니다. 조토와 치마부에, 피에로 델라 프란체스카의 얼굴은 후대에 상상한 모습이며, 반에이크와 안토넬로, 페르메이르는 자화상으로 추정되거나 한때 그렇게 여겨진 인물입니다. 라투르는 전하는 얼굴이 없습니다.</p>
      <ul>
        {credits.map(({ id, kind, page, license, ...rest }) => (
          <li key={kind + id}>
            <a href={page} rel="noopener" target="_blank">
              {name(id, kind)}
            </a>{" "}
            {"by" in rest && rest.by ? `${rest.by}, ` : ""}
            {license}
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function ArtHistoryPage() {
  return (
    <>
      <SiteHeader sections={[{ href: "#museums-title", label: "미술관별" }]} />
      <main className="arthistory">
        <section className="opening">
          <div>
            <h1>
              조토<small>에서</small>
              <br />
              호크니<small>까지</small>
            </h1>
            <p>금빛 하늘에서 푸른 수영장까지 700년. 런던과 파리의 미술관에서 만나는 그림을 시대순으로 걸고, 누가 누구를 보고 그렸는지 선으로 이었습니다.</p>
            <p>
              <a href="/arthistory/story">질문과 답으로 풀어 쓴 글로 읽기</a>
            </p>
            <p>화가의 얼굴을 누르면 그 사람의 선이 모두 켜지고, 이어진 이름을 누르면 두 그림이 나란히 열립니다.</p>
            <dl>
              <div>
                <dt>
                  <svg viewBox="0 0 64 8" aria-hidden="true">
                    <path d="M0 4H64" />
                  </svg>
                </dt>
                <dd>이어받다</dd>
              </div>
              <div>
                <dt>
                  <svg viewBox="0 0 64 8" aria-hidden="true">
                    <path d="M0 4H64" className="against" />
                  </svg>
                </dt>
                <dd>맞서다</dd>
              </div>
              <div>
                <dt>
                  <svg viewBox="0 0 64 8" aria-hidden="true">
                    <path d="M0 4H64" className="school" />
                  </svg>
                </dt>
                <dd>스승과 제자</dd>
              </div>
              <div>
                <dt>
                  <svg viewBox="0 0 64 28" aria-hidden="true">
                    <rect x="2" y="2" width="60" height="24" rx="12" />
                  </svg>
                </dt>
                <dd>미술 밖에서 온 영향</dd>
              </div>
            </dl>
          </div>
          <Chart />
        </section>

        <Lecture />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(video).replace(/</g, "\\u003c") }} />

        <HistoryLines edges={edges} people={people}>
          <nav className="tabs" aria-label="시대">
            {eras.map(({ id, name, wall, ink }) => (
              <a key={id} href={`#${id}`} data-tab={id} style={{ background: wall, color: ink }} title={name}>
                <span>{name}</span>
              </a>
            ))}
            <button type="button" className="menu" popoverTarget="eras">
              <span data-menu />
            </button>
          </nav>
          <div id="eras" className="eras" popover="auto">
            {eras.map(({ id, name, span, wall, ink }) => (
              <a key={id} href={`#${id}`} style={{ background: wall, color: ink }}>
                <b>{name}</b> {span[0]}
              </a>
            ))}
          </div>
          <div data-rooms>
            {eras.map(({ id, name, span, wall, ink, headline, text, rows }) => (
              <section key={id} id={id} className="room" data-room data-span={span.join(" ")} style={{ "--wall": wall, "--ink": ink } as CSSProperties} aria-labelledby={`${id}-title`}>
                <svg className="lines" aria-hidden="true" />
                <header className="era">
                  <h2 id={`${id}-title`}>{name}</h2>
                  <p className="span">
                    {span[0]}–{span[1]}
                  </p>
                  <p className="headline">{headline}</p>
                  <p className="intro-text">{text}</p>
                </header>
                {rows.map((row, i) => (
                  <div key={i} className="hang">
                    {row.map((slot) =>
                      Array.isArray(slot) ? (
                        <div key={slot[0].id} className="stack">
                          {slot.map((node) => (
                            <Card key={node.id} node={node} alone={false} />
                          ))}
                        </div>
                      ) : (
                        <Card key={slot.id} node={slot} alone={row.filter((one) => !Array.isArray(one)).length === 1} />
                      ),
                    )}
                  </div>
                ))}
              </section>
            ))}
          </div>
        </HistoryLines>
        <ByMuseum />
        <Credits />
      </main>
      <SiteFooter
        action={
          // 강연 화면의 스타일이 이 페이지와 섞이지 않게 새로 연다
          <a className="kakao lecture" href="/arthistory/talk">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M6 3.5v17L21 12z" />
            </svg>
            30분 강연 보기
          </a>
        }
      />
    </>
  );
}
