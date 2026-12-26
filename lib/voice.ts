/** 녹음한 소리를 다듬는다. 브라우저에서만 쓴다 */

const FRAME = 0.02;
const db = (value: number) => 20 * Math.log10(Math.max(value, 1e-5));

export type Trimmed = { wav: Blob; seconds: number; cuts: number[]; /** 녹음이 찌그러질 만큼 컸다 */ loud: boolean; /** 많이 키워야 할 만큼 작았다 */ quiet: boolean };

/**
 * 앞뒤 침묵을 자르고 크기를 고르게 맞춘 뒤, 말이 쉬는 곳에서 자막 넘길 때를 찾는다.
 * weights는 자막 한 장씩의 글자 수. 말소리가 없으면 undefined
 */
export async function polish(sound: Blob, weights: number[]): Promise<Trimmed | undefined> {
  const context = new AudioContext();
  const buffer = await context.decodeAudioData(await sound.arrayBuffer()).finally(() => context.close());
  const rate = buffer.sampleRate;
  // 마이크에 따라 한쪽에만 소리가 들어와서 합친다
  const mono = new Float32Array(buffer.length);
  for (let c = 0; c < buffer.numberOfChannels; c++) buffer.getChannelData(c).forEach((value, i) => (mono[i] += value / buffer.numberOfChannels));
  // 녹음 버튼을 누르는 소리를 뺀다
  const edge = Math.round(0.12 * rate);
  const raw = mono.subarray(edge, Math.max(edge, mono.length - edge));

  const size = Math.round(FRAME * rate);
  const levels = Array.from({ length: Math.floor(raw.length / size) }, (_, i) => db(Math.sqrt(raw.subarray(i * size, (i + 1) * size).reduce((sum, value) => sum + value * value, 0) / size)));
  if (levels.length < 15) return;
  const sorted = [...levels].sort((a, b) => a - b);
  const [floor, talk] = [sorted[Math.floor(levels.length * 0.05)], sorted[Math.floor(levels.length * 0.9)]];
  if (talk < -55 || talk - floor < 8) return;
  const line = Math.min(Math.max(floor + 10, talk - 32), talk - 12);
  const spoken = (i: number) => levels[i] > line && levels[i + 1] > line && levels[i + 2] > line;
  const first = levels.findIndex((_, i) => spoken(i));
  const last = levels.findLastIndex((_, i) => spoken(i)) + 3;
  if (first < 0) return;
  const from = Math.max(0, first * size - Math.round(0.15 * rate));
  const to = Math.min(raw.length, last * size + Math.round(0.3 * rate));
  const cut = raw.slice(from, to);

  // 말하는 부분의 평균을 -20dB로. 가장 큰 소리는 찌그러지지 않게 한다
  const voiced = levels.filter((level) => level > line);
  const average = 10 * Math.log10(voiced.reduce((sum, level) => sum + 10 ** (level / 10), 0) / voiced.length);
  const peak = cut.reduce((max, value) => Math.max(max, Math.abs(value)), 0);
  const gain = Math.min(10 ** ((-20 - average) / 20), 0.89 / peak);
  const fade = Math.round(0.01 * rate);
  const seconds = cut.length / rate;

  // 쉬는 곳: 0.14초 넘게 조용한 구간
  const rests: { at: number; long: number }[] = [];
  for (let i = first, start = -1; i <= last; i++) {
    const still = i < last && levels[i] <= line;
    if (still && start < 0) start = i;
    if (!still && start >= 0) {
      if ((i - start) * FRAME >= 0.14) rests.push({ at: ((start + i) / 2) * FRAME - from / rate, long: (i - start) * FRAME });
      start = -1;
    }
  }
  // 글자 수로 어림한 때에서 가까운 쉼을 고르고, 남은 시간을 다시 나눈다
  const cuts: number[] = [];
  let past = 0;
  for (let i = 0; i < weights.length - 1; i++) {
    const rest = weights.slice(i).reduce((sum, value) => sum + value, 0);
    const span = ((seconds - past) * weights[i]) / rest;
    const guess = past + span;
    const reach = Math.max(1.2, span * 0.4);
    const score = ({ at, long }: { at: number; long: number }) => Math.abs(at - guess) - long * 2;
    const [best] = rests.filter(({ at }) => at > past + 0.4 && Math.abs(at - guess) < reach).sort((a, b) => score(a) - score(b));
    past = best?.at ?? guess;
    cuts.push(Number(past.toFixed(2)));
  }

  const view = new DataView(new ArrayBuffer(44 + cut.length * 2));
  const word = (at: number, text: string) => [...text].forEach((letter, i) => view.setUint8(at + i, letter.charCodeAt(0)));
  word(0, "RIFF");
  view.setUint32(4, 36 + cut.length * 2, true);
  word(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  word(36, "data");
  view.setUint32(40, cut.length * 2, true);
  cut.forEach((value, i) => {
    const soft = Math.min(1, i / fade, (cut.length - i) / fade);
    view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, value * gain * soft)) * 32767, true);
  });
  return { wav: new Blob([view], { type: "audio/wav" }), seconds: Number(seconds.toFixed(2)), cuts, loud: peak > 0.985, quiet: average < -42 };
}
