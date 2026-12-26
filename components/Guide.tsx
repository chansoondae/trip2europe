import Image, { type StaticImageData } from "next/image";
import Prose from "@/components/Prose";
import ebs from "@/public/photos/guide/guide-ebs-jungfrau.jpg";
import flag from "@/public/photos/guide/guide-jungfrau-swiss-flag.jpg";
import kbs from "@/public/photos/guide/guide-kbs-walk-the-world.jpg";
import sbs from "@/public/photos/guide/guide-sbs-special.jpg";

/** 가이드 소개. 내용과 사진은 차가운순대가 아트프렌즈 카페에 쓴 글(122819)에서 가져왔다. */
export const CAREER = [
  { label: "방송", items: ["2019년 SBS 스페셜 〈나도 돈 벌고 싶다〉", "2023년 EBS 세계테마기행 〈스위스〉", "2026년 KBS 걸어서 세계속으로 〈스위스〉"] },
  { label: "인솔", items: ["2015년~2017년 스위스 패키지여행 가이드", "2026년 해외 아트 투어 22회 인솔"] },
];

export const CAFES = [
  { name: "스위스프렌즈", members: "17만 명", href: "https://cafe.naver.com/swissfriends" },
  { name: "아트프렌즈", members: "4만 명", href: "https://cafe.naver.com/amateurmagician" },
];

export default function Guide({ text, note, photos }: { text: string; note?: string; /** 큰 사진 대신 한 줄로 보여 줄 세로 사진 석 장 */ photos?: { image: StaticImageData; alt: string; label: string }[] }) {
  return (
    <section id="guide" className="info guide" aria-labelledby="guide-title">
      <div>
        <h2 id="guide-title">가이드 차가운순대</h2>
        <p>{text}</p>
        <dl>
          {CAREER.map(({ label, items }) => (
            <div key={label}>
              <dt>{label}</dt>
              {items.map((item) => (
                <dd key={item}>
                  <Prose>{item}</Prose>
                </dd>
              ))}
            </div>
          ))}
          <div>
            <dt>SNS</dt>
            {CAFES.map(({ name, members, href }) => (
              <dd key={name}>
                <a href={href} target="_blank" rel="noopener">
                  {name}
                </a>{" "}
                {members}
              </dd>
            ))}
          </div>
        </dl>
        {note && <p className="note">{note}</p>}
      </div>
      <div className={photos ? "pictures trio" : "pictures"}>
        {photos ? (
          photos.map(({ image, alt, label }) => (
            <figure key={label}>
              <Image src={image} alt={alt} sizes="(max-width: 900px) 31vw, 16vw" placeholder="blur" />
              <figcaption>{label}</figcaption>
            </figure>
          ))
        ) : (
          <figure>
            <Image src={flag} alt="스위스 융프라우요흐 설원에서 커다란 스위스 국기를 펼쳐 든 여행자들" sizes="(max-width: 900px) 92vw, 44vw" placeholder="blur" />
            <figcaption>스위스 융프라우요흐</figcaption>
          </figure>
        )}
        <figure>
          <Image src={kbs} alt="KBS 걸어서 세계속으로 스위스 편에서 손을 들어 산을 가리키며 안내하는 차가운순대" sizes="(max-width: 900px) 92vw, 16vw" placeholder="blur" />
          <figcaption>KBS 걸어서 세계속으로</figcaption>
        </figure>
        <figure>
          <Image src={ebs} alt="EBS 세계테마기행에서 융프라우요흐 설원을 안내하는 차가운순대" sizes="(max-width: 900px) 46vw, 16vw" placeholder="blur" />
          <figcaption>EBS 세계테마기행</figcaption>
        </figure>
        <figure>
          <Image src={sbs} alt="SBS 스페셜에 출연해 스위스 산을 배경으로 인사하는 차가운순대" sizes="(max-width: 900px) 46vw, 16vw" placeholder="blur" />
          <figcaption>SBS 스페셜</figcaption>
        </figure>
      </div>
    </section>
  );
}
