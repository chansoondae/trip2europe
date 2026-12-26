"use client";

import { useEffect, useRef, useState } from "react";
import { change, ids, now, show, takeOf, useTalk } from "@/components/talk/store";
import type { Speech, Take } from "@/lib/talk";
import { polish } from "@/lib/voice";

const builtIn = /macbook|내장|built-in/i;
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
const why = (error: Error) =>
  error.name === "NotAllowedError"
    ? "마이크를 쓸 수 없습니다. 주소창 왼쪽의 설정과 맥의 시스템 설정 > 개인정보 보호 및 보안 > 마이크에서 이 브라우저를 허용해 주세요."
    : error.name === "NotFoundError"
      ? "마이크를 찾지 못했습니다. 연결을 확인해 주세요."
      : `마이크를 열지 못했습니다. ${error.message}`;

/** 화면 하나씩 녹음한다. 멈추거나 다음 화면으로 넘어가면 저절로 저장된다 */
export default function Recorder({ speech }: { speech: Speech[] }) {
  const { now: index, takes } = useTalk(speech);
  const cue = speech[index];
  const take = takeOf(cue, takes);
  const [mic, setMic] = useState(() => ({ id: localStorage.getItem("talk-mic") ?? "" }));
  const [mics, setMics] = useState<MediaDeviceInfo[]>([]);
  const [stream, setStream] = useState<MediaStream>();
  const [on, setOn] = useState(false);
  const [spent, setSpent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState<{ text: string; warn?: boolean }>({ text: "" });
  const recorder = useRef<MediaRecorder>(null);
  const player = useRef<HTMLAudioElement>(null);
  const bar = useRef<HTMLElement>(null);

  // 마이크를 연다. 통화용 보정은 목소리를 뭉개서 끈다
  useEffect(() => {
    let gone = false;
    let opened: MediaStream | undefined;
    const list = async () => {
      const devices = await navigator.mediaDevices.enumerateDevices();
      if (!gone) setMics(devices.filter(({ kind, deviceId }) => kind === "audioinput" && deviceId && deviceId !== "default"));
    };
    const open = async (id: string, retry: boolean): Promise<MediaStream> => {
      try {
        return await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, ...(id && { deviceId: { exact: id } }) } });
      } catch (error) {
        const { name } = error as Error;
        // 방금 꽂았거나 바꾸는 중이면 바로 안 열릴 때가 있어 한 번 더 해 본다
        if (retry && name !== "NotAllowedError" && !gone) {
          await new Promise((next) => setTimeout(next, 600));
          return open(id, false);
        }
        throw error;
      }
    };
    open(mic.id, true)
      .then((got) => {
        opened = got;
        if (gone) return got.getTracks().forEach((track) => track.stop());
        got.getAudioTracks()[0].onended = () => {
          setStream(undefined);
          setMessage({ text: "마이크 연결이 끊겼습니다. 다시 연결하고 마이크를 눌러 주세요.", warn: true });
        };
        setStream(got);
      })
      .catch((error: Error) => {
        if (gone) return;
        const missing = mic.id && ["OverconstrainedError", "NotFoundError"].includes(error.name);
        setMessage({ text: missing ? "그 마이크가 연결되어 있지 않습니다. 위에서 쓸 마이크를 눌러 주세요." : why(error), warn: true });
      })
      .finally(list);
    navigator.mediaDevices.addEventListener("devicechange", list);
    return () => {
      gone = true;
      navigator.mediaDevices.removeEventListener("devicechange", list);
      if (recorder.current?.state === "recording") recorder.current.stop();
      opened?.getTracks().forEach((track) => track.stop());
    };
  }, [mic]);
  const pick = (id: string) => {
    localStorage.setItem("talk-mic", id);
    setStream(undefined);
    setMessage({ text: "" });
    // 같은 마이크를 다시 눌러도 새로 연다
    setMic({ id });
  };

  // 소리 크기 막대
  useEffect(() => {
    if (!stream) return;
    const context = new AudioContext();
    const meter = context.createAnalyser();
    context.createMediaStreamSource(stream).connect(meter);
    const wave = new Float32Array(meter.fftSize);
    let frame = 0;
    let shown = 0;
    const draw = () => {
      meter.getFloatTimeDomainData(wave);
      const peak = wave.reduce((max, value) => Math.max(max, Math.abs(value)), 0);
      shown = Math.max(shown * 0.92, Math.min(1, Math.max(0, 1 + (20 * Math.log10(peak + 1e-5)) / 60)));
      if (bar.current) {
        bar.current.style.transform = `scaleX(${shown})`;
        bar.current.toggleAttribute("data-loud", shown > 0.97);
      }
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(frame);
      context.close();
    };
  }, [stream]);

  const save = async (of: Speech, sound: Blob) => {
    setMessage({ text: "저장하는 중" });
    try {
      const done = await polish(sound, of.captions.map(({ seconds }) => seconds));
      if (!done) return setMessage({ text: "말소리가 들어오지 않아 저장하지 않았습니다. 위에서 다른 마이크를 눌러 보세요.", warn: true });
      const form = new FormData();
      form.set("sound", done.wav, "take.wav");
      form.set("about", JSON.stringify({ seconds: done.seconds, cuts: done.cuts, text: of.say.join(" ") }));
      const answer = await fetch(`/arthistory/talk/record?id=${of.id}`, { method: "POST", body: form });
      if (!answer.ok) throw new Error(`${answer.status}`);
      const saved = (await answer.json()) as Take;
      change({ takes: { ...now().takes, [of.id]: saved } });
      const which = `${ids.indexOf(of.id) + 1}번 화면을 저장했습니다. ${clock(saved.seconds)}`;
      if (done.loud) setMessage({ text: `${which}. 소리가 너무 커서 찌그러졌을 수 있습니다. 마이크에서 조금 떨어져 주세요.`, warn: true });
      else if (done.quiet) setMessage({ text: `${which}. 소리가 작습니다. 마이크에 더 가까이 말해 주세요.`, warn: true });
      else setMessage({ text: which });
    } catch (error) {
      // 파일로 못 남겼으면 녹음이 사라지지 않게 내려받을 수 있게 한다
      const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(sound), download: `${of.id}.${sound.type.includes("mp4") ? "m4a" : "webm"}` });
      link.click();
      setMessage({ text: `저장하지 못해 다운로드 폴더에 받아 두었습니다. (${(error as Error).message})`, warn: true });
    }
  };

  const toggle = () => {
    if (recorder.current?.state === "recording") return recorder.current.stop();
    if (!stream) return;
    if (!stream.active) return setMessage({ text: "마이크 연결이 끊겼습니다. 다시 연결하고 마이크를 눌러 주세요.", warn: true });
    player.current?.pause();
    const of = cue;
    const type = ["audio/webm;codecs=opus", "audio/mp4"].find((kind) => MediaRecorder.isTypeSupported(kind));
    const made = new MediaRecorder(stream, { mimeType: type, audioBitsPerSecond: 256000 });
    const parts: Blob[] = [];
    made.ondataavailable = ({ data }) => parts.push(data);
    made.onstart = () => {
      setSpent(0);
      setOn(true);
      setMessage({ text: "" });
    };
    made.onstop = () => {
      setOn(false);
      void save(of, new Blob(parts, { type: made.mimeType }));
    };
    recorder.current = made;
    made.start();
  };

  const listen = () => {
    if (player.current && !player.current.paused) return player.current.pause();
    if (!take || on) return;
    const audio = new Audio(take.src);
    player.current = audio;
    audio.onplay = () => setPlaying(true);
    audio.onpause = () => setPlaying(false);
    void audio.play();
  };

  const remove = async () => {
    player.current?.pause();
    const answer = await fetch(`/arthistory/talk/record?id=${cue.id}`, { method: "DELETE" });
    if (!answer.ok) return setMessage({ text: "지우지 못했습니다.", warn: true });
    change({ takes: { ...now().takes, [cue.id]: null } });
    setMessage({ text: "이 화면은 다시 유나가 읽습니다." });
  };

  // 녹음하다가 다음으로 넘어가면 거기까지 저장한다
  useEffect(
    () => () => {
      if (recorder.current?.state === "recording") recorder.current.stop();
      player.current?.pause();
    },
    [index],
  );
  useEffect(() => {
    if (!on) return;
    const from = Date.now();
    const tick = setInterval(() => setSpent((Date.now() - from) / 1000), 250);
    return () => clearInterval(tick);
  }, [on]);
  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat || (event.target as Element).closest("select")) return;
      if (event.code === "KeyR") toggle();
      else if (event.code === "KeyP") listen();
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  });

  const track = stream?.getAudioTracks()[0];
  // 기본 마이크로 열면 번호가 default라서, 같은 기계를 목록에서 찾는다
  const { deviceId, groupId } = track?.getSettings() ?? {};
  const using = track && (mics.find((each) => each.deviceId === deviceId) ?? mics.find((each) => each.groupId === groupId) ?? mics.find(({ label }) => track.label.endsWith(label)));
  const others = mics.some(({ label }) => !builtIn.test(label));
  const list = speech.map((each) => takeOf(each, takes));
  const empty = list.findIndex((each, i) => !each && i !== index);
  return (
    <section className="recorder" aria-label="녹음">
      <div className="mics" role="group" aria-label="마이크 고르기">
        {mics.map((each) => (
          <button key={each.deviceId} onClick={() => pick(each.deviceId)} disabled={on} aria-pressed={each === using}>
            {each === using && "✓ "}
            {each.label || "이름 없는 마이크"}
          </button>
        ))}
        {!track && !message.warn && <p>마이크를 여는 중입니다. 브라우저가 물으면 허용을 눌러 주세요.</p>}
        {track && !using && <p>지금: {track.label}</p>}
      </div>
      {track && builtIn.test(track.label) && others && <p className="warn">지금은 맥북 내장 마이크입니다. 위에서 연결한 마이크를 눌러 주세요.</p>}
      <div className="meter" aria-hidden="true">
        <i ref={bar} />
      </div>
      <div className="keys">
        <button className="rec" data-on={on || undefined} onClick={toggle} disabled={!stream}>{on ? `멈추고 저장 ${clock(spent)}` : take ? "다시 녹음 (R)" : "녹음 (R)"}</button>
        <button onClick={listen} disabled={!take || on}>{playing ? "멈춤" : "들어 보기 (P)"}</button>
        <button onClick={remove} disabled={!take || on}>지우기</button>
      </div>
      <p role="status" className={message.warn ? "warn" : undefined}>{message.text || (take?.old ? "녹음한 뒤에 대본이 바뀌었습니다. 다시 녹음해 주세요." : take ? `녹음해 두었습니다. ${clock(take.seconds)}` : `예상 ${clock(cue.seconds)}`)}</p>
      <div className="keys">
        <strong>
          {list.filter(Boolean).length} / {speech.length} 녹음
        </strong>
        {empty >= 0 && <button onClick={() => show(list.findIndex((each, i) => !each && i > index) >= 0 ? list.findIndex((each, i) => !each && i > index) : empty)}>안 한 화면으로</button>}
      </div>
      <div className="cells">
        {list.map((each, i) => (
          <button key={ids[i]} onClick={() => show(i)} data-done={each ? (each.old ? "old" : "yes") : undefined} aria-current={i === index || undefined} aria-label={`${i + 1}번 화면${each ? ", 녹음함" : ""}`}>{i + 1}</button>
        ))}
      </div>
    </section>
  );
}
