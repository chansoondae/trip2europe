/**
 * /londonparis/instagram의 광고 10장을 1080×1350 JPG와 zip으로 저장한다. 문구나 사진을 고치면 다시 실행한다.
 * 먼저 npm run dev를 켜 두고: node scripts/instagram-ads.mjs
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const PAGE = "http://localhost:3000/londonparis/instagram";
const OUT = "public/instagram/londonparis";
const ZIP = "london-paris-art-tour-instagram.zip";
const PORT = 9611;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const profile = mkdtempSync(join(tmpdir(), "ads-"));
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
try {
  let tab;
  for (let i = 0; i < 50 && !tab; i++) {
    await wait(200);
    tab = await fetch(`http://127.0.0.1:${PORT}/json`).then((r) => r.json()).then((tabs) => tabs.find((t) => t.type === "page")).catch(() => undefined);
  }
  const socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((done) => (socket.onopen = done));
  let id = 0;
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    waiting.get(message.id)?.(message.result);
  };
  const send = (method, params = {}) => new Promise((done) => {
    waiting.set(++id, done);
    socket.send(JSON.stringify({ id, method, params }));
  });
  const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

  await send("Emulation.setDeviceMetricsOverride", { width: 1400, height: 1400, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: PAGE });
  await wait(3000);
  const ads = await run(`(async () => {
    document.body.classList.add("shoot");
    const style = document.createElement("style");
    style.textContent = "nextjs-portal{display:none!important}.ads > ol{display:block!important}";
    document.head.append(style);
    document.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
    await document.fonts.ready;
    await new Promise((done) => setTimeout(done, 1000));
    return [...document.querySelectorAll(".ad")].map((ad) => {
      const { left, top, bottom, right } = ad.getBoundingClientRect();
      const cut = [...ad.querySelectorAll("h2, p, li, dd, dt, figcaption")].filter((el) => { if (el.closest(".sightmap")) return false; const range = document.createRange(); range.selectNodeContents(el); const box = range.getBoundingClientRect(); return box.right > right - 20 || box.bottom > bottom - 4 || box.left < left; }).map((el) => el.textContent);
      return { file: ad.dataset.file, x: left + scrollX, y: top + scrollY, broken: [...ad.querySelectorAll("img")].filter((img) => !img.naturalWidth).length, cut };
    });
  })()`);
  for (const { file, x, y, broken, cut } of ads) {
    const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x, y, width: 1080, height: 1350, scale: 1 } });
    const { size } = await sharp(Buffer.from(data, "base64")).resize(1080, 1350).jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(join(OUT, file));
    console.log(file, `${Math.round(size / 1024)}KB`, broken ? `빠진 사진 ${broken}` : "", cut.length ? `넘친 글 ${JSON.stringify(cut)}` : "");
  }
  rmSync(join(OUT, ZIP), { force: true });
  execFileSync("zip", ["-q", ZIP, ...readdirSync(OUT).filter((name) => name.endsWith(".jpg"))], { cwd: OUT });
} finally {
  chrome.kill();
  await wait(300);
  rmSync(profile, { recursive: true, force: true });
}
