import { useEffect, useRef } from "react";
import { arts, screens } from "@/data/talk";
import type { Speech } from "@/lib/talk";
import { site } from "@/lib/site";

/** 애널리틱스에 적는다. 태그 관리자가 없는 개발 화면에서는 아무 일도 하지 않는다 */
function send(name: string, detail: Record<string, string | number>) {
  const { dataLayer } = window as { dataLayer?: unknown[] };
  // 구글 태그는 배열이 아니라 arguments 모양만 명령으로 읽는다
  function command() {
    // eslint-disable-next-line prefer-rest-params
    dataLayer?.push(arguments);
  }
  (command as (...words: unknown[]) => void)("event", name, { ...detail, send_to: site.ga });
}

/** "13 모나리자"처럼 통계에서 알아볼 이름 */
function trackOf(index: number, { id }: Speech) {
  const screen = screens[id];
  const title = "shot" in screen ? arts[screen.shot.art].title : "pair" in screen ? screen.pair.map(({ art }) => arts[art].title).join(", ") : "board" in screen ? screen.title : "cover" in screen ? (screen.cover === "open" ? "첫 화면" : "마지막 화면") : (screen.note ?? "계보도");
  return `${String(index + 1).padStart(2, "0")} ${title}`;
}
const lengthOf = ({ take, seconds }: Speech) => take?.seconds ?? seconds;
const steps = [10, 25, 50, 75, 90];

/**
 * 어느 화면을 얼마나 들었는지 애널리틱스에 남긴다.
 * talk_start: 처음 재생, talk_listen: 화면마다 들은 시간(다른 화면으로 가거나 창을 떠날 때), talk_progress: 이번에 들은 양이 전체의 몇 %에 이르렀는지
 */
export function useListen(speech: Speech[], index: number, playing: boolean, speed: number) {
  /** 이 화면에서 아직 적지 않은 시간. spent는 실제 시간, heard는 배속을 곱한 분량(초) */
  const now = useRef({ spent: 0, heard: 0 });
  /** 이 화면에서 들은 분량. 다 듣고 켜 둔 채 둔 시간은 세지 않는다 */
  const inTrack = useRef(0);
  const whole = useRef({ started: false, heard: 0, step: 0 });
  // 재생하는 동안만 잰다
  useEffect(() => {
    if (!playing) return;
    if (!whole.current.started) {
      whole.current.started = true;
      send("talk_start", { track: trackOf(index, speech[index]) });
    }
    let last = Date.now();
    const count = () => {
      const passed = (Date.now() - last) / 1000;
      last = Date.now();
      if (inTrack.current > lengthOf(speech[index])) return;
      inTrack.current += passed * speed;
      now.current.spent += passed;
      now.current.heard += passed * speed;
      whole.current.heard += passed * speed;
      const percent = (whole.current.heard / speech.reduce((sum, cue) => sum + lengthOf(cue), 0)) * 100;
      while (percent >= steps[whole.current.step]) send("talk_progress", { percent: steps[whole.current.step++] });
    };
    const timer = setInterval(count, 1000);
    return () => {
      clearInterval(timer);
      count();
    };
  }, [speech, index, playing, speed]);
  // 화면이 바뀌거나 창을 떠나면 적는다. 2초도 안 들은 것은 넘기는 중이었던 것으로 본다
  useEffect(() => {
    const cue = speech[index];
    const write = () => {
      const { spent, heard } = now.current;
      if (spent < 2) return;
      send("talk_listen", { track: trackOf(index, cue), chapter: cue.section, listen_seconds: Math.round(spent), listen_percent: Math.min(100, Math.round((heard / lengthOf(cue)) * 100)) });
      now.current = { spent: 0, heard: 0 };
    };
    const leave = () => document.visibilityState === "hidden" && write();
    document.addEventListener("visibilitychange", leave);
    window.addEventListener("pagehide", write);
    return () => {
      document.removeEventListener("visibilitychange", leave);
      window.removeEventListener("pagehide", write);
      write();
      now.current = { spent: 0, heard: 0 };
      inTrack.current = 0;
    };
  }, [speech, index]);
}
