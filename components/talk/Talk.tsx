"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import Recorder from "@/components/talk/Recorder";
import { useListen } from "@/components/talk/listen";
import { useMusic } from "@/components/talk/music";
import Stage from "@/components/talk/Stage";
import { change, cutsOf, ids, now, paceOf, set, show, takeOf, toggleCaption, toggleMusic, togglePause, toggleVoice, useTalk, type State } from "@/components/talk/store";
import { arts, extras, screens } from "@/data/talk";
import type { Speech } from "@/lib/talk";

const speeds = [0.8, 1, 1.5, 2];
const forward = ["ArrowRight", "PageDown", " ", "Enter"];
const back = ["ArrowLeft", "PageUp", "Backspace"];
const openNotes = () => window.open("/arthistory/talk/notes", "art-history-notes", "width=1200,height=820");
const fullScreen = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (document.fullscreenEnabled) document.documentElement.requestFullscreen().catch(() => {});
};
const onFull = (run: () => void) => {
  document.addEventListener("fullscreenchange", run);
  return () => document.removeEventListener("fullscreenchange", run);
};
/** 아이폰처럼 전체 화면을 지원하지 않는 곳에서는 버튼을 내지 않는다 */
function FullButton() {
  const label = useSyncExternalStore(onFull, () => (document.fullscreenElement ? "전체 화면 끄기" : document.fullscreenEnabled ? "전체 화면" : ""), () => "");
  return label && <button onClick={fullScreen} title="F">{label}</button>;
}

/** 우리 사이트에서 들어왔으면 보던 자리로 돌아가고, 아니면 링크대로 미술사 페이지로 간다 */
const leave = (event: MouseEvent) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || history.length < 2 || !document.referrer.startsWith(`${location.origin}/`)) return;
  event.preventDefault();
  history.back();
};

/** 마우스로 누른 버튼에 초점이 남으면 스페이스가 다음 화면 대신 그 버튼을 다시 누른다 */
const letGo = (event: MouseEvent) => {
  // 버튼만 놓는다. 펼친 목록에서 초점을 빼면 목록이 닫힌다
  if (event.detail) (event.target as Element).closest("button")?.blur();
};

/** 자막도 소리도 꺼 두었을 때는 자료 그림이 남아 있으면 그것부터 꺼내고, 없으면 다음 화면으로 간다 */
function goForward(speech: Speech[]) {
  const { now: index, line, caption, voice } = now();
  const { cues, tears, marks, points } = speech[index];
  const lines = caption || voice ? [] : [...cues.map(({ from }) => from), tears, ...marks, ...points].map((spot) => spot?.[0] ?? 0).filter((at) => at > line);
  if (lines.length) change({ line: Math.min(...lines) });
  else show(index + 1);
}

/** 화살표, 발표용 리모컨(PageUp, PageDown)으로 넘긴다. 스페이스는 자막이나 소리가 켜져 있으면 멈추고, 아니면 넘긴다. 자막이나 소리가 켜져 있으면 위아래 화살표로 한 문장씩 옮긴다 */
function useKeys(speech: Speech[]) {
  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      // 버튼이나 목록을 쓰는 중이면 그 동작을 가로채지 않는다
      if ((event.target as Element).closest("select") || ((event.key === " " || event.key === "Enter") && (event.target as Element).closest("button, a"))) return;
      if (event.key === " " && (now().caption || now().voice)) togglePause();
      else if (forward.includes(event.key)) goForward(speech);
      else if (back.includes(event.key)) show(now().now - 1);
      else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const step = event.key === "ArrowDown" ? 1 : -1;
        const line = now().line + step;
        const reading = now().caption || now().voice;
        if (reading && speech[now().now].captions[line]) change({ line });
        else if (!reading) show(now().now + step);
      } else if (event.key === "Home") show(0);
      else if (event.code === "KeyC") toggleCaption();
      else if (event.code === "KeyS") toggleVoice();
      else if (event.code === "KeyM") toggleMusic();
      else if (event.code === "KeyN") return void openNotes();
      else if (event.code === "KeyF") return void fullScreen();
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, [speech]);
}

