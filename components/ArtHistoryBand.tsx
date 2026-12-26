import Image from "next/image";

const pictures = [
  { src: "/talk/leonardo-mona-lisa.jpg", width: 2818, height: 4200, focus: "50% 14%" },
  { src: "/talk/fragonard-swing.jpg", width: 1878, height: 2400, focus: "50% 60%" },
  { src: "/talk/van-gogh-sunflowers.jpg", width: 1888, height: 2400, focus: "50% 40%" },
  { src: "/museum/history/works/picasso-weeping-woman.jpg", width: 989, height: 1200, focus: "50% 40%" },
];

/** 투어 페이지에서 미술사 강연과 계보도로 잇는 띠. 미술사 쪽 스타일이 섞이지 않게 링크는 새로 연다 */
export default function ArtHistoryBand() {
  return (
    <section className="learn" aria-labelledby="learn-title">
      <div>
        <h2 id="learn-title">
          떠나기 전 30분,
          <br />
          그림이 말을 걸어 옵니다
        </h2>
        <p>이번 여행에서 가는 미술관의 명화로, 조토에서 호크니까지 서양미술사 700년을 정리했습니다. 가이드 차가운순대의 목소리로 들어 보세요.</p>
        <div className="actions">
          <a className="button solid" href="/arthistory/talk">
            ▶ 30분 강연 보기
          </a>
          <a className="button" href="/arthistory">
            미술사 한눈에 보기
          </a>
        </div>
      </div>
      <a className="gallery-link" href="/arthistory/talk" aria-hidden="true" tabIndex={-1}>
        {pictures.map(({ src, width, height, focus }) => (
          <Image key={src} src={src} alt="" width={width} height={height} sizes="(max-width: 900px) 25vw, 14vw" style={{ objectPosition: focus }} />
        ))}
      </a>
    </section>
  );
}
