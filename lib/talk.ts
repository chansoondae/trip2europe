import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { beats, extras, screens, tears } from "@/data/talk";

/** 직접 녹음한 것. cuts는 자막이 넘어가는 때(초), text는 녹음할 때의 대본 */
export type Take = { src: string; seconds: number; cuts: number[]; text: string };
/** 녹음 파일과 목록을 두는 곳 */
export const voiceFolder = () => join(process.cwd(), "public/talk/voice");
export function readTakes(): Record<string, Take> {
  const list = join(voiceFolder(), "takes.json");
  return existsSync(list) ? JSON.parse(readFileSync(list, "utf8")) : {};
}

/** 강연 대본의 한 단락. 화면 번호 하나와 그때 할 말 */
export type Speech = { id: string; section: string; action: string; say: string[]; /** 자막 한 장씩과 떠 있을 시간(초) */ captions: { text: string; seconds: number }[]; tips: string[]; seconds: number; take?: Take; /** 자료 그림이 들고 나는 때. extras와 같은 순서 */ cues: { from: Spot; until?: Spot; /** 지도의 stops가 나타나는 때 */ stops?: Spot[] }[]; /** 눈물이 흐르는 때 */ tears?: Spot; /** 표시와 설명 글이 나타나는 때. 화면의 것과 같은 순서 */ marks: (Spot | null)[]; points: (Spot | null)[] };
/** 몇 번째 자막의 어디쯤(0에서 1)인지 */
export type Spot = [line: number, part: number];

/** 1분에 말하는 글자 수와, 다음으로 넘기며 쉬는 시간(초) */
const SPEED = 330;
const PAUSE = 2.5;
/** 자막 한 장에 담는 글자 수. 큰 화면에서 두 줄 */
const CAPTION = 54;

const lettersOf = (text: string) => text.match(/[가-힣A-Za-z0-9]/g)?.length ?? 0;
const secondsOf = (text: string) => (lettersOf(text) / SPEED) * 60;

/** 문장 단위로 나누고, 긴 문장은 쉼표에서 끊고, 짧은 것은 한 장에 모은다 */
function captionsOf(say: string[]) {
  const pieces = say.flatMap((line) => line.split(/(?<=[.?!])\s+/)).flatMap((sentence) => (sentence.length > CAPTION ? sentence.split(/(?<=,)\s+/) : [sentence]));
  const pages: string[] = [];
  for (const piece of pieces) {
    const last = pages.at(-1);
    if (last && last.length + piece.length < CAPTION) pages[pages.length - 1] = `${last} ${piece}`;
    else pages.push(piece);
  }
  return pages.map((text) => ({ text, seconds: secondsOf(text) }));
}

/** 그 말이 나오는 때를 찾는다 */
function spotOf(id: string, captions: Speech["captions"], word: string): Spot {
  const line = captions.findIndex(({ text }) => text.includes(word));
  if (line < 0) throw new Error(`[${id}] 화면이 기다리는 말 "${word}"이 대본의 자막에 없습니다. data/talk.ts의 extras나 beats를 고쳐 주세요.`);
  const { text } = captions[line];
  return [line, lettersOf(text.slice(0, text.indexOf(word))) / lettersOf(text)];
}

/** content/art-history-talk.md를 읽는다. "## 제목" 아래 "**[번호]** *화면*"이 나오고 다음 번호까지가 할 말이다 */
export function readTalk(): Speech[] {
  const source = readFileSync(join(process.cwd(), "content/art-history-talk.md"), "utf8");
  const takes = readTakes();
  const speech = source
    .split(/^## /m)
    .slice(1)
    .flatMap((part) => {
      const [head, ...cues] = part.split(/^\*\*\[/m);
      const section = head.split("\n")[0].replace(/\s*\(\d.*\)$/, "");
      return cues.map((cue) => {
        const [first, ...rest] = cue.split("\n");
        const [, id, action] = first.match(/^([\w-]+)\]\*\*\s*\*?(.*?)\*?$/)!;
        const lines = rest.map((line) => line.trim()).filter(Boolean);
        const say = lines.filter((line) => !line.startsWith(">"));
        const captions = captionsOf(say);
        const cues = (extras[id] ?? []).map(({ say: from, until, stops }) => ({ stops: stops?.map(([word]) => spotOf(id, captions, word)), from: spotOf(id, captions, from), until: until ? spotOf(id, captions, until) : undefined }));
        const beat = (words: (string | null)[] = []) => words.map((word) => (word === null ? null : spotOf(id, captions, word)));
        return { id, section, action, say, captions, cues, marks: beat(beats[id]?.marks), points: beat(beats[id]?.points), tears: tears[id] ? spotOf(id, captions, tears[id]) : undefined, take: takes[id], tips: lines.filter((line) => line.startsWith(">")).map((line) => line.replace(/^>\s*/, "")), seconds: secondsOf(say.join("")) + PAUSE };
      });
    });
  // 대본의 번호와 화면의 번호가 어긋나면 빌드에서 알린다
  const [script, screen] = [speech.map(({ id }) => id).join(), Object.keys(screens).join()];
  if (script !== screen) throw new Error(`대본과 화면의 번호가 다릅니다.\n대본: ${script}\n화면: ${screen}`);
  return speech;
}