/** 맥과 아이폰의 한국어 목소리 유나. 고급 음질을 받아 두었으면 그것을 쓴다 */
function findVoice() {
  const korean = speechSynthesis.getVoices().filter(({ lang }) => lang.replace("_", "-").toLowerCase().startsWith("ko"));
  const yuna = korean.filter(({ name, voiceURI }) => /yuna|유나/i.test(name + voiceURI));
  const best = yuna.find(({ name, voiceURI }) => /premium|enhanced|프리미엄|고품질|향상/i.test(name + voiceURI));
  return { voice: best ?? yuna[0] ?? korean[0], isYuna: yuna.length > 0 };
}
/** 읽는 동안 붙들어 둔다. 놓으면 크롬이 끝났다는 신호를 빠뜨린다 */
let reading: SpeechSynthesisUtterance | undefined;

/** 다 읽었으면 다음 화면으로. 그만두는 함수를 돌려준다 */
function goOn(index: number) {
  const timer = setTimeout(() => index < ids.length - 1 && show(index + 1), 900);
  return () => clearTimeout(timer);
}
const blocked = "이 화면에서 소리 버튼을 한 번 눌러야 소리가 납니다.";

/** 이 화면을 녹음해 두었으면 그것을 튼다. 자막은 녹음의 쉬는 곳에서 넘긴다 */
function useTake(cue: Speech, { line, speed, takes, now: index }: State, on: boolean) {
  const [trouble, setTrouble] = useState("");
  const player = useRef<HTMLAudioElement>(null);
  const take = takeOf(cue, takes);
  const src = take?.src;
  const cuts = take && cutsOf(cue, take);
  const starts = useRef<number[]>([]);
  /** 멈춘 자리 */
  const left = useRef({ index: -1, line: 0, at: 0 });
  /** 소리가 스스로 넘긴 문장. 지금 문장이 이것과 다르면 사람이 옮긴 것이다 */
  const heard = useRef(0);
  useEffect(() => {
    starts.current = [0, ...(cuts ?? [])];
  });
  useEffect(() => {
    if (!on || !src) return;
    const audio = new Audio(src);
    player.current = audio;
    audio.playbackRate = now().speed;
    heard.current = now().line;
    audio.currentTime = left.current.index === index && left.current.line === heard.current ? left.current.at : (starts.current[heard.current] ?? 0);
    left.current.index = -1;
    let cancel = () => {};
    audio.ontimeupdate = () => {
      if (audio.seeking) return;
      const at = Math.max(0, starts.current.findLastIndex((start) => audio.currentTime >= start - 0.05));
      if (at === heard.current) return;
      heard.current = at;
      change({ line: at });
    };
    audio.onended = () => (cancel = goOn(index));
    audio.play().then(
      () => setTrouble(""),
      (error) => {
        if (player.current !== audio) return;
        setTrouble(error.name === "NotAllowedError" ? blocked : "녹음 파일을 열지 못했습니다.");
        change({ voice: false });
      },
    );
    return () => {
      player.current = null;
      audio.ontimeupdate = audio.onended = null;
      audio.pause();
      if (!audio.ended) left.current = { index, line: heard.current, at: audio.currentTime };
      cancel();
    };
  }, [on, src, index]);
  useEffect(() => {
    if (player.current) player.current.playbackRate = speed;
  }, [speed]);
  // 위아래 화살표로 문장을 옮기면 소리도 그 자리로 간다
  useEffect(() => {
    if (!player.current || line === heard.current) return;
    heard.current = line;
    player.current.currentTime = starts.current[line] ?? 0;
  }, [line]);
  return { recorded: Boolean(src), trouble };
}

