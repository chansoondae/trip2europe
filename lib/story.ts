import { readFileSync } from "node:fs";
import { join } from "node:path";
import { chapterEras, storyPictures } from "@/data/story";

/** content/art-history-story.md를 읽는다. "## 장" 아래 "### [번호] 질문"이 나오고 다음 질문까지가 본문이다 */
export function readStory() {
  const chapters = readFileSync(join(process.cwd(), "content/art-history-story.md"), "utf8")
    .split(/^## /m)
    .slice(1)
    .map((part, i) => {
      const [title, ...items] = part.split(/^### /m);
      return {
        title: title.trim(),
        era: chapterEras[i],
        items: items.map((item) => {
          const [head, ...lines] = item.split("\n");
          const [, id, question] = head.match(/^\[([\w-]+)\]\s*(.+)$/)!;
          if (!storyPictures[id]) throw new Error(`[${id}]의 그림과 시간이 data/story.ts에 없습니다.`);
          return { id, question, text: lines.map((line) => line.trim()).filter(Boolean), ...storyPictures[id] };
        }),
      };
    });
  if (chapters.length !== chapterEras.length) throw new Error("글의 장 수와 data/story.ts의 chapterEras 수가 다릅니다.");
  return chapters;
}
