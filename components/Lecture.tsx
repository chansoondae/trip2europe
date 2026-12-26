"use client";

import Image from "next/image";
import { useState, type MouseEvent } from "react";
import film from "@/public/photos/video/video-arthistory.jpg";
import reel from "@/public/photos/video/reel-arthistory.jpg";

/** 유튜브에 올린 30분 강연과 인스타그램 릴스 */
const lecture = { youtube: "1b5hz6XGBSM", reel: "https://www.instagram.com/reel/DhaS4CVAbB5/" };

/** 누르기 전에는 사진만 두어 페이지가 무거워지지 않게 하고, 누르면 그 자리에서 유튜브를 튼다 */
export default function Lecture() {
  const [playing, setPlaying] = useState(false);
  const play = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setPlaying(true);
  };
  return (
    <section className="lecture-film" aria-labelledby="film-title">
      <h2 id="film-title">영상으로 먼저 만나는 700년</h2>
      <div>
        <div className="film">
          {playing ? (
            <iframe src={`https://www.youtube-nocookie.com/embed/${lecture.youtube}?autoplay=1&rel=0`} title="조토에서 호크니까지, 서양미술사 700년 30분 강연" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          ) : (
            <a href={`https://www.youtube.com/watch?v=${lecture.youtube}`} target="_blank" rel="noopener" onClick={play}>
              <Image src={film} alt="유럽 아트 투어 미리 보기, 조토에서 호크니까지 30분 강연 영상 재생" sizes="(max-width: 760px) 100vw, 70vw" />
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </a>
          )}
          <p>
            <b>30분 강연</b> 모나리자부터 더 큰 첨벙까지
          </p>
        </div>
        <a className="reel-link" href={lecture.reel} target="_blank" rel="noopener">
          <Image src={reel} alt="" sizes="(max-width: 760px) 30vw, 24vw" />
          <p>
            <b>1분 릴스</b> 인스타그램에서 보기
          </p>
        </a>
      </div>
    </section>
  );
}