/** 소리가 켜져 있으면 지금 문장을 읽고, 다 읽으면 다음 문장이나 다음 화면으로 넘긴다. 읽지 못하면 이유를 돌려준다 */
function useVoice(captions: Speech["captions"], { now: index, line, speed }: State, on: boolean) {
  const [trouble, setTrouble] = useState("");
  useEffect(() => {
    if (!on) return;
    const stop = (why: string) => {
      setTrouble(why);
      change({ voice: false });
    };
    let timer = 0;
    let gone = false;
    let cancel = () => {};
    const read = () => {
      const { voice, isYuna } = findVoice();
      if (!voice) return stop("이 브라우저에는 한국어 목소리가 없습니다. 맥의 크롬이나 사파리에서 열어 주세요.");
      setTrouble(isYuna ? "" : "유나 목소리가 없어 다른 한국어 목소리로 읽습니다.");
      reading = new SpeechSynthesisUtterance(captions[line].text);
      Object.assign(reading, { voice, lang: "ko-KR", rate: speed });
      reading.onend = () => {
        if (gone) return;
        if (captions[line + 1]) change({ line: line + 1 });
        else cancel = goOn(index);
      };
      reading.onerror = ({ error }) => {
        if (!gone) stop(error === "not-allowed" ? blocked : "목소리를 읽지 못했습니다. 소리를 다시 켜 주세요.");
      };
      speechSynthesis.speak(reading);
    };
    // 크롬은 멈춘 직후에 시킨 말을 빠뜨리고, 처음에는 목소리 목록을 늦게 준다
    timer = window.setTimeout(read, speechSynthesis.getVoices().length ? 80 : 700);
    return () => {
      gone = true;
      clearTimeout(timer);
      cancel();
      speechSynthesis.cancel();
    };
  }, [on, speed, captions, line, index]);
  return trouble;
}

/** 재생과 멈춤은 버튼 하나로 */
const PlayButton = ({ stopped, onPlay }: { stopped: boolean; onPlay: () => void }) => (
  <button className="play" onClick={onPlay} aria-label={stopped ? "재생" : "멈춤"} title={`${stopped ? "재생" : "멈춤"} (스페이스)`}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={stopped ? "M6 3.5v17L21 12z" : "M5 4h5v16H5zM14 4h5v16h-5z"} /></svg>
  </button>
);
/** 리모컨의 이전, 재생과 멈춤, 다음 */
function Deck({ index, stopped, onPlay, onNext }: { index: number; stopped: boolean; onPlay?: () => void; onNext: () => void }) {
  return (
    <span className="deck">
      <button onClick={() => show(index - 1)} disabled={!index} aria-label="이전 화면" title="이전 (←)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h3v14H5zM20 5v14L9 12z" /></svg>
      </button>
      {onPlay && <PlayButton stopped={stopped} onPlay={onPlay} />}
      <button onClick={onNext} disabled={index === ids.length - 1} aria-label="다음 화면" title="다음 (→)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h3v14h-3zM4 5v14l11-7z" /></svg>
      </button>
    </span>
  );
}

/** 자막, 소리, 음악, 빠르기. 두 화면이 같은 것을 쓴다 */
function Switches({ caption, voice, music, speed }: State) {
  return (
    <>
      <button onClick={toggleCaption} aria-pressed={caption} title="C">자막 {caption ? "끄기" : "켜기"}</button>
      <button onClick={toggleVoice} aria-pressed={voice} title="S">소리 {voice ? "끄기" : "켜기"}</button>
      <button onClick={toggleMusic} aria-pressed={music} title="M">음악 {music ? "끄기" : "켜기"}</button>
      <span className="speeds" role="group" aria-label="말하는 빠르기">
        {speeds.map((value) => (
          <button key={value} onClick={() => set({ speed: value })} aria-pressed={speed === value}>{value.toFixed(1)}배</button>
        ))}
      </span>
    </>
  );
}

