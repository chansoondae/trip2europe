/**
 * 여행 페이지 전체를 PC 화면 그대로 JPG 한 장으로 만든다. 페이지의 'JPG 저장' 버튼이 이 파일을 내려준다.
 * 페이지 내용을 바꾸면 다시 만들어야 한다.
 *
 *   npm run dev 를 켜 둔 채로
 *   node scripts/page-jpg.mjs swiss        → public/download/swiss.jpg
 */
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const slug = process.argv[2] ?? "swiss";
const base = process.argv[3] ?? "http://localhost:3000";
const chromePath = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const WIDTH = 1440;
const STRIP = 3000; // 크롬이 한 번에 찍을 수 있는 높이에 한계가 있어 나눠 찍고 잇는다.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = mkdtempSync(join(tmpdir(), "page-jpg-"));
const chrome = spawn(chromePath, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const closed = new Promise((r) => chrome.once("exit", r));

try {
  const port = await new Promise((resolve, reject) => {
    let log = "";
    chrome.stderr.on("data", (d) => {
      log += d;
      const found = log.match(/ws:\/\/127\.0\.0\.1:(\d+)/);
      if (found) resolve(found[1]);
    });
    chrome.once("error", reject);
    setTimeout(() => reject(new Error("크롬이 열리지 않습니다.")), 15000).unref();
  });
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(({ type }) => type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const waiting = new Map();
  ws.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    waiting.get(message.id)?.(message);
    waiting.delete(message.id);
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      waiting.set(++id, ({ result, error }) => (error ? reject(new Error(`${method}: ${error.message}`)) : resolve(result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
  const run = async (expression) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };

  // 방문 통계에 잡히지 않게 한다.
  await send("Network.enable");
  await send("Network.setBlockedURLs", { urls: ["*googletagmanager.com*", "*google-analytics.com*"] });
  await send("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: 900, deviceScaleFactor: 1, mobile: false });
  const response = await fetch(`${base}/${slug}`);
  if (!response.ok) throw new Error(`${base}/${slug} 응답 ${response.status}`);
  await send("Page.navigate", { url: `${base}/${slug}` });
  for (let i = 0; ; i++) {
    if (await run(`location.href !== "about:blank" && document.readyState === "complete"`)) break;
    if (i > 150) throw new Error("페이지가 열리지 않습니다.");
    await sleep(200);
  }

  // 그림에서는 누를 수 없는 버튼과 메뉴를 빼고, 접힌 내용은 펼친다. 늦게 불러오는 사진도 모두 불러온다.
  const height = await run(`(async () => {
    const style = document.createElement("style");
    style.textContent = "nextjs-portal, .kakao, .contact, .actions, .top nav, .daynav, .whole { display: none !important } html { scroll-behavior: auto !important }";
    document.head.append(style);
    document.querySelectorAll("details").forEach((d) => (d.open = true));
    const images = [...document.images];
    images.forEach((image) => (image.loading = "eager"));
    await document.fonts.ready;
    const limit = new Promise((_, no) => setTimeout(() => no(new Error("사진을 다 불러오지 못했습니다.")), 40000));
    await Promise.race([limit, Promise.all(images.map((image) => image.complete || new Promise((r) => { image.onload = image.onerror = r; })))]);
    const broken = images.filter((image) => !image.naturalWidth).map((image) => image.src);
    if (broken.length) throw new Error("열리지 않는 사진: " + broken.join(", "));
    await Promise.all(images.map((image) => image.decode().catch(() => {})));
    await new Promise((r) => setTimeout(r, 500));
    return document.documentElement.scrollHeight;
  })()`);

  const strips = [];
  for (let y = 0; y < height; y += STRIP) {
    const clip = { x: 0, y, width: WIDTH, height: Math.min(STRIP, height - y), scale: 1 };
    const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip });
    strips.push({ input: Buffer.from(data, "base64"), left: 0, top: y });
  }
  mkdirSync("public/download", { recursive: true });
  const out = `public/download/${slug}.jpg`;
  await sharp({ create: { width: WIDTH, height, channels: 3, background: "#fff" }, limitInputPixels: false })
    .composite(strips)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  console.log(`${out} ${WIDTH}×${height} ${(statSync(out).size / 1e6).toFixed(1)}MB`);
} finally {
  chrome.kill();
  await closed;
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
