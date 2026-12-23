import Image, { type StaticImageData } from "next/image";
import florence from "@/public/photos/video/video-florence.jpg";
import jungfrau from "@/public/photos/video/video-jungfrau.jpg";
import louvre from "@/public/photos/video/video-louvre.jpg";
import orsay from "@/public/photos/video/video-orsay.jpg";
import paris from "@/public/photos/video/video-paris.jpg";
import swiss from "@/public/photos/video/video-swiss-alps.jpg";
import hiking from "@/public/photos/video/video-swiss-hiking.jpg";
import vatican from "@/public/photos/video/video-vatican.jpg";

/** 유튜브 영상. 일정에서 가는 순서로 적는다. 강연자는 여행에 함께 가지 않으므로 이름 뒤에 "강연"을 붙인다. */
const VIDEOS: { id: string; image: StaticImageData; days: string; place: string; note: string; alt: string }[] = [
  { id: "wbHARUZ68Yc", image: paris, days: "1~2일차", place: "파리", note: "차가운순대의 파리 총정리", alt: "차가운순대가 소개하는 파리 여행 코스와 맛집 영상" },
  { id: "GPJxf0zFdGo", image: louvre, days: "2일차", place: "루브르 박물관", note: "이용규 도슨트 강연", alt: "이용규 도슨트의 루브르 박물관 강연 영상" },
  { id: "tjP_4ml3DY0", image: orsay, days: "2일차", place: "오르세 미술관", note: "안현배 미술사학자 강연", alt: "안현배 미술사학자의 오르세 미술관 강연 영상" },
  { id: "UF8xKqDIeXY", image: swiss, days: "3~5일차", place: "스위스 알프스", note: "차가운순대 출연, EBS 세계테마기행", alt: "차가운순대가 출연한 EBS 세계테마기행 스위스 알프스 영상" },
  { id: "ykY6HorHFaA", image: hiking, days: "3~5일차", place: "스위스 하이킹", note: "차가운순대의 하이킹 코스 12곳", alt: "차가운순대가 소개하는 스위스 하이킹 코스 12곳 영상" },
  { id: "xqGp7sVBD7U", image: jungfrau, days: "4일차", place: "융프라우", note: "차가운순대의 융프라우 총정리", alt: "차가운순대가 소개하는 융프라우 가는 법과 하이킹 영상" },
  { id: "pQp-mq0z4qw", image: florence, days: "7일차", place: "피렌체", note: "차가운순대의 피렌체 총정리", alt: "차가운순대가 소개하는 피렌체 여행 영상" },
  { id: "sJLXGq84-rs", image: vatican, days: "8일차", place: "바티칸 박물관", note: "채수한 도슨트 강연", alt: "채수한 도슨트의 바티칸 박물관 강연 영상" },
];

export default function Videos() {
  return (
    <section id="videos" className="info videos" aria-labelledby="videos-title">
      <div>
        <h2 id="videos-title">떠나기 전에 보는 영상</h2>
        <p>이번 여행에서 가는 도시와 미술관, 알프스를 유튜브에서 미리 만나 보세요.</p>
      </div>
      <ul>
        {VIDEOS.map(({ id, image, days, place, note, alt }) => (
          <li key={id}>
            <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener">
              <Image src={image} alt={alt} sizes="(max-width: 900px) 46vw, 23vw" placeholder="blur" />
              <b>{`${days} ${place}`}</b>
              <span>{note}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
