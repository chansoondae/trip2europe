import { useEffect, useState } from "react";
import { ids } from "@/components/talk/store";
import { music, type Tune } from "@/data/talk";
import lengths from "@/data/talk-music.json";

/** 말 뒤에 깔릴 때와 음악만 나올 때의 크기. 녹음한 목소리보다 17데시벨쯤 작다 */
const UNDER = 0.13;
const ALONE = 0.45;
/** 곡이 바뀔 때 겹치는 시간(초) */
const CROSS = 2.5;
/** 멈추거나 이어 갈 때 잦아드는 시간(초) */
const HUSH = 0.4;
/** 파일 앞을 조금 비켜 되풀이한다. 파일 끝에 앞부분을 0.5초 더 붙여 두어 이음매가 없다 */
const SKIP = 0.2;

const tuneOf = (index: number) => ids.slice(0, index + 1).reduce<Tune>((tune, id) => music[id] ?? tune, "open");
const nextOf = (index: number) => ids.slice(index + 1).map((id) => music[id]).find((tune) => tune && tune !== tuneOf(index));

type Playing = { tune: Tune; source: AudioBufferSourceNode; gain: GainNode };
/** 음악 한 줄기. 아이폰은 audio 태그의 크기를 바꿀 수 없어 웹 오디오로 튼다 */
function makePlayer() {
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);
  const got = new Map<Tune, Promise<AudioBuffer>>();
  let playing: Playing | undefined;
  let wanted: Tune | undefined;
  let rest = 0;
  const load = (tune: Tune) => {
    const known = got.get(tune);
    if (known) return known;
    const made = fetch(`/talk/music/${tune}.m4a`)
      .then((answer) => (answer.ok ? answer.arrayBuffer() : Promise.reject(new Error(`${answer.status}`))))
      .then((file) => context.decodeAudioData(file));
    got.set(tune, made);
    // 못 받았으면 다음에 다시 받는다
    made.catch(() => got.delete(tune));
    return made;
  };
  const glide = (gain: AudioParam, to: number, seconds: number) => {
    const at = context.currentTime;
    gain.cancelScheduledValues(at);
    gain.setValueAtTime(gain.value, at);
    gain.linearRampToValueAtTime(to, at + seconds);
  };
  return {
    async play(tune: Tune, next?: Tune) {
      wanted = tune;
      // 풀어 놓은 소리는 자리를 많이 차지해 지금 것과 다음 것만 둔다
      for (const old of got.keys()) if (old !== tune && old !== next) got.delete(old);
      try {
        const buffer = await load(tune);
        if (wanted !== tune || playing?.tune === tune || context.state === "closed") return;
        const [source, gain] = [context.createBufferSource(), context.createGain()];
        Object.assign(source, { buffer, loop: true, loopStart: SKIP, loopEnd: SKIP + lengths[tune] });
        gain.gain.value = 0;
        source.connect(gain).connect(master);
        source.start(0, SKIP);
        glide(gain.gain, 1, playing ? CROSS : HUSH);
        if (playing) {
          glide(playing.gain.gain, 0, CROSS);
          playing.source.stop(context.currentTime + CROSS);
        }
        playing = { tune, source, gain };
        if (next) await load(next);
      } catch {
        // 음악을 못 받아도 강연은 그대로 간다
      }
    },
    volume(to: number) {
      clearTimeout(rest);
      if (to) void context.resume();
      glide(master.gain, to, to ? HUSH * 2 : HUSH);
      // 다 잦아든 뒤에 멈춰 두면 그 자리에서 이어진다
      if (!to) rest = window.setTimeout(() => void context.suspend(), HUSH * 1000 + 100);
    },
    wake: () => void context.resume(),
    close() {
      clearTimeout(rest);
      void context.close();
    },
  };
}

/** 시대가 바뀔 때마다 곡을 바꿔 깐다 */
export function useMusic(index: number, on: boolean, voice: boolean) {
  const [player, setPlayer] = useState<ReturnType<typeof makePlayer>>();
  useEffect(() => {
    if (!on || player) return;
    // 끄고 듣는 사람은 내려받지 않게, 처음 켤 때 만든다
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlayer(makePlayer());
  }, [on, player]);
  useEffect(() => () => player?.close(), [player]);
  const [tune, next] = [tuneOf(index), nextOf(index)];
  useEffect(() => {
    if (on) void player?.play(tune, next);
  }, [player, on, tune, next]);
  useEffect(() => {
    player?.volume(on ? (voice ? UNDER : ALONE) : 0);
    if (!on || !player) return;
    // 브라우저는 사람이 한 번 누르기 전에는 소리를 막는다
    window.addEventListener("pointerdown", player.wake);
    window.addEventListener("keydown", player.wake);
    return () => {
      window.removeEventListener("pointerdown", player.wake);
      window.removeEventListener("keydown", player.wake);
    };
  }, [player, on, voice]);
}