/** 관객이 보는 화면 */
export function Talk({ speech }: { speech: Speech[] }) {
  const talk = useTalk(speech);
  const { now: index, caption, line, voice, music, speed, paused } = talk;
  const captions = speech[index].captions;
  const [awake, setAwake] = useState(false);
  const timer = useRef<number>(undefined);
  useKeys(speech);
  // 녹음이 있는 화면은 녹음으로, 없는 화면은 유나로 읽는다
  // 브라우저는 사람이 한 번 누르기 전에는 소리를 막는다
  const [started, setStarted] = useState(false);
  const waiting = voice && !started;
  // 리모컨은 펼친 채로 시작하고, 처음 재생하면 톱니바퀴로 접힌다
  const [open, setOpen] = useState(true);
  const start = () => {
    setStarted(true);
    setOpen(false);
    change({ paused: false });
  };
  useEffect(() => {
    if (!waiting) return;
    const press = (event: KeyboardEvent) => {
      if (!forward.includes(event.key) || (event.target as Element).closest(".remote")) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      start();
    };
    window.addEventListener("keydown", press, true);
    return () => window.removeEventListener("keydown", press, true);
  }, [waiting]);
  const take = useTake(speech[index], talk, voice && started && !paused);
  const robot = useVoice(captions, talk, voice && started && !paused && !take.recorded);
  const trouble = take.trouble || robot;
  // 소리 없이 자막만 켰을 때는 말하는 속도로 어림해 넘긴다. 마지막 자막은 다음 화면까지 남는다
  useEffect(() => {
    if (!caption || voice || paused || !captions[line + 1]) return;
    const next = setTimeout(() => change({ line: line + 1 }), (captions[line].seconds / speed) * 1000);
    return () => clearTimeout(next);
  }, [caption, voice, speed, paused, captions, line]);
  // 다음 그림을 미리 받아 둔다
  useEffect(() => {
    for (const id of ids.slice(index + 1, index + 6)) {
      const screen = screens[id];
      const shots = "shot" in screen ? [screen.shot] : "pair" in screen ? screen.pair : [];
      for (const { src } of extras[id] ?? []) new Image().src = src;
      for (const { art, motion } of shots) {
        const extra = motion === "swing" || motion === "basket" ? [`/talk/${motion}-bg.jpg`, `/talk/${motion}-piece.webp`] : motion?.startsWith("skull") ? ["/talk/skull.jpg"] : [];
        for (const src of [arts[art].src, ...extra]) new Image().src = src;
      }
    }
  }, [index]);
  const runs = caption || voice;
  const stopped = waiting || (paused && runs);
  const play = waiting ? start : togglePause;
  useMusic(index, music && !stopped, voice);
  useListen(speech, index, runs && !stopped, speed);
  const wake = () => {
    setAwake(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAwake(false), 2500);
  };
  return (
    <main className="talk" data-awake={awake || stopped || undefined} data-caption={caption || undefined} onPointerMove={wake}>
      <div className="touch" onClick={() => (runs ? play() : goForward(speech))}>
        <Stage cue={speech[index]} line={line} pace={paceOf(speech[index], talk)} paused={stopped} caption={caption} />
      </div>
      {caption && (
        <p className="caption">
          <span key={`${index}-${line}`}>{captions[line].text}</span>
        </p>
      )}
      {trouble && <p className="trouble" role="status">{trouble}</p>}
      <nav className="remote" aria-label="리모컨" data-open={open || undefined} onClick={letGo}>
        {open ? (
          <>
            <Deck index={index} stopped={stopped} onPlay={runs ? play : undefined} onNext={() => goForward(speech)} />
            <span className="count">{index + 1} / {ids.length}</span>
            <Switches {...talk} />
            <FullButton />
            {index > 0 && <button onClick={() => show(0)} title="Home">처음부터</button>}
            {/* 강연 화면의 스타일이 돌아간 페이지와 섞이지 않게 새로 연다 */}
            <a href="/arthistory/story">글로 읽기</a>
            <a href="/arthistory" onClick={leave}>종료</a>
          </>
        ) : (
          stopped && <PlayButton stopped onPlay={play} />
        )}
        <button className="gear" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "리모컨 접기" : "리모컨 펼치기"}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M10.2 4.2L10.4 1.1L13.6 1.1L13.8 4.2L16.2 5.2L18.5 3.2L20.8 5.5L18.8 7.8L19.8 10.2L22.9 10.4L22.9 13.6L19.8 13.8L18.8 16.2L20.8 18.5L18.5 20.8L16.2 18.8L13.8 19.8L13.6 22.9L10.4 22.9L10.2 19.8L7.8 18.8L5.5 20.8L3.2 18.5L5.2 16.2L4.2 13.8L1.1 13.6L1.1 10.4L4.2 10.2L5.2 7.8L3.2 5.5L5.5 3.2L7.8 5.2zM12 8.4a3.6 3.6 0 1 0 0 7.2a3.6 3.6 0 1 0 0-7.2z" /></svg>
        </button>
      </nav>
    </main>
  );
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** 발표자가 보는 화면. 대본과 시계, 지금 화면과 다음 화면 */
export function Notes({ speech }: { speech: Speech[] }) {
  const talk = useTalk(speech);
  const { now: index, caption, voice, line } = talk;
  const [clockOn, setClockOn] = useState(false);
  const [spent, setSpent] = useState(0);
  const [recording, setRecording] = useState(false);
  const script = useRef<HTMLDivElement>(null);
  useKeys(speech);
  useEffect(() => {
    if (!clockOn) return;
    const from = Date.now() - spent * 1000;
    const tick = setInterval(() => setSpent((Date.now() - from) / 1000), 500);
    return () => clearInterval(tick);
    // spent는 켤 때의 값만 쓴다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clockOn]);
  useEffect(() => {
    script.current?.scrollTo(0, 0);
  }, [index]);

  const cue = speech[index];
  const next = speech[index + 1];
  const plan = speech.slice(0, index).reduce((sum, { seconds }) => sum + seconds, 0);
  const total = speech.reduce((sum, { seconds }) => sum + seconds, 0);
  const late = Math.round(spent - plan);
  const sections = [...new Set(speech.map(({ section }) => section))];
  return (
    <main className="podium" data-recording={recording || undefined} onClick={letGo}>
      <header>
        <button onClick={() => setClockOn(!clockOn)}>{clockOn ? "시계 멈춤" : spent ? "이어서" : "시계 시작"}</button>
        <strong>{clock(spent)}</strong>
        <span>
          예정 {clock(plan)} / {clock(total)}
        </span>
        {spent > 0 && Math.abs(late) > 20 && <span className={late > 0 ? "late" : "early"}>{clock(Math.abs(late))} {late > 0 ? "늦음" : "빠름"}</span>}
        {spent > 0 && !clockOn && <button onClick={() => setSpent(0)}>처음으로</button>}
        <label>
          이동{" "}
          <select value={cue.section} onChange={(event) => show(speech.findIndex(({ section }) => section === event.target.value))}>
            {sections.map((section) => (
              <option key={section}>{section}</option>
            ))}
          </select>
        </label>
        <button onClick={() => show(ids.indexOf("end-1"))}>계보도</button>
        <Switches {...talk} />
        {/* 파일로 저장하므로 이 컴퓨터에서 띄운 화면에서만 된다 */}
        {process.env.NODE_ENV === "development" && (
          <button
            onClick={() => {
              setRecording(!recording);
              // 옆 창의 음악이 마이크에 들어가지 않게 함께 끈다
              change({ voice: false, music: false });
            }}
            aria-pressed={recording}
          >
            녹음 {recording ? "끝내기" : "하기"}
          </button>
        )}
      </header>
      <div className="script" ref={script}>
        <p className="action">{cue.action}</p>
        {cue.say.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {cue.tips.map((tip) => (
          <p key={tip} className="tip">{tip}</p>
        ))}
      </div>
      <aside>
        {/* 창 크기로 그린 화면을 줄여 보여 준다 */}
        <div className="mirror" inert>
          <div>
            <Stage cue={cue} line={line} pace={paceOf(cue, talk)} paused={talk.paused} />
          </div>
        </div>
        {(caption || voice) && (
          <p className="now-caption">
            {voice ? "소리" : "자막"} {line + 1} / {cue.captions.length}: {cue.captions[line].text}
          </p>
        )}
        {recording ? (
          <Recorder speech={speech} />
        ) : (
          <>
            <p>다음 화면</p>
            <p className="next">{next ? next.action : "마지막 화면입니다"}</p>
            {next && <p className="lead">{next.say[0].slice(0, 60)}…</p>}
          </>
        )}
      </aside>
      <footer>
        <Deck index={index} stopped={talk.paused} onPlay={caption || voice ? togglePause : undefined} onNext={() => goForward(speech)} />
        <span>
          {index + 1} / {speech.length}
        </span>
      </footer>
    </main>
  );
}
