import Image from "next/image";
import Link from "next/link";
import { trips } from "@/data/trips";

/** 여행 페이지 하단에서 지금 보는 여행을 뺀 나머지를 사진과 함께 달 순서로 소개한다. */
export default function OtherTrips({ current }: { current: string }) {
  return (
    <section className="others" aria-labelledby="others-title">
      <h2 id="others-title">다른 여행</h2>
      <ul>
        {trips
          .filter(({ href }) => href !== current)
          .map(({ href, month, title, nights, status, image, focus }) => (
            <li key={href}>
              <Link href={href}>
                <Image src={image} alt="" sizes="(max-width: 900px) 50vw, 18vw" placeholder="blur" style={{ objectPosition: focus }} />
                <b>{month}월</b>
                <h3>{title}</h3>
                <p>
                  {nights} · <span className={status === "모집 중" ? "open" : undefined}>{status}</span>
                </p>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
