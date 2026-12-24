/**
 * 스위스 페이지 전체 지도의 바탕(public/photos/swiss/map-relief.jpg)을 그린다. 장소와 경로는 components/SwissMap.tsx가 얹는다.
 * 쓰는 법: node scripts/swiss-map.mjs <받은 자료를 둘 폴더>
 * 고도는 Terrain Tiles(EU-DEM, SRTM 등), 국경과 호수는 오픈스트리트맵에서 받는다.
 * 중심과 축척(CENTER, SPAN)은 components/SwissMap.tsx와 같아야 한다.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const CENTER = [46.86, 7.78];
/** 지도 1000칸이 덮는 메르카토르 너비(세계 = 1) */
const SPAN = 0.0087;
const UNITS = [2100, 1300];
const SCALE = 1.6;
const [W, H] = UNITS.map((n) => Math.round(n * SCALE));
const Z = 10;

const cache = process.argv[2];
if (!cache) throw new Error("받은 자료를 둘 폴더를 적어 주세요.");
await mkdir(cache, { recursive: true });

const mercator = (lat, lng) => [(lng + 180) / 360, (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2];
const center = mercator(...CENTER);
const perPixel = SPAN / 1000 / SCALE;
const left = center[0] - (W / 2) * perPixel;
const top = center[1] - (H / 2) * perPixel;
const project = ({ lat, lon }) => {
  const [x, y] = mercator(lat, lon);
  return [(x - left) / perPixel, (y - top) / perPixel];
};

async function download(name, url, init) {
  const file = path.join(cache, name);
  if (existsSync(file)) return readFile(file);
  const response = await fetch(url, init);
  if (!response.ok) throw new Error(`${url} ${response.status}`);
  const data = Buffer.from(await response.arrayBuffer());
  await writeFile(file, data);
  return data;
}

/** 타일을 이어 붙인 고도(m) */
const tiles = 2 ** Z;
const range = (from, size) => [Math.floor(from * tiles), Math.floor((from + size * perPixel) * tiles)];
const [x0, x1] = range(left, W);
const [y0, y1] = range(top, H);
const width = (x1 - x0 + 1) * 256;
const height = (y1 - y0 + 1) * 256;
const raw = new Float32Array(width * height);
const jobs = [];
for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) jobs.push([x, y]);
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let job = jobs.pop(); job; job = jobs.pop()) {
      const [x, y] = job;
      const png = await download(`${Z}-${x}-${y}.png`, `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`);
      const pixels = await sharp(png).removeAlpha().raw().toBuffer();
      for (let i = 0; i < 65536; i++) {
        raw[((y - y0) * 256 + (i >> 8)) * width + (x - x0) * 256 + (i & 255)] = pixels[i * 3] * 256 + pixels[i * 3 + 1] + pixels[i * 3 + 2] / 256 - 32768;
      }
    }
  }),
);

const land = new Float32Array(W * H);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const u = Math.min(width - 2, Math.max(0, ((left + x * perPixel) * tiles - x0) * 256 - 0.5));
    const v = Math.min(height - 2, Math.max(0, ((top + y * perPixel) * tiles - y0) * 256 - 0.5));
    const i = (v | 0) * width + (u | 0);
    const fx = u % 1;
    const fy = v % 1;
    land[y * W + x] = (raw[i] * (1 - fx) + raw[i + 1] * fx) * (1 - fy) + (raw[i + width] * (1 - fx) + raw[i + width + 1] * fx) * fy;
  }
}

/** 잔주름을 줄여 큰 산줄기가 보이게 한다. */
function smooth(from, radius) {
  let now = from;
  for (const step of [1, W]) {
    const next = new Float32Array(W * H);
    const length = step === 1 ? W : H;
    for (let line = 0; line < (step === 1 ? H : W); line++) {
      const start = step === 1 ? line * W : line;
      const at = (n) => now[start + Math.min(length - 1, Math.max(0, n)) * step];
      let sum = 0;
      for (let n = -radius; n <= radius; n++) sum += at(n);
      for (let n = 0; n < length; n++) {
        next[start + n * step] = sum / (2 * radius + 1);
        sum += at(n + radius + 1) - at(n - radius);
      }
    }
    now = next;
  }
  return now;
}

/** 국경과 호수. 조각난 선을 이어 고리로 만든다. */
const LAKES = "Léman|Genève|Bodensee|Untersee|Neuchâtel|Neuenburg|Bielersee|Murten|Morat|Thunersee|Brienzersee|Vierwaldst|Zugersee|Zürichsee|Obersee|Walensee|Sempachersee|Hallwilersee|Greifensee|Ägerisee|Sarnersee|Lungerersee|Lauerzer|Sihlsee|Gruyère|Maggiore|Lugano|Como|Annecy|Bourget|Pfäffikersee|Baldeggersee|Joux";
const overpass = async (name, query) =>
  JSON.parse(
    await download(name, "https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "User-Agent": "relief-map-script/1.0" },
      body: new URLSearchParams({ data: `[out:json][timeout:50];${query}out geom;` }),
      signal: AbortSignal.timeout(55_000),
    }),
  ).elements;
