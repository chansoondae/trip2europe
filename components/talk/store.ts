import { useSyncExternalStore } from "react";
import { screens } from "@/data/talk";
import type { Speech, Take } from "@/lib/talk";

export const ids = Object.keys(screens);
/** line은 지금 읽는 문장(자막 한 장)의 순서 */
export type State = { now: number; line: number; caption: boolean; voice: boolean; /** 배경 음악 */ music: boolean; speed: number; /** 자막과 소리를 잠시 멈췄다 */ paused: boolean; /** 이 창을 연 뒤 새로 녹음하거나 지운 것 */ takes: Record<string, Take | null> };
const first: State = { now: 0, line: 0, caption: false, voice: false, music: false, speed: 1, paused: false, takes: {} };
/** 자막과 소리, 음악은 켜진 채로 시작한다. 바꾸면 이 브라우저에 저장해 다음에도 그대로 쓴다 */
type Settings = Pick<State, "caption" | "voice" | "music" | "speed">;
const usual: Settings = { caption: true, voice: true, music: true, speed: 1 };
const saved = (): Settings => ({ ...usual, ...JSON.parse(localStorage.getItem("talk-settings") ?? "{}") });
/** 보던 곳은 48시간 동안 이 브라우저에 남긴다. 마지막 화면까지 봤으면 처음부터 */
const KEEP = 48 * 60 * 60 * 1000;
function lastPlace(): Pick<State, "now" | "line"> {
  const { id, line = 0, at = 0 } = JSON.parse(localStorage.getItem("talk-place") ?? "{}") as { id?: string; line?: number; at?: number };
  const kept = Date.now() - at < KEEP ? ids.indexOf(id ?? "") : -1;
  // 새로고침했거나 특정 화면 주소로 열었으면 주소가 먼저다
  const asked = ids.indexOf(location.hash.slice(1));
  if (asked >= 0) return { now: asked, line: asked === kept ? line : 0 };
  return kept < 0 || kept === ids.length - 1 ? { now: 0, line: 0 } : { now: kept, line };
}
const listeners = new Set<() => void>();
let channel: BroadcastChannel | undefined;
let state = first;
export const now = () => state;

export function change(next: Partial<State>, tell = true) {
  state = { ...state, ...next };
  history.replaceState(null, "", `#${ids[state.now]}`);
  localStorage.setItem("talk-place", JSON.stringify({ id: ids[state.now], line: state.line, at: Date.now() }));
  // 바뀐 것만 보낸다. 방금 연 창의 빈 값이 다른 창의 녹음 기록을 덮지 않는다
  if (tell) channel?.postMessage(next);
  listeners.forEach((run) => run());
}
export const show = (next: number) => change({ now: Math.min(ids.length - 1, Math.max(0, next)), line: 0 });
export function set(next: Partial<Settings>) {
  localStorage.setItem("talk-settings", JSON.stringify({ ...saved(), ...next }));
  change(next);
}
export const toggleCaption = () => set({ caption: !state.caption });
/** 멈추거나 이어 간다. 자막도 소리도 꺼져 있으면 멈출 것이 없다 */
export const togglePause = () => change({ paused: !state.paused });
export const toggleVoice = () => set({ voice: !state.voice });
export const toggleMusic = () => set({ music: !state.music });

/** 발표 화면과 발표자 화면은 같은 브라우저 안에서 서로 상태를 알린다. 새로 열면 보던 곳에서 시작한다 */
function subscribe(run: () => void) {
  if (!listeners.size) {
    channel = new BroadcastChannel("art-history-talk");
    channel.onmessage = ({ data }) => (data === "where" ? channel?.postMessage(state) : change(data, false));
    state = { ...first, ...lastPlace(), ...saved() };
    channel.postMessage("where");
  }
  listeners.add(run);
  return () => {
    listeners.delete(run);
    if (!listeners.size) channel?.close();
  };
}
export function useTalk(speech: Speech[]): State {
  const talk = useSyncExternalStore(subscribe, () => state, () => first);
  // 저장해 둔 뒤에 대본이 짧아졌으면 마지막 문장으로
  return { ...talk, line: Math.min(talk.line, speech[talk.now].captions.length - 1) };
}

/** 이 화면의 녹음. 대본이 바뀌어 말이 달라졌으면 old */
export function takeOf(cue: Speech, takes: State["takes"]): (Take & { old: boolean }) | undefined {
  const take = cue.id in takes ? takes[cue.id] : cue.take;
  return take ? { ...take, old: take.text !== cue.say.join(" ") } : undefined;
}

/** 자막이 넘어가는 때(초). 대본의 문장 수가 바뀌었으면 똑같이 나눈다 */
export const cutsOf = ({ captions }: Speech, { cuts, seconds }: Take) => (cuts.length === captions.length - 1 ? cuts : captions.slice(1).map((_, i) => ((i + 1) / captions.length) * seconds));

/** 지금 자막을 읽는 데 걸리는 시간(초) */
export function paceOf(cue: Speech, { line, voice, speed, takes }: State) {
  const take = voice ? takeOf(cue, takes) : undefined;
  if (!take) return (cue.captions[line]?.seconds ?? 0) / speed;
  const starts = [0, ...cutsOf(cue, take), take.seconds];
  return (starts[line + 1] - starts[line]) / speed;
}
