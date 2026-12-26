/**
 * 강연 배경 음악을 만든다. 모두 여기서 새로 지은 곡이고 악기 소리도 직접 합성하므로 저작권 걱정이 없다.
 * node scripts/talk-music.mjs          모두 만든다
 * node scripts/talk-music.mjs mona sun 적은 곡만 만든다. 나눠서 동시에 돌리면 빠르다
 * node scripts/talk-music.mjs --check  소리를 만들지 않고 서로 부딪치는 음만 찾는다
 * public/talk/music/곡.m4a와 길이를 적은 data/talk-music.json이 나온다. 맥의 afconvert를 쓴다.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SR = 44100;
const TAU = Math.PI * 2;
/** 되풀이가 이어지도록 앞부분을 뒤에 조금 더 붙여 둔다(초). components/talk/music.ts와 같은 값 */
const LAP = 0.5;

let seed = 1;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const noise = () => rand() * 2 - 1;

// ── 음이름 ──
const steps = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const pitch = (name) => {
  const [, letter, sign, octave] = name.match(/^([A-G])([#b]?)(-?\d)$/);
  return 12 * (Number(octave) + 1) + steps[letter] + (sign === "#" ? 1 : sign === "b" ? -1 : 0);
};
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const shapes = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11], sus: [0, 5, 7], add9: [0, 4, 7, 14], m9: [0, 3, 7, 10, 14], M9: [0, 4, 7, 11, 14], 9: [0, 4, 7, 10, 14], 6: [0, 4, 7, 9], 5: [0, 7, 12], dim: [0, 3, 6] };
/** "Dm7"을 음으로. low보다 낮지 않은 자리에 쌓는다 */
const chord = (name, low) => {
  const [, root, shape] = name.match(/^([A-G][#b]?)(.*)$/);
  let base = pitch(`${root}2`);
  while (base < low) base += 12;
  while (base - 12 >= low) base -= 12;
  return shapes[shape].map((step) => base + step);
};
/** low부터 한 옥타브 안으로 모은 화음. 화음이 바뀌어도 손이 덜 움직인다 */
const close = (name, low) => [...new Set(chord(name, low).map((midi) => low + ((((midi - low) % 12) + 12) % 12)))].sort((a, b) => a - b);

// ── 악기. 음 하나를 만들어 돌려준다 ──
const env = (i, length, attack, release) => Math.min(1, i / (attack * SR)) * Math.min(1, (length - i) / (release * SR));
/** 배음의 크기로 한 주기를 그려 두고 읽는다. 여럿이 함께 켜는 소리는 조금씩 어긋나게 겹친다 */
function wave(midi, seconds, { amp, voices = 1, detune = 0, vibrato = 0.004, rate = 5.2, delay = 0.4, attack, release, breath = 0 }) {
  const f = hz(midi);
  const table = new Float32Array(2049);
  const top = Math.min(40, Math.floor(9000 / f));
  let power = 0;
  for (let n = 1; n <= top; n++) {
    const a = amp(n, n * f);
    power += a * a;
    const phase = rand() * TAU;
    for (let i = 0; i <= 2048; i++) table[i] += a * Math.sin((TAU * n * i) / 2048 + phase);
  }
  const length = Math.round((seconds + release) * SR);
  const out = new Float32Array(length);
  const scale = 1 / Math.sqrt(power * voices);
  for (let v = 0; v < voices; v++) {
    const off = voices > 1 ? 2 ** (((v / (voices - 1)) * 2 - 1) * (detune / 1200)) : 1;
    const [speed, phase] = [rate * (0.9 + rand() * 0.2), rand() * TAU];
    let at = rand() * 2048;
    for (let i = 0; i < length; i++) {
      const deep = vibrato * Math.min(1, i / (delay * SR + 1));
      at += ((f * off * 2048) / SR) * (1 + deep * Math.sin((TAU * speed * i) / SR + phase));
      if (at >= 2048) at -= 2048;
      const k = at | 0;
      out[i] += (table[k] + (table[k + 1] - table[k]) * (at - k)) * scale;
    }
  }
  let [low, band] = [0, 0];
  for (let i = 0; i < length; i++) {
    if (breath) {
      const g = Math.min(0.9, (TAU * f * 1.5) / SR);
      low += g * band;
      band += g * (noise() - low - 0.6 * band);
      out[i] += band * breath;
    }
    const e = env(i, length, attack, release);
    out[i] *= e * e * (3 - 2 * e);
  }
  return out;
}
/** 저절로 잦아드는 배음들. [비율, 크기, 잦아드는 시간] */
function ring(midi, seconds, parts, { attack = 0.002, release = 0.3, knock = 0 } = {}) {
  const f = hz(midi);
  const longest = Math.max(...parts.map(([, , t]) => t));
  const length = Math.round(Math.min(seconds + release, longest * 5) * SR);
  const out = new Float32Array(length);
  for (const [ratio, a, t] of parts) {
    if (f * ratio > 14000) continue;
    const turn = (TAU * f * ratio) / SR;
    const phase = rand() * TAU;
    const fall = Math.exp(-1 / (t * SR));
    let level = a;
    for (let i = 0; i < length; i++, level *= fall) out[i] += level * Math.sin(turn * i + phase);
  }
  let soft = 0;
  for (let i = 0; i < length; i++) {
    if (knock) out[i] += (soft += 0.12 * (noise() - soft)) * knock * Math.exp(-i / (0.012 * SR));
    out[i] *= env(i, length, attack, release);
  }
  return out;
}
const bump = (f, at, width) => Math.exp(-(((f - at) / width) ** 2));
const softPiano = (midi, seconds) => {
  const f = hz(midi);
  const long = 3.2 * (262 / f) ** 0.55;
  const parts = [];
  for (let n = 1; n <= 14; n++) {
    const ratio = n * Math.sqrt(1 + 0.0004 * n * n);
    const a = Math.exp(-0.42 * (n - 1)) * Math.exp(-(f * n) / 4200) * (n % 7 ? 1 : 0.3);
    parts.push([ratio * 1.0004, a * 0.42, long / (1 + 0.35 * n)], [ratio * 0.9997, a * 0.2, (long * 1.9) / (1 + 0.3 * n)]);
  }
  return ring(midi, seconds, parts, { attack: 0.006, release: 0.45, knock: 0.25 });
};
const brass = (n, f) => Math.exp(-f / 900) + (n === 1 ? 0.4 : 0);
const instruments = {
  piano: softPiano,
  /** 피아노보다 둥글고 오래 남는다 */
  felt: (m, s) => ring(m, s + 0.3, [[1, 0.5, 2.2 * (262 / hz(m)) ** 0.4], [1.0005, 0.25, 3.4 * (262 / hz(m)) ** 0.4], [2.001, 0.14, 1], [3.004, 0.05, 0.6], [4.01, 0.02, 0.4]], { attack: 0.012, release: 0.7, knock: 0.08 }),
  strings: (m, s) => wave(m, s, { amp: (n, f) => (1 / n) * Math.exp(-f / 2200), voices: 6, detune: 11, attack: 0.45, release: 0.7 }),
  marcato: (m, s) => wave(m, s, { amp: (n, f) => (1 / n) * Math.exp(-f / 2600), voices: 5, detune: 9, attack: 0.05, release: 0.25 }),
  cello: (m, s) => wave(m, s, { amp: (n, f) => (1 / n) * (0.25 + bump(f, 260, 130) + 0.8 * bump(f, 620, 260) + 0.35 * bump(f, 1500, 500)), vibrato: 0.0065, rate: 5, delay: 0.7, attack: 0.16, release: 0.35, breath: 0.012 }),
  choir: (m, s) => wave(m, s, { amp: (n, f) => (0.12 + bump(f, 420, 200) + 0.45 * bump(f, 850, 220) + 0.1 * bump(f, 2600, 500)) / n ** 0.4, voices: 7, detune: 16, vibrato: 0.006, attack: 0.5, release: 0.8, breath: 0.02 }),
  flute: (m, s) => wave(m, s, { amp: (n) => [0, 1, 0.32, 0.14, 0.05, 0.02][n] ?? 0, vibrato: 0.005, delay: 0.5, attack: 0.07, release: 0.16, breath: 0.06 }),
  recorder: (m, s) => wave(m, s, { amp: (n) => [0, 1, 0.08, 0.2, 0.03, 0.05][n] ?? 0, vibrato: 0.0025, delay: 0.5, attack: 0.04, release: 0.09, breath: 0.05 }),
  clarinet: (m, s) => wave(m, s, { amp: (n, f) => (n % 2 ? 1 / n : 0.08 / n) * Math.exp(-f / 3000), vibrato: 0.0015, attack: 0.06, release: 0.14, breath: 0.015 }),
  bassoon: (m, s) => wave(m, s, { amp: (n, f) => (0.3 + bump(f, 480, 180) + 0.3 * bump(f, 1200, 300)) / n ** 0.6, vibrato: 0.002, attack: 0.03, release: 0.09 }),
  horn: (m, s) => wave(m, s, { amp: brass, voices: 3, detune: 6, vibrato: 0.001, attack: 0.1, release: 0.3 }),
  reed: (m, s) => wave(m, s, { amp: (n, f) => (1 / n ** 0.8) * Math.exp(-f / 2400), voices: 2, detune: 7, vibrato: 0.001, attack: 0.08, release: 0.15 }),
  organ: (m, s) => wave(m, s, { amp: (n) => ({ 1: 1, 2: 0.45, 3: 0.14, 4: 0.16, 6: 0.04, 8: 0.03 })[n] ?? 0, voices: 2, detune: 3, vibrato: 0, attack: 0.12, release: 0.35 }),
  bass: (m, s) => wave(m, s, { amp: (n) => [0, 1, 0.35, 0.12, 0.04][n] ?? 0, vibrato: 0, attack: 0.012, release: 0.12 }).map((value, i) => value * Math.exp(-i / (0.9 * SR))),
  epiano: (m, s) => ring(m, s, [[1, 0.6, 1.6], [2, 0.12, 1], [3, 0.05, 0.6], [14, 0.03, 0.06], [1.003, 0.3, 2]], { attack: 0.004, release: 0.25 }),
  marimba: (m) => ring(m, 1.2, [[1, 0.7, 0.4], [3.93, 0.16, 0.12], [9.2, 0.05, 0.04]], { knock: 0.3 }),
  vibes: (m, s) => ring(m, s + 1, [[1, 0.6, 1.5], [1.004, 0.25, 1.8], [4, 0.14, 0.5], [10, 0.02, 0.1]], { attack: 0.003, release: 0.5 }),
  musicbox: (m) => ring(m, 2, [[1, 0.6, 0.7], [2, 0.08, 0.4], [6.27, 0.1, 0.12]], {}),
  bell: (m) => ring(m, 7, [[0.5, 0.3, 3.5], [1, 0.5, 2.6], [1.19, 0.32, 1.8], [1.5, 0.16, 1.2], [2, 0.38, 1.4], [2.51, 0.12, 0.7], [2.66, 0.1, 0.6], [3.01, 0.08, 0.5], [4.1, 0.05, 0.3]], { attack: 0.004, release: 1 }),
  timpani: (m) => ring(m, 2, [[1, 0.8, 0.7], [1.5, 0.35, 0.5], [1.98, 0.2, 0.35], [2.44, 0.12, 0.25]], { attack: 0.004, knock: 0.6 }),
};
/** 음높이 없이 치는 소리 */
const hits = {
  drum: () => Float32Array.from({ length: SR * 0.5 }, (_, i) => Math.sin(TAU * (75 * (i / SR) - 3.5 * Math.exp((-i / SR) * 18))) * Math.exp((-i / SR) * 11) * Math.min(1, i / 90)),
  shaker: () => sift(0.09, 0.03, 0.55),
  jingle: () => sift(0.16, 0.05, 0.7),
  snare: () => sift(0.14, 0.045, 0.25),
  tick: () => ring(84, 0.2, [[1, 0.6, 0.025], [2.7, 0.3, 0.012]], { release: 0.05 }),
};
/** 낮은 소리를 뺀 잡음 */
function sift(seconds, fall, high) {
  let low = 0;
  return Float32Array.from({ length: seconds * SR }, (_, i) => {
    const x = noise();
    low += (1 - high) * (x - low);
    return (x - low) * 0.5 * Math.exp(-i / (fall * SR)) * Math.min(1, i / 200);
  });
}

// ── 악보 ──
/** 한 곡. length는 박자 수, mix는 악기마다 곱하는 크기 */
class Piece {
  constructor(bpm, length, { room = 2.2, wet = 0.3, mix = {} } = {}) {
    Object.assign(this, { beat: 60 / bpm, length, room, wet, mix, notes: [], edge: Infinity, wrong: [] });
  }
  /** 음 하나. gain은 크기, pan은 -1 왼쪽에서 1 오른쪽 */
  note(inst, at, beats, midi, gain = 0.5, pan = 0) {
    this.notes.push({ inst, at, beats, midi, gain: gain * (this.mix[inst] ?? 1), pan });
  }
  /** "E5:3 D5:1 r:2 C4+E4:4"처럼 적은 가락. 길이를 빼면 앞의 길이를 잇는다 */
  tune(inst, at, text, gain = 0.5, pan = 0, { up = 0, legato = 1 } = {}) {
    let beats = 1;
    const bars = text.split("|").map((bar) => bar.trim().split(/\s+/).reduce((sum, word) => sum + (beats = Number(word.split(":")[1] ?? beats)), 0));
    if (bars.length > 1 && new Set(bars.slice(0, -1)).size > 1) this.wrong.push(`${inst} 마디 ${bars}`);
    beats = 1;
    for (const word of text.replaceAll("|", " ").trim().split(/\s+/)) {
      const [names, long] = word.split(":");
      if (long) beats = Number(long);
      if (names !== "r") for (const name of names.split("+")) this.note(inst, at, beats * legato, pitch(name) + up, gain * (0.92 + 0.12 * rand()), pan);
      at += beats;
    }
    return at;
  }
  /** 화음마다 할 일을 시킨다. 한 화음은 per 박 */
  chords(at, names, per, play) {
    names.split(/\s+/).forEach((name, i) => {
      this.edge = at + (i + 1) * per;
      play(name, at + i * per, i);
    });
    this.edge = Infinity;
  }
  hit(kind, at, gain, pan = 0) {
    this.note(kind, at, 0, undefined, gain, pan);
  }
}
/** 화음의 음을 순서대로 굴린다. 다음 화음까지 끌지 않는다 */
const roll = (piece, inst, notes, order, at, step, gain, pan = 0, ringing = 3) => order.forEach((k, i) => piece.note(inst, at + i * step, Math.min(step * ringing, piece.edge - at - i * step), notes[k % notes.length] + 12 * Math.floor(k / notes.length), gain * (i ? 0.82 : 1), pan));
const times = (n, run) => Array.from({ length: n }, (_, i) => run(i));

/** 여행의 주제. 처음에는 피아노 혼자, 마지막에는 현과 함께 */
function journey(full) {
  const p = new Piece(full ? 72 : 76, 64, { room: 2.6, wet: 0.32, mix: { felt: 0.7 } });
  const way = "C G Am F C F Dm7 G C G Am F Dm7 G C C";
  p.chords(0, way, 4, (name, at, i) => {
    const notes = close(name, 48);
    p.note("piano", at, 4, chord(name, 33)[0], 0.5, -0.15);
    roll(p, full ? "felt" : "piano", notes, i % 2 ? [0, 1, 2, 3, 2, 1, 2, 1] : [0, 1, 2, 3, 4, 3, 2, 1], at, 0.5, full ? 0.34 : 0.26, -0.2);
    if (full) for (const midi of close(name, 52)) p.note("strings", at, 4, midi, 0.1, midi % 2 ? 0.35 : -0.35);
  });
  const song = "E5:3 D5:1 | D5:2 G4:2 | C5:3 B4:.5 C5:.5 | A4:4 | G4:2 C5:1 E5:1 | F5:3 E5:1 | D5:2 A4:1 C5:1 | B4:4 | E5:3 G5:1 | D5:2 B4:1 D5:1 | C5:3 E5:1 | A5:3 G5:1 | F5:2 D5:1 F5:1 | D5:2 B4:2 | C5:6 r:2";
  p.tune("piano", 0, song, 0.6, 0.12);
  if (full) p.tune("cello", 32, "C4:4 B3:4 A3:4 C4:4 D4:4 B3:4 C4:6 r:2", 0.2, 0.2);
  return p;
}

const pieces = {
  /** 여는 말 */
  open: () => journey(false),
  /** 조토. 교회 돌벽에 울리는 성가와 종 */
  giotto() {
    const p = new Piece(60, 64, { room: 5, wet: 0.55 });
    times(8, (i) => [38, 45, 50].forEach((midi, k) => p.note("choir", i * 8, 8, midi, 0.2, k * 0.3 - 0.3)));
    const chant = "D4:3 F4:1 G4:2 F4:1 E4:1 | D4:6 r:2 | A4:3 G4:1 A4:1 C5:1 A4:2 | G4:2 F4:1 G4:1 A4:3 r:1 | A4:2 C5:1 D5:2 C5:1 A4:2 | G4:2 A4:1 F4:1 E4:3 r:1 | F4:2 G4:1 F4:1 E4:2 C4:2 | D4:7 r:1";
    p.tune("choir", 0, chant, 0.34, -0.2);
    p.tune("choir", 32, chant.split("|").slice(4).join("|"), 0.16, 0.35, { up: -5 });
    [0, 16, 32, 48].forEach((at, i) => p.note("bell", at, 6, i % 2 ? 69 : 62, 0.13, 0.4));
    return p;
  },
  /** 피에로와 라파엘로. 피아노와 리코더의 르네상스 궁정 */
  florence() {
    const p = new Piece(88, 64, { room: 1.6, wet: 0.24, mix: { piano: 0.42 } });
    p.chords(0, "G C G D G C D G Em C G D Em C D G", 4, (name, at, i) => {
      p.note("piano", at, 4, chord(name, 40)[0], 0.5, -0.2);
      roll(p, "piano", close(name, 55), i % 2 ? [0, 1, 2, 1, 3, 2] : [0, 2, 1, 2, 3, 2], at + 1, 0.5, 0.32, -0.2);
    });
    p.tune("recorder", 0, "B4:2 D5:1 B4:1 | C5:1.5 D5:.5 E5:2 | D5:1.5 C5:.5 B4:1 G4:1 | A4:3 r:1 | B4:2 D5:1 G5:1 | E5:1.5 D5:.5 C5:2 | A4:1 B4:.5 C5:.5 A4:2 | G4:3 r:1 | G5:2 F#5:1 E5:1 | E5:1.5 D5:.5 C5:2 | B4:1 C5:1 D5:2 | A4:3 r:1 | B4:1 E5:1 G5:1 E5:1 | C5:1 D5:1 E5:2 | D5:1 C5:.5 B4:.5 A4:2 | G4:3 r:1", 0.23, 0.25);
    return p;
  },
  /** 모나리자. 웃는 걸까 아닐까, 같은 자리의 장조와 단조가 번갈아 온다 */
  mona() {
    const p = new Piece(58, 48, { room: 4, wet: 0.45, mix: { felt: 0.6 } });
    p.chords(0, "D Dm D Dm Bb F Gm D D Dm Bb D", 4, (name, at) => {
      for (const midi of close(name, 53)) p.note("strings", at, 4, midi, 0.13, midi % 2 ? 0.4 : -0.4);
      p.note("strings", at, 4, chord(name, 36)[0], 0.16);
      roll(p, "felt", chord(name, 50), [0, 1, 2, 3, 4, 5], at, 0.5, 0.36, -0.15, 5);
    });
    p.tune("flute", 0, "r:3 A4:1 | F4:3 r:1 | F#4:2 A4:1 D5:1 | A4:3 r:1 | D5:2 Bb4:2 | C5:2 A4:2 | Bb4:2 G4:2 | F#4:3 r:1 | A4:2 F#4:2 | F4:3 r:1 | D5:2 F5:2 | D5:3 r:1", 0.2, 0.2);
    return p;
  },
  /** 얀 반 에이크. 거울처럼 한 가락이 뒤따라와 겹치는 돌림노래 */
  flanders() {
    const p = new Piece(80, 64, { room: 2, wet: 0.28, mix: { piano: 0.42 } });
    p.chords(0, times(8, () => "Dm C Bb F Gm Dm C Dm".split(" ")).flat().slice(0, 32).join(" "), 2, (name, at) => {
      p.note("piano", at, 2, chord(name, 38)[0], 0.42, 0);
      roll(p, "piano", close(name, 53), [0, 1, 2], at + 0.5, 0.5, 0.2, 0);
    });
    // 여덟 화음 위에 얹은 세 가락. 어느 둘을 겹쳐도 어울리게 화음의 음을 나눠 가졌다
    const lines = ["D5:1 A4:1 G4:1 C5:1 D5:1 Bb4:1 A4:1.5 r:.5 D5:1 Bb4:1 A4:1 F4:1 G4:1 E4:1 D4:1.5 r:.5", "F5:1.5 E5:.5 E5:1 C5:1 F5:1.5 D5:.5 C5:1.5 r:.5 Bb4:1 D5:1 F5:1 D5:1 E5:1 C5:1 D5:1.5 r:.5"];
    p.tune("recorder", 0, lines[0], 0.2, -0.45);
    p.tune("recorder", 16, lines[1], 0.18, 0.45);
    p.tune("recorder", 32, lines[0], 0.2, -0.45);
    p.tune("cello", 32, "D3:2 E3:2 F3:2 F3:2 G3:2 F3:2 E3:2 D3:1.5 r:.5", 0.18, 0.2);
    p.tune("recorder", 48, lines[1], 0.17, 0.45);
    p.tune("clarinet", 48, lines[0], 0.13, -0.45);
    return p;
  },
  /** 대사들. 시계가 째깍이고 낮은 현이 다가온다 */
  skull() {
    const p = new Piece(60, 48, { room: 3.6, wet: 0.42, mix: { felt: 0.65 } });
    times(48, (i) => p.hit("tick", i, i % 2 ? 0.1 : 0.16, i % 2 ? 0.3 : -0.3));
    p.chords(0, "Em F Em Dm Em F Dm Em Am F Dm Em", 4, (name, at, i) => {
      p.note("strings", at, 4, chord(name, 36)[0], 0.24);
      for (const midi of close(name, 52)) p.note("strings", at, 4, midi, 0.07 + (i % 4) * 0.02, midi % 2 ? 0.4 : -0.4);
      roll(p, "felt", chord(name, 40), [0, 2, 3], at, 1, 0.34, 0.1);
    });
    p.tune("clarinet", 0, "r:4 | r:2 A4:1 C5:1 | B4:3 r:1 | A4:2 F4:2 | E4:3 r:1 | r:2 C5:1 A4:1 | F4:2 D4:2 | E4:3 r:1 | C5:2 E5:2 | C5:2 A4:2 | A4:1 F4:1 D4:2 | E4:3 r:1", 0.15, 0.15);
    return p;
  },
  /** 바쿠스. 축제 행렬의 춤 */
  venice() {
    const p = new Piece(150, 96, { room: 1.6, wet: 0.22, mix: { piano: 0.45 } });
    p.chords(0, "D D G D D G A D Bm G D A Bm G A D", 6, (name, at, i) => {
      p.note("piano", at, 3, chord(name, 38)[0], 0.5, -0.15);
      p.note("piano", at + 3, 3, chord(name, 38)[2], 0.36, -0.15);
      [1, 2, 4, 5].forEach((k) => close(name, 54).forEach((midi) => p.note("piano", at + k, 1, midi, k % 3 === 2 ? 0.14 : 0.2, -0.3)));
      p.hit("drum", at, 0.3);
      p.hit("drum", at + 3, 0.16);
      [0, 2, 3, 5].forEach((k) => p.hit("jingle", at + k, k % 3 ? 0.05 : 0.09, 0.4));
      if (i >= 8) for (const midi of close(name, 57)) p.note("strings", at, 6, midi, 0.07, 0.3);
    });
    p.tune("flute", 0, "F#5:2 E5:1 D5:2 A4:1 | D5:2 E5:1 F#5:3 | G5:2 F#5:1 G5:2 B5:1 | A5:3 F#5:2 r:1 | F#5:2 E5:1 D5:2 F#5:1 | G5:2 D5:1 B4:3 | C#5:2 D5:1 E5:2 C#5:1 | D5:5 r:1 | B4:2 D5:1 F#5:2 D5:1 | G5:2 F#5:1 G5:3 | F#5:2 D5:1 A4:2 D5:1 | E5:5 r:1 | F#5:2 D5:1 B4:2 D5:1 | G5:2 B5:1 G5:3 | E5:2 D5:1 C#5:2 E5:1 | D5:5 r:1", 0.17, 0.2);
    return p;
  },
  /** 카라바조. 한 걸음씩 어둠으로 내려가는 베이스 */
  baroque() {
    const p = new Piece(66, 64, { room: 2.8, wet: 0.34, mix: { piano: 1.3 } });
    const bass = ["D3", "C3", "Bb2", "A2", "G2", "D3", "A2", "D3"];
    p.chords(0, "Dm Am Bb F Gm Dm A Dm Dm Am Bb F Gm Dm A Dm", 4, (name, at, i) => {
      p.note("cello", at, 4, pitch(bass[i % 8]), 0.24, -0.1);
      roll(p, "piano", close(name, 53), [0, 1, 2, 3, 2, 1, 2, 1], at, 0.5, 0.17, 0.25, 1.6);
      if (i >= 8) for (const midi of close(name, 57)) p.note("strings", at, 4, midi, 0.07, -0.4);
    });
    p.tune("strings", 0, "r:2 A4:2 | C5:3 A4:1 | D5:3 C5:.5 D5:.5 | C5:2 A4:2 | Bb4:3 A4:.5 G4:.5 | A4:2 F4:2 | E4:2 A4:2 | F4:4 | D5:2 F5:2 | E5:3 C5:1 | D5:2 Bb4:2 | A4:2 C5:2 | D5:2 Bb4:1 G4:1 | F4:2 A4:2 | C#5:2 E5:2 | D5:4", 0.19, 0.1);
    return p;
  },
  /** 렘브란트의 마지막 자화상. 첼로 혼자 하는 이야기 */
  rembrandt() {
    const p = new Piece(52, 48, { room: 3, wet: 0.36 });
    p.chords(0, "Gm Eb Bb F Gm Cm D Gm Eb Bb Cm Gm", 4, (name, at) => {
      for (const midi of close(name, 53)) p.note("strings", at, 4, midi, 0.085, midi % 2 ? 0.4 : -0.4);
      p.note("piano", at, 4, chord(name, 34)[0], 0.4);
      p.note("piano", at + 2, 2, chord(name, 46)[2], 0.2);
    });
    p.tune("cello", 0, "D3:2 G3:2 | Bb3:3 G3:1 | F3:2 D4:2 | C4:3 A3:1 | Bb3:2 D4:2 | Eb4:3 C4:1 | A3:2 F#3:2 | G3:3 r:1 | G3:2 Bb3:2 | D4:3 Bb3:1 | C4:2 G3:2 | G3:3 r:1", 0.34);
    return p;
  },
  /** 그네. 오르골 같은 미뉴에트 */
  rococo() {
    const p = new Piece(116, 96, { room: 1.4, wet: 0.24, mix: { piano: 0.5 } });
    p.chords(0, "A D A E A D E A E A E A D A E A A D A E A D E A D A E A D A E A".split(" ").join(" "), 3, (name, at) => {
      p.note("piano", at, 1, chord(name, 40)[0], 0.55, -0.2);
      [1, 2].forEach((k) => close(name, 57).slice(0, 2).forEach((midi) => p.note("felt", at + k, 0.7, midi, 0.1, 0.3)));
    });
    const song = "C#5:1 E5:1 A5:1 | F#5:2 D5:1 | E5:1 C#5:1 A4:1 | B4:3 | C#5:1 E5:1 A5:1 | F#5:1 A5:1 F#5:1 | E5:1 D5:.5 C#5:.5 B4:1 | A4:3 | B4:1 E5:1 G#5:1 | A5:2 E5:1 | G#5:1 F#5:.5 E5:.5 B4:1 | C#5:3 | F#5:1 A5:1 D5:1 | C#5:1 E5:1 A5:1 | G#5:1 B4:1 E5:1 | A5:3";
    p.tune("musicbox", 0, song, 0.36, 0.1);
    p.tune("musicbox", 48, song, 0.32, 0.1);
    p.tune("flute", 48, song, 0.12, -0.2);
    return p;
  },
  /** 호라티우스 형제의 맹세. 팀파니와 짧은 활, 곧은 행진 */
  horatii() {
    const p = new Piece(84, 64, { room: 2.4, wet: 0.3 });
    p.chords(0, "Cm Cm Ab G Cm Fm G Cm Ab Eb Fm G Ab Fm G Cm", 4, (name, at, i) => {
      const [low] = chord(name, 36);
      [0, 1.5, 2, 3].forEach((k) => p.note("marcato", at + k, 0.3, low, k ? 0.2 : 0.28, -0.15));
      [0, 1.5, 2, 3].forEach((k) => close(name, 55).forEach((midi) => p.note("marcato", at + k, 0.25, midi, 0.075, 0.2)));
      p.note("timpani", at, 2, low < 41 ? low + 12 : low, 0.3);
      if (i % 4 === 3) [2, 2.5, 3, 3.5].forEach((k) => p.note("timpani", at + k, 1, 43, 0.17));
    });
    p.tune("horn", 0, "r:4 | G4:1.5 G4:.5 C5:2 | Eb5:1.5 C5:.5 Ab4:2 | G4:3 r:1 | C5:1.5 D5:.5 Eb5:2 | F5:2 C5:2 | D5:1.5 B4:.5 G4:2 | C5:3 r:1 | C5:2 Eb5:2 | Bb4:3 r:1 | Ab4:1.5 C5:.5 F5:2 | D5:3 r:1 | Eb5:2 C5:2 | C5:1.5 Ab4:.5 F4:2 | G4:2 B4:2 | C5:3 r:1", 0.18, 0.1);
    return p;
  },
  /** 민중을 이끄는 자유. 앞으로 나아가는 현 */
  liberty() {
    const p = new Piece(96, 64, { room: 2.6, wet: 0.32 });
    p.chords(0, "D A Bm G D G A A D A Bm G Em A D D", 4, (name, at, i) => {
      const notes = close(name, 50);
      times(8, (k) => p.note("marcato", at + k / 2, 0.35, notes[[0, 2, 1, 2][k % 4]], 0.1, -0.35));
      p.note("strings", at, 4, chord(name, 38)[0], 0.2);
      for (const midi of close(name, 57)) p.note("strings", at, 4, midi, 0.09, 0.3);
      p.note("timpani", at, 2, chord(name, 41)[0], 0.22);
      if (i >= 4) [0, 1, 1.5, 2, 3, 3.5].forEach((k) => p.hit("snare", at + k, k % 2 ? 0.045 : 0.07, 0.15));
    });
    p.tune("strings", 0, "A4:3 D5:1 | E5:3 C#5:1 | D5:2 F#5:2 | G5:3 r:1 | F#5:3 A5:1 | G5:2 D5:2 | E5:4 | C#5:3 r:1", 0.22, 0.05);
    p.tune("horn", 32, "A4:3 D5:1 | E5:3 C#5:1 | D5:2 F#5:2 | D5:3 B4:1 | E5:2 G5:2 | E5:3 C#5:1 | D5:7 r:1", 0.2, 0.05);
    return p;
  },
  /** 만종. 저녁 들판의 풍금과 멀리서 세 번씩 치는 종 */
  angelus() {
    const p = new Piece(56, 48, { room: 4.2, wet: 0.45 });
    p.chords(0, "F Bb F C Dm Bb C F Bb F C F", 4, (name, at) => {
      for (const midi of close(name, 53)) p.note("organ", at, 3.9, midi, 0.11, midi % 2 ? 0.25 : -0.25);
      p.note("organ", at, 3.9, chord(name, 36)[0], 0.2);
    });
    p.tune("organ", 0, "A4:2 C5:2 | D5:3 Bb4:1 | A4:2 F4:2 | G4:3 r:1 | A4:2 D5:2 | D5:2 Bb4:2 | G4:2 E4:2 | F4:3 r:1 | D5:2 F5:2 | C5:3 A4:1 | G4:2 E4:2 | F4:3 r:1", 0.2);
    [0, 2, 4, 16, 18, 20, 32, 34, 36].forEach((at) => p.note("bell", at, 6, 65, 0.12, 0.5));
    return p;
  },
  /** 사진과 폴리베르제르의 술집. 파리의 왈츠 */
  paris() {
    const p = new Piece(126, 96, { room: 1.6, wet: 0.24 });
    p.chords(0, "Am Am Dm Dm E E Am Am F C Dm Am Dm Am E Am C C G G Dm Dm E E F C Dm Am Dm E Am Am", 3, (name, at) => {
      p.note("piano", at, 2.5, chord(name, 33)[0], 0.44, -0.2);
      [1, 2].forEach((k) => close(name, 52).forEach((midi) => p.note("piano", at + k, 0.7, midi, 0.15, -0.2)));
    });
    p.tune("reed", 0, "E5:2 C5:1 | A4:3 | F5:2 D5:1 | A4:3 | G#4:1 B4:1 E5:1 | D5:2 B4:1 | C5:3 | A4:2 r:1 | A5:2 F5:1 | G5:2 E5:1 | F5:1 E5:1 D5:1 | E5:3 | D5:1 F5:1 A5:1 | E5:2 C5:1 | B4:1 D5:1 G#4:1 | A4:2 r:1 | G5:2 E5:1 | C5:3 | D5:2 B4:1 | G4:3 | A4:1 D5:1 F5:1 | F5:2 D5:1 | E5:3 | B4:2 r:1 | A5:2 F5:1 | G5:2 E5:1 | F5:1 E5:1 D5:1 | C5:3 | D5:2 F5:1 | E5:1 D5:1 B4:1 | A4:5 r:1", 0.15, 0.2);
    return p;
  },
  /** 모네와 호쿠사이. 물결처럼 굴러가는 피아노, 다섯 음 가락 */
  water() {
    const p = new Piece(66, 64, { room: 3.8, wet: 0.42, mix: { felt: 0.65 } });
    p.chords(0, "Dbadd9 Ebm7 Gb6 Ab Dbadd9 Bbm7 Gb6 Ab Gb6 Dbadd9 Ebm7 Bbm7 Gb6 Ab Dbadd9 Dbadd9", 4, (name, at, i) => {
      const notes = chord(name, 46).sort((a, b) => a - b);
      p.note("piano", at, 4, notes[0] - 12, 0.36, -0.1);
      roll(p, i % 2 ? "piano" : "felt", notes, notes.length === 3 ? [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1] : [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3], at, 1 / 3, i % 2 ? 0.16 : 0.27, i % 2 ? 0.25 : -0.25, 5);
      for (const midi of close(name, 56)) p.note("strings", at, 4, midi, 0.04, midi % 2 ? 0.4 : -0.4);
    });
    p.tune("flute", 0, "r:2 Ab4:1 Bb4:1 | Db5:3 Bb4:1 | Eb5:2 Db5:1 Bb4:1 | Ab4:4 | F5:3 Eb5:1 | Db5:2 Bb4:2 | Eb5:1.5 Db5:.5 Bb4:2 | Ab4:3 r:1 | Bb4:2 Db5:2 | F5:2 Ab5:2 | Gb5:2 Eb5:2 | Db5:2 F5:2 | Eb5:2 Bb4:2 | C5:2 Eb5:2 | Db5:4 | r:4", 0.17, 0.1);
    return p;
  },
  /** 반 고흐와 세잔. 따뜻한데 조금 쓸쓸한 느린 왈츠 */
  sun() {
    const p = new Piece(76, 72, { room: 2.6, wet: 0.32 });
    p.chords(0, "F Am Bb F Dm Gm C F Dm Am Bb C F Bb Am Dm Bb F Gm C Dm Bb F F", 3, (name, at) => {
      p.note("piano", at, 3, chord(name, 34)[0], 0.44, -0.15);
      close(name, 53).forEach((midi) => p.note("piano", at + 1, 2, midi, 0.17, -0.1));
      p.note("strings", at, 3, close(name, 48)[1], 0.05, 0.4);
    });
    p.tune("clarinet", 0, "r:1 C5:1 A4:1 | E5:3 | D5:1 Bb4:1 D5:1 | C5:3 | D5:1 A4:1 F4:1 | G4:2 Bb4:1 | G4:1 E4:1 G4:1 | A4:3 | F5:2 D5:1 | C5:3 | D5:1 F5:1 D5:1 | E5:3 | C5:1 A4:1 C5:1 | Bb4:2 D5:1 | C5:2 E5:1 | D5:3 | F5:1 D5:1 Bb4:1 | A4:3 | Bb4:1 G4:1 D5:1 | C5:2 G4:1 | A4:1 F4:1 A4:1 | Bb4:2 D5:1 | C5:1 A4:1 G4:1 | F4:3", 0.17, 0.12);
    return p;
  },
  /** 규칙이 무너지다. 일곱 박으로 비틀거리며 달린다 */
  modern() {
    const p = new Piece(176, 112, { room: 1.4, wet: 0.2, mix: { bass: 0.42 } });
    p.chords(0, "Am Am F F Dm Dm E E Am C F G Dm F E Am", 7, (name, at, i) => {
      const notes = close(name, 57);
      [0, 2, 1, 2, 0, 1, 2].forEach((k, j) => p.note("marimba", at + j, 1, notes[k], [0, 2, 4].includes(j) ? 0.4 : 0.22, -0.25));
      [0, 2, 4].forEach((k) => p.note("bass", at + k, 1, chord(name, 36)[k === 2 ? 2 : 0], 0.5, 0.15));
      p.hit("drum", at, 0.26);
      p.hit("drum", at + 4, 0.18);
      [1, 3, 5, 6].forEach((k) => p.hit("shaker", at + k, 0.07, 0.4));
      if (i >= 8) for (const midi of close(name, 52)) p.note("strings", at, 7, midi, 0.05, 0.35);
    });
    p.tune("clarinet", 28, "A4:4 F4:3 | D5:4 A4:3 | G#4:2 B4:2 E5:3 | D5:4 B4:2 r:1 | C5:4 E5:3 | G5:4 E5:3 | F5:2 C5:2 A4:3 | B4:4 D5:3 | F5:4 D5:3 | C5:2 A4:2 F4:3 | E4:2 G#4:2 B4:3 | A4:6 r:1", 0.15, 0.15);
    return p;
  },
  /** 우는 여인. 한숨처럼 반음씩 내려앉는 첼로 */
  weeping() {
    const p = new Piece(50, 40, { room: 4, wet: 0.45 });
    p.chords(0, "C#m C#m A F#m G# C#m A F#m G# C#m", 4, (name, at, i) => {
      p.note("strings", at, 4, chord(name, 36)[0], 0.2);
      for (const midi of close(name, 52)) p.note("strings", at, 4, midi, 0.075, midi % 2 ? 0.45 : -0.45);
      if (i % 2 === 0) p.note("piano", at, 4, chord(name, 61)[0], 0.16, 0.3);
    });
    p.tune("cello", 0, "r:2 G#3:2 | A3:.5 G#3:2.5 r:1 | E4:3 C#4:1 | D4:.5 C#4:1.5 A3:2 | C4:3 G#3:1 | A3:.5 G#3:2.5 r:1 | C#4:2 E4:2 | F#4:.5 E4:.5 C#4:3 | D#4:2 C4:2 | C#4:3 r:1", 0.32);
    return p;
  },
  /** 칸딘스키. 점과 선처럼 여기저기서 튀는 소리 */
  kandinsky() {
    const p = new Piece(92, 64, { room: 2.8, wet: 0.36, mix: { marimba: 0.7 } });
    const dots = [62, 64, 67, 69, 71, 74, 76, 79, 81, 83];
    const bases = ["G", "Em", "D", "Em", "G", "D", "Em", "G"];
    bases.forEach((name, i) => {
      p.note("strings", i * 8, 8, pitch(`${name[0]}3`) - 12, 0.13);
      p.note("strings", i * 8, 8, pitch(`${name[0]}3`) - 5, 0.09, 0.3);
      // 세 박 무늬와 다섯 박 무늬가 네 박자 위에서 어긋난다
      times(3, (k) => p.note("marimba", i * 8 + [0, 3, 6][k], 1, pitch(`${name[0]}3`) - 12 + [0, 7, 12][k], 0.5, -0.4));
    });
    times(42, (i) => p.note("vibes", i * 1.5, 1.5, dots[(i * 3 + (i % 5)) % 10], i % 4 ? 0.2 : 0.3, ((i * 7) % 9) / 6 - 0.7));
    times(25, (i) => p.note("marimba", i * 2.5 + 1, 1, dots[(i * 7) % 10] - 12, 0.26, 0.5 - ((i * 5) % 7) / 6));
    p.tune("flute", 8, "D5:.5 E5:.5 G5:2 r:5 | r:2 A5:.5 G5:.5 E5:3 r:2 | r:1 B4:.5 D5:.5 E5:3 r:3 | D5:4 r:4 | r:2 A4:.5 B4:.5 D5:3 r:2 | G5:1 E5:3 r:4", 0.15, 0.3);
    return p;
  },
  /** 뒤샹. 시치미를 떼고 까치발로 걷는 바순 */
  duchamp() {
    const p = new Piece(104, 64, { room: 1.1, wet: 0.16, mix: { bass: 0.42 } });
    p.chords(0, "C C F G C A7 D7 G C C F Fm C G C C", 4, (name, at, i) => {
      const [low, , fifth] = chord(name, 36);
      p.note("bass", at, 1, low, 0.6, -0.2);
      p.note("bass", at + 2, 1, i % 4 === 3 ? low : fifth, 0.5, -0.2);
      [1, 3].forEach((k) => close(name, 58).slice(-3).forEach((midi) => p.note("marimba", at + k, 1, midi, 0.26, 0.3)));
      if (i % 4 === 1) p.hit("tick", at + 3.5, 0.2, 0.5);
    });
    p.tune("bassoon", 0, "C4:.5 r:.5 E4:.5 r:.5 G3:1 r:1 | r:1 C4:.5 D4:.5 E4:.5 r:1.5 | F4:.5 r:.5 A3:.5 r:.5 C4:1 r:1 | B3:.5 r:.5 D4:.5 r:.5 G3:1 r:1 | E4:.5 r:.5 G4:.5 r:.5 E4:1 r:1 | C#4:1 E4:.5 r:.5 A3:1 r:1 | F#4:.5 r:.5 D4:.5 r:.5 C4:1 r:1 | B3:1 D4:.5 r:.5 G4:1 r:1 | C4:.5 r:.5 E4:.5 r:.5 G3:1 r:1 | r:1 G4:.5 E4:.5 C4:.5 r:1.5 | A3:.5 r:.5 C4:.5 r:.5 F4:1 r:1 | Ab3:1 C4:.5 r:.5 F4:1 r:1 | E4:.5 r:.5 C4:.5 r:.5 G3:1 r:1 | D4:.5 r:.5 B3:.5 r:.5 G3:1 r:1 | C4:1 r:3 | r:4", 0.24, 0.05, { legato: 0.8 });
    return p;
  },
  /** 로스코의 방. 가락 없이 숨만 쉰다 */
  rothko() {
    const p = new Piece(60, 64, { room: 6, wet: 0.6 });
    const breaths = [[34, 41, 53, 58], [34, 41, 53, 61], [30, 42, 49, 58], [34, 41, 48, 53], [34, 41, 53, 58], [27, 39, 46, 58], [30, 42, 49, 53], [34, 41, 53, 60]];
    breaths.forEach((notes, i) =>
      notes.forEach((midi, k) => {
        p.note("strings", i * 8, 7.4, midi, k ? 0.13 : 0.22, k * 0.25 - 0.4);
        if (k) p.note("choir", i * 8 + 1.5, 5, midi, 0.08, 0.4 - k * 0.25);
      }),
    );
    [4, 20, 36, 52].forEach((at, i) => p.note("piano", at, 8, [65, 60, 58, 61][i], 0.16, 0.2));
    return p;
  },
  /** 워홀. 똑같은 네 마디를 찍어 내다가 한 겹씩 흐려진다 */
  warhol() {
    const p = new Piece(108, 96, { room: 1.2, wet: 0.16 });
    times(6, (turn) => {
      const fade = [1, 1, 1, 0.8, 0.55, 0.35][turn];
      p.chords(turn * 16, "F G Em Am", 4, (name, at) => {
        [0, 1.5, 3].forEach((k) => close(name, 60).forEach((midi) => p.note("epiano", at + k, k === 3 ? 0.8 : 1.2, midi, 0.15 * fade, -0.2)));
        [0, 0.75, 1.5, 2.5, 3].forEach((k) => p.note("bass", at + k, 0.45, chord(name, 33)[0], 0.34 * (0.5 + fade / 2)));
        if (turn < 5) [0, 2].forEach((k) => p.hit("drum", at + k, 0.32 * fade));
        if (turn < 4) [1, 3].forEach((k) => p.hit("snare", at + k, 0.16 * fade, 0.1));
        if (turn < 4) times(8, (k) => p.hit("shaker", at + k / 2, k % 2 ? 0.07 : 0.04, 0.4));
      });
      p.tune("vibes", turn * 16, "A4:.5 C5:.5 A4:1 C5:.5 D5:.5 r:1 | B4:.5 D5:.5 B4:1 G4:1 r:1 | G4:.5 B4:.5 G4:1 B4:.5 E5:.5 r:1 | C5:1 A4:1 r:2", 0.25 * fade, 0.25);
    });
    return p;
  },
  /** 더 큰 첨벙. 수영장 옆의 보사노바 */
  hockney() {
    const p = new Piece(116, 96, { room: 1.6, wet: 0.24 });
    p.chords(0, "D6 D6 Em7 A7 D6 Bm7 Em7 A7 G6 A7 D6 Bm7 Em7 A7 D6 D6 G6 G6 D6 D6 Em7 A7 D6 D6", 4, (name, at) => {
      const [low, , fifth] = chord(name, 38);
      [[0, low], [1.5, fifth], [2, fifth], [3.5, low]].forEach(([k, midi]) => p.note("bass", at + k, k % 1 ? 0.45 : 1.3, midi, k % 1 ? 0.18 : 0.32));
      [0, 1, 2.5, 3.5].forEach((k) => close(name, 57).forEach((midi) => p.note("epiano", at + k, 0.5, midi, 0.17, -0.3)));
      times(8, (k) => p.hit("shaker", at + k / 2, k % 2 ? 0.08 : 0.045, 0.45));
    });
    p.tune("marimba", 0, "F#5:1.5 D5:.5 B4:1 D5:1 | A4:3 r:1 | G5:1.5 E5:.5 D5:1 B4:1 | C#5:3 r:1 | D5:1.5 F#5:.5 A5:2 | F#5:1.5 D5:.5 B4:2 | E5:1 G5:1 E5:1 D5:1 | E5:3 r:1 | D5:1.5 E5:.5 G5:2 | E5:1.5 C#5:.5 A4:2 | F#5:1 A5:1 F#5:1 D5:1 | B4:3 r:1 | D5:1.5 E5:.5 G5:1 E5:1 | C#5:1 E5:1 A4:2 | D5:4 | r:4", 0.4, 0.2);
    p.tune("flute", 64, "B4:3 D5:1 | E5:2 D5:2 | F#5:3 A5:1 | F#5:3 r:1 | G5:2 E5:2 | E5:2 C#5:2 | D5:4 | r:4", 0.16, 0.2);
    return p;
  },
  /** 닫는 말 */
  end: () => journey(true),
};

// ── 소리로 만들기 ──
/** 잡음이 잦아드는 모양으로 방의 울림을 만들어 곱한다 */
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) [re[i], re[j], im[i], im[j]] = [re[j], re[i], im[j], im[i]];
  }
  for (let size = 2; size <= n; size <<= 1) {
    const half = size / 2;
    const [cos, sin] = [new Float64Array(half), new Float64Array(half)];
    for (let k = 0; k < half; k++) [cos[k], sin[k]] = [Math.cos((TAU * k) / size), -Math.sin((TAU * k) / size)];
    for (let i = 0; i < n; i += size)
      for (let k = 0; k < half; k++) {
        const [a, b] = [i + k, i + k + half];
        const x = re[b] * cos[k] - im[b] * sin[k];
        const y = re[b] * sin[k] + im[b] * cos[k];
        re[b] = re[a] - x;
        im[b] = im[a] - y;
        re[a] += x;
        im[a] += y;
      }
  }
}
function echo(dry, room) {
  const tail = Math.round(room * SR);
  let size = 1;
  while (size < dry.length + tail) size <<= 1;
  const [ar, ai, br, bi] = times(4, () => new Float64Array(size));
  ar.set(dry);
  let low = 0;
  let power = 0;
  for (let i = 0; i < tail; i++) {
    const t = i / tail;
    low += (0.42 - 0.34 * t) * (noise() - low);
    const value = low * 10 ** (-3 * t) * Math.min(1, i / (0.012 * SR));
    br[i + Math.round(0.015 * SR)] = value;
    power += value * value;
  }
  fft(ar, ai);
  fft(br, bi);
  const scale = 1 / Math.sqrt(power);
  for (let i = 0; i < size; i++) [ar[i], ai[i]] = [(ar[i] * br[i] - ai[i] * bi[i]) * scale, -(ar[i] * bi[i] + ai[i] * br[i]) * scale];
  fft(ar, ai);
  return ar.map((value) => value / size);
}
/** 한 음역을 올리거나 내린다 */
function tilt(sound, at, q, db) {
  const a = 10 ** (db / 40);
  const w = (TAU * at) / SR;
  const alpha = Math.sin(w) / (2 * q);
  const a0 = 1 + alpha / a;
  const [b0, b1, b2, a1, a2] = [1 + alpha * a, -2 * Math.cos(w), 1 - alpha * a, -2 * Math.cos(w), 1 - alpha / a].map((value) => value / a0);
  let [x1, x2, y1, y2] = [0, 0, 0, 0];
  // 되풀이되는 소리라 한 바퀴 먼저 돌려 이음매를 맞춘다
  for (let i = -SR; i < sound.length; i++) {
    const x = i < 0 ? sound[sound.length + i] : sound[i];
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    [x2, x1, y2, y1] = [x1, x, y1, y];
    if (i >= 0) sound[i] = y;
  }
}
function render(piece) {
  const { beat, length, room, wet, notes } = piece;
  const loop = Math.round(length * beat * SR);
  const whole = loop + Math.round((room + 10) * SR);
  const sides = [new Float64Array(whole), new Float64Array(whole)];
  const made = new Map();
  for (const { inst, at, beats, midi, gain, pan } of notes) {
    const key = `${inst} ${midi} ${beats.toFixed(3)}`;
    if (!made.has(key)) made.set(key, midi === undefined ? hits[inst]() : instruments[inst](midi, beats * beat));
    const sound = made.get(key);
    // 사람이 치는 것처럼 아주 조금씩 흔들린다
    const from = Math.round(at * beat * SR + rand() * 0.008 * SR);
    const turn = ((Math.max(-1, Math.min(1, pan)) + 1) * Math.PI) / 4;
    const [left, right] = [Math.cos(turn) * gain, Math.sin(turn) * gain];
    for (let i = 0; i < sound.length && from + i < whole; i++) {
      sides[0][from + i] += sound[i] * left;
      sides[1][from + i] += sound[i] * right;
    }
  }
  // 끝을 넘어간 울림은 앞으로 접어 되풀이가 끊기지 않게 한다
  const out = sides.map((dry) => {
    const back = echo(dry, room);
    const folded = new Float64Array(loop);
    for (let i = 0; i < back.length; i++) folded[i % loop] += (dry[i] ?? 0) + back[i] * wet;
    // 말소리가 또렷이 들리는 자리를 비워 둔다
    tilt(folded, 2600, 0.7, -5);
    tilt(folded, 250, 0.8, -1.5);
    return folded;
  });
  const power = Math.sqrt((out[0].reduce((sum, v) => sum + v * v, 0) + out[1].reduce((sum, v) => sum + v * v, 0)) / (2 * loop));
  const scale = 10 ** (-20 / 20) / power;
  return out.map((side) => side.map((value) => Math.tanh(value * scale * 0.9) / 0.9));
}
function save(name, [left, right]) {
  const loop = left.length;
  const frames = loop + Math.round(LAP * SR);
  const wav = Buffer.alloc(44 + frames * 4);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + frames * 4, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(2, 22);
  wav.writeUInt32LE(SR, 24);
  wav.writeUInt32LE(SR * 4, 28);
  wav.writeUInt16LE(4, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(frames * 4, 40);
  for (let i = 0; i < frames; i++) [left, right].forEach((side, k) => wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, side[i % loop])) * 32767), 44 + i * 4 + k * 2));
  const draft = join(tmpdir(), `talk-music-${name}.wav`);
  writeFileSync(draft, wav);
  execFileSync("afconvert", [draft, join(folder, `${name}.m4a`), "-f", "m4af", "-d", "aac", "-b", "96000"]);
  if (process.env.KEEP) writeFileSync(join(process.env.KEEP, `${name}.wav`), wav);
  rmSync(draft);
  return loop / SR;
}