const area = `["natural"="water"]["name"~"${LAKES}"](45.4,5.6,48.0,10.4);`;
const [[border], waters] = await Promise.all([overpass("border.json", "relation(51701);"), overpass("lakes.json", `(relation${area}way${area});`)]);
function rings(parts) {
  const key = ({ lat, lon }) => `${lat},${lon}`;
  const left = parts.map((part) => [...part]);
  const done = [];
  while (left.length) {
    const ring = left.pop();
    while (key(ring[0]) !== key(ring.at(-1))) {
      const end = key(ring.at(-1));
      const i = left.findIndex((part) => key(part[0]) === end || key(part.at(-1)) === end);
      if (i < 0) break;
      const [part] = left.splice(i, 1);
      ring.push(...(key(part[0]) === end ? part : part.reverse()).slice(1));
    }
    done.push(ring);
  }
  return done;
}
const draw = (item) =>
  rings(item.type === "way" ? [item.geometry] : item.members.filter(({ type, role, geometry }) => type === "way" && geometry && (role === "outer" || role === "inner")).map(({ geometry }) => geometry))
    .map((ring) => `M${ring.map((point) => project(point).map((n) => n.toFixed(1)).join(" ")).join("L")}Z`)
    .join("");
const country = draw(border);
const lakes = waters.map(draw);
const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${body}</svg>`);
/** 겹친 고리가 서로 지우지 않게 하나씩 칠한다. */
const paths = (shapes, look) => shapes.map((shape) => `<path d="${shape}" ${look}/>`).join("");
const mask = async (shapes, blur) => {
  const image = sharp(svg(`<rect width="100%" height="100%"/>${paths(shapes, 'fill="#fff" fill-rule="evenodd"')}`));
  return (blur ? image.blur(blur) : image).extractChannel(0).raw().toBuffer();
};
const inside = await mask([country], 1.2);
const glow = await mask([country], 16);
const water = await mask(lakes);
const deep = await mask(lakes, 9);

/** 높이에 따른 색. 목초지에서 바위를 지나 만년설까지 */
const TINTS = [
  [200, [214, 229, 196]],
  [600, [203, 222, 180]],
  [1200, [181, 206, 160]],
  [1800, [205, 208, 176]],
  [2300, [216, 211, 198]],
  [2800, [236, 238, 240]],
  [3400, [255, 255, 255]],
];
function tint(h) {
  const i = Math.min(TINTS.length - 1, Math.max(1, TINTS.findIndex(([at]) => at > h) === -1 ? TINTS.length - 1 : TINTS.findIndex(([at]) => at > h)));
  const [[a, from], [b, to]] = [TINTS[i - 1], TINTS[i]];
  const t = Math.min(1, Math.max(0, (h - a) / (b - a)));
  return from.map((n, c) => n + (to[c] - n) * t);
}
const mix = (a, b, t) => a.map((n, c) => n + (b[c] - n) * t);

const fine = smooth(land, 1);
const broad = smooth(smooth(land, 5), 5);
const metres = perPixel * 40075016 * Math.cos((CENTER[0] * Math.PI) / 180);
const shade = (from, x, y, lift) => {
  const at = (a, b) => from[Math.min(H - 1, Math.max(0, b)) * W + Math.min(W - 1, Math.max(0, a))];
  const dx = ((at(x + 1, y) - at(x - 1, y)) / (2 * metres)) * lift;
  const dy = ((at(x, y + 1) - at(x, y - 1)) / (2 * metres)) * lift;
  // 왼쪽 위에서 비추는 빛. 평지는 0이다.
  return (0.5 * dx + 0.5 * dy + 0.707) / Math.sqrt(dx * dx + dy * dy + 1) - 0.707;
};
const out = Buffer.alloc(W * H * 3);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const light = shade(fine, x, y, 1.1) * 0.6 + shade(broad, x, y, 2) * 0.6;
    let color = tint(broad[i] * 0.35 + fine[i] * 0.65);
    color = light < 0 ? mix(color, [74, 104, 134], Math.min(0.72, -light * 0.95)) : mix(color, [255, 253, 244], Math.min(0.7, light * 1.5));
    // 이웃 나라는 옅게 가라앉히고, 국경 바깥에 엷은 그늘을 둘러 스위스를 띄운다.
    const out_ = 1 - inside[i] / 255;
    color = mix(color, [233, 240, 243], out_ * 0.74);
    color = mix(color, [92, 124, 144], out_ * (glow[i] / 255) * 0.55);
    const lake = mix([150, 209, 230], [92, 176, 210], Math.max(0, deep[i] / 255 - 0.4) / 0.6);
    color = mix(color, mix(lake, [205, 226, 235], out_ * 0.55), water[i] / 255);
    for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.min(255, Math.max(0, color[c]));
  }
}
await sharp(out, { raw: { width: W, height: H, channels: 3 } })
  .composite([{ input: svg(`${paths(lakes, 'fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"')}<path d="${country}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`) }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile("public/photos/swiss/map-relief.jpg");
console.log(W, H, "호수", waters.length);
