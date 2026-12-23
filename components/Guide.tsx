import Image from "next/image";
import ebs from "@/public/photos/guide/guide-ebs-jungfrau.jpg";
import flag from "@/public/photos/guide/guide-jungfrau-swiss-flag.jpg";
import kbs from "@/public/photos/guide/guide-kbs-walk-the-world.jpg";
import sbs from "@/public/photos/guide/guide-sbs-special.jpg";

/** 가이드 소개. 내용과 사진은 차가운순대가 아트프렌즈 카페에 쓴 글(122819)에서 가져왔다. */
const CAREER = [
  { label: "방송", items: ["2019년 SBS 스페셜 〈나도 돈 벌고 싶다〉", "2023년 EBS 세계테마기행 〈스위스〉", "2026년 KBS 걸어서 세계속으로 〈스위스〉"] },
  { label: "인솔", items: ["2015년~2017년 스위스 패키지여행 가이드", "2026년 해외 아트 투어 22회 인솔"] },
];

const CAFES = [
  { name: "스위스프렌즈", members: "17만 명", href: "https://cafe.naver.com/swissfriends" },
  { name: "아트프렌즈", members: "4만 명", href: "https://cafe.naver.com/amateurmagician" },
];

export default function Guide() {
  return (
    <section id="guide" className="info guide" aria-labelledby="guide-title">
      <div>
        <h2 id="guide-title">가이드 차가운순대</h2>
        <p>
          스위스 여행 카페 스위스프렌즈와 미술 여행 모임 아트프렌즈를 운영합니다. 스위스에 머무는 이틀 밤을 알차게 쓰도록 일정을 직접 다시 짰고, 융프라우 투어도 직접 안내합니다.
        </p>
        <dl>
          {CAREER.map(({ label, items }) => (
            <div key={label}>
              <dt>{label}</dt>
              {items.map((item) => (
                <dd key={item}>{item}</dd>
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
        <p className="note">1차와 2차 모두 차가운순대가 인솔합니다.</p>
      </div>
      <div className="pictures">
        <figure>
          <Image src={flag} alt="스위스 융프라우요흐 설원에서 커다란 스위스 국기를 펼쳐 든 여행자들" sizes="(max-width: 900px) 92vw, 44vw" placeholder="blur" />
          <figcaption>스위스 융프라우요흐</figcaption>
        </figure>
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