/** 반음으로 오래 부딪치는 두 음을 찾는다 */
function clashes({ notes }) {
  const long = notes.filter(({ midi, inst }) => midi !== undefined && inst !== "bell");
  const found = new Set();
  long.forEach((a, i) =>
    long.slice(i + 1).forEach((b) => {
      const shared = Math.min(a.at + a.beats, b.at + b.beats) - Math.max(a.at, b.at);
      if (shared >= 0.9 && [1, 11, 13].includes(Math.abs(a.midi - b.midi))) found.add(`${Math.max(a.at, b.at)}박 ${a.inst} ${a.midi} / ${b.inst} ${b.midi}`);
    }),
  );
  return [...found];
}

const folder = join(process.cwd(), "public/talk/music");
const list = join(process.cwd(), "data/talk-music.json");
const asked = process.argv.slice(2);
if (asked[0] === "--check") {
  for (const [name, make] of Object.entries(pieces)) {
    const piece = make();
    const last = Math.max(...piece.notes.map(({ at }) => at));
    console.log(name, `${(piece.length * piece.beat).toFixed(0)}초`, last >= piece.length ? `!! ${piece.length}박을 넘는 음 ${last}` : "", ...piece.wrong, clashes(piece).join(", "));
  }
} else {
  mkdirSync(folder, { recursive: true });
  for (const name of asked.length ? asked : Object.keys(pieces)) {
    seed = 1;
    console.log(name, `${save(name, render(pieces[name]())).toFixed(1)}초`);
  }
  // 길이는 악보에서 나온다. 여러 곡을 나눠 동시에 만들어도 같은 목록이 적힌다
  const lengths = Object.entries(pieces).map(([name, make]) => [name, make()]).map(([name, { length, beat }]) => [name, Number((Math.round(length * beat * SR) / SR).toFixed(5))]);
  writeFileSync(list, `${JSON.stringify(Object.fromEntries(lengths), null, 1)}\n`);
}
