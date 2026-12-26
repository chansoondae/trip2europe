import { execFile } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { screens } from "@/data/talk";
import { readTakes, voiceFolder, type Take } from "@/lib/talk";

const run = promisify(execFile);

/** 이 컴퓨터에서 띄운 화면이 보낸 것만 받는다. 배포한 사이트에서는 없는 주소다 */
function idFrom(request: Request) {
  const origin = request.headers.get("origin");
  const id = new URL(request.url).searchParams.get("id");
  const ours = process.env.NODE_ENV === "development" && origin && new URL(origin).host === request.headers.get("host");
  return ours && id && Object.hasOwn(screens, id) ? id : undefined;
}

/** 이전 녹음은 지우지 않고 .voice-old로 옮긴다 */
function setAside(id: string) {
  const file = join(voiceFolder(), `${id}.m4a`);
  if (!existsSync(file)) return;
  const old = join(process.cwd(), ".voice-old");
  mkdirSync(old, { recursive: true });
  renameSync(file, join(old, `${id}-${Date.now()}.m4a`));
}

function writeTakes(id: string, take: Take | undefined) {
  const takes = { ...readTakes(), [id]: take };
  const list = join(voiceFolder(), "takes.json");
  writeFileSync(`${list}.new`, JSON.stringify(takes, null, 1));
  renameSync(`${list}.new`, list);
}

/** WAV를 받아 맥에 들어 있는 afconvert로 m4a를 만든다 */
export async function POST(request: Request) {
  const id = idFrom(request);
  if (!id) return new Response(null, { status: 404 });
  const form = await request.formData();
  const about = JSON.parse(String(form.get("about"))) as Omit<Take, "src">;
  const stamp = Date.now();
  const wav = join(tmpdir(), `talk-${id}-${stamp}.wav`);
  const made = join(voiceFolder(), `${id}.new.m4a`);
  mkdirSync(voiceFolder(), { recursive: true });
  try {
    writeFileSync(wav, Buffer.from(await (form.get("sound") as File).arrayBuffer()));
    await run("afconvert", [wav, made, "-f", "m4af", "-d", "aac", "-b", "96000"]);
  } finally {
    rmSync(wav, { force: true });
  }
  setAside(id);
  renameSync(made, join(voiceFolder(), `${id}.m4a`));
  const take: Take = { ...about, src: `/talk/voice/${id}.m4a?v=${stamp}` };
  writeTakes(id, take);
  return Response.json(take);
}

export async function DELETE(request: Request) {
  const id = idFrom(request);
  if (!id) return new Response(null, { status: 404 });
  setAside(id);
  writeTakes(id, undefined);
  return new Response(null, { status: 204 });
}
