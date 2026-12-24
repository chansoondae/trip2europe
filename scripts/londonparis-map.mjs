/**
 * 런던·파리 페이지 전체 지도의 바탕(public/photos/londonparis-tour/map-london-paris.jpg)을 그린다. 장소와 경로는 components/LondonParisMap.tsx가 얹는다.
 * 쓰는 법: node scripts/londonparis-map.mjs <받은 자료를 둘 폴더>
 * 고도는 Terrain Tiles, 해안선과 국경, 강, 시가지는 Natural Earth에서 받는다.
 * 중심과 축척(CENTER, SPAN)은 components/LondonParisMap.tsx와 같아야 한다.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const CENTER = [50.2, 1.1];
/** 지도 1000칸이 덮는 메르카토르 너비(세계 = 1) */
const SPAN = 0.024;
const UNITS = [2100, 1300];
const SCALE = 1.6;
const [W, H] = UNITS.map((n) => Math.round(n * SCALE));
const Z = 8;

const cache = process.argv[2];
if (!cache) throw new Error("받은 자료를 둘 폴더를 적어 주세요.");
await mkdir(cache, { recursive: true });

const mercator = (lat, lng) => [(lng + 180) / 360, (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2];
const [cx, cy] = mercator(...CENTER);
const perPixel = SPAN / 1000 / SCALE;
const [left, top] = [cx - (W / 2) * perPixel, cy - (H / 2) * perPixel];
const project = ([lng, lat]) => {
  const [x, y] = mercator(Math.max(-85, Math.min(85, lat)), lng);
  return `${((x - left) / perPixel).toFixed(1)} ${((y - top) / perPixel).toFixed(1)}`;
};

async function download(name, url) {
  const file = path.join(cache, name);
  if (existsSync(file)) return readFile(file);
  const response = await fetch(url, { signal: AbortSignal.timeout(90_000) });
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
const elevation = Array.from({ length: 8 }, async () => {
  for (let job = jobs.pop(); job; job = jobs.pop()) {
    const [x, y] = job;
    const png = await download(`${Z}-${x}-${y}.png`, `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`);
    const pixels = await sharp(png).removeAlpha().raw().toBuffer();
    for (let i = 0; i < 65536; i++) {
      raw[((y - y0) * 256 + (i >> 8)) * width + (x - x0) * 256 + (i & 255)] = pixels[i * 3] * 256 + pixels[i * 3 + 1] + pixels[i * 3 + 2] / 256 - 32768;
    }
  }
});
const earth = async (name) => JSON.parse(await download(`${name}.geojson`, `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/${name}.geojson`)).features;
const [countries, towns, rivers, moreRivers] = await Promise.all([
  earth("ne_10m_admin_0_countries"),
  earth("ne_10m_urban_areas"),
  earth("ne_10m_rivers_lake_centerlines"),
  earth("ne_10m_rivers_europe"),
  ...elevation,
]);

const near = ({ geometry }) => {
  if (!geometry) return false;
  const flat = geometry.coordinates.flat(Infinity);
  for (let i = 0; i < flat.length; i += 2) if (flat[i] > -12 && flat[i] < 14 && flat[i + 1] > 44 && flat[i + 1] < 56) return true;
  return false;
};
const line = (points) => `M${points.map(project).join("L")}`;
const area = ({ geometry: { type, coordinates } }) => (type === "Polygon" ? [coordinates] : coordinates).flatMap((polygon) => polygon.map((ring) => `${line(ring)}Z`)).join("");
const stream = ({ geometry: { type, coordinates } }) => (type === "LineString" ? [coordinates] : coordinates).map(line).join("");
const lands = countries.filter(near);
const all = lands.map(area);
const main = lands.filter(({ properties }) => ["GBR", "FRA"].includes(properties.ADM0_A3)).map(area);
const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${body}</svg>`);
const paths = (shapes, look) => shapes.map((shape) => `<path d="${shape}" ${look}/>`).join("");
const mask = async (shapes, blur) => {
  const image = sharp(svg(`<rect width="100%" height="100%"/>${paths(shapes, 'fill="#fff" stroke="#fff" stroke-width=".6" fill-rule="evenodd"')}`));
  return (blur ? image.blur(blur) : image).extractChannel(0).raw().toBuffer();
};
const [ground, shore, inside, town] = await Promise.all([mask(all), mask(all, 34), mask(main), mask(towns.filter(near).map(area), 1.2)]);

const land = new Float32Array(W * H);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const u = Math.min(width - 2, Math.max(0, ((left + x * perPixel) * tiles - x0) * 256 - 0.5));
    const v = Math.min(height - 2, Math.max(0, ((top + y * perPixel) * tiles - y0) * 256 - 0.5));
    const i = (v | 0) * width + (u | 0);
    const [fx, fy] = [u % 1, v % 1];
    // 바다 밑 지형은 그리지 않는다.
    land[y * W + x] = Math.max(0, (raw[i] * (1 - fx) + raw[i + 1] * fx) * (1 - fy) + (raw[i + width] * (1 - fx) + raw[i + width + 1] * fx) * fy);
  }
}
function smooth(from, radius) {
  let now = from;
  for (const step of [1, W]) {
    const next = new Float32Array(W * H);
    const length = step === 1 ? W : H;
    for (let row = 0; row < (step === 1 ? H : W); row++) {
      const start = step === 1 ? row * W : row;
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

/** 높이에 따른 색. 낮은 땅이 대부분이라 스위스 지도보다 촘촘하게 나눈다. */
const TINTS = [
  [0, [224, 235, 206]],
  [90, [209, 226, 186]],
  [220, [190, 212, 165]],
  [500, [178, 200, 152]],
  [1000, [205, 208, 176]],
  [2000, [236, 238, 240]],
];
const mix = (a, b, t) => a.map((n, c) => n + (b[c] - n) * t);
function tint(h) {
  const above = TINTS.findIndex(([at]) => at > h);
  const i = Math.max(1, above === -1 ? TINTS.length - 1 : above);
  const [[a, from], [b, to]] = [TINTS[i - 1], TINTS[i]];
  return mix(from, to, Math.min(1, Math.max(0, (h - a) / (b - a))));
}
const fine = smooth(land, 1);
const broad = smooth(smooth(land, 5), 5);
const metres = perPixel * 40075016 * Math.cos((CENTER[0] * Math.PI) / 180);
const shade = (from, x, y, lift) => {
  const at = (a, b) => from[Math.min(H - 1, Math.max(0, b)) * W + Math.min(W - 1, Math.max(0, a))];
  const dx = ((at(x + 1, y) - at(x - 1, y)) / (2 * metres)) * lift;
  const dy = ((at(x, y + 1) - at(x, y - 1)) / (2 * metres)) * lift;
  return (0.5 * dx + 0.5 * dy + 0.707) / Math.sqrt(dx * dx + dy * dy + 1) - 0.707;
};
const out = Buffer.alloc(W * H * 3);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    // 언덕이 낮아 높낮이를 크게 부풀려 그늘을 준다.
    const light = shade(fine, x, y, 9) * 0.5 + shade(broad, x, y, 16) * 0.6;
    let color = mix(tint(fine[i]), [243, 229, 212], (town[i] / 255) * 0.9);
    color = light < 0 ? mix(color, [74, 104, 134], Math.min(0.5, -light * 0.8)) : mix(color, [255, 253, 244], Math.min(0.6, light * 1.3));
    color = mix(color, [233, 240, 243], (1 - inside[i] / 255) * 0.7);
    const sea = mix([112, 184, 214], [176, 221, 236], Math.min(1, (shore[i] / 255) * 1.9));
    color = mix(sea, color, ground[i] / 255);
    for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.min(255, Math.max(0, color[c]));
  }
}
const water = [...rivers, ...moreRivers].filter(near).map(stream);
await sharp(out, { raw: { width: W, height: H, channels: 3 } })
  .composite([{ input: svg(`${paths(water, 'fill="none" stroke="#7cc2dd" stroke-width="2" stroke-linejoin="round"')}${paths(all, 'fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"')}`) }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile("public/photos/londonparis-tour/map-london-paris.jpg");
console.log(W, H, lands.length, water.length);
