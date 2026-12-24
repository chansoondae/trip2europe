/**
 * 스위스 페이지에서 도시를 누르면 나오는 확대 지도의 바탕(public/photos/swiss/map-<도시>.jpg)을 그린다.
 * 전체 지도(scripts/swiss-map.mjs)와 같은 빛과 색을 쓴다. 호텔과 명소는 components/SwissCityMap.tsx가 얹는다.
 * 쓰는 법: node scripts/swiss-city-maps.mjs <받은 자료를 둘 폴더> [도시 ...]
 * 중심과 너비는 data/swiss-views.json에서 고친다. 고도는 Terrain Tiles, 나머지는 오픈스트리트맵에서 받는다.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const views = JSON.parse(await readFile("data/swiss-views.json", "utf8"));
const [cache, ...picked] = process.argv.slice(2);
if (!cache) throw new Error("받은 자료를 둘 폴더를 적어 주세요.");
await mkdir(cache, { recursive: true });

/** 전체 지도처럼 가로세로 1000칸을 가운데 두고 사방으로 더 넓게 그린다. */
const UNITS = [2100, 1300];
const SCALE = 1.4;
const [W, H] = UNITS.map((n) => Math.round(n * SCALE));
const EARTH = 40075016;
/** 서버가 닫혀 있으면 OVERPASS 환경 변수로 다른 공개 서버를 적는다. */
const OVERPASS = process.env.OVERPASS ?? "https://overpass-api.de/api/interpreter";
const mercator = (lat, lng) => [(lng + 180) / 360, (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2];
const unmercator = (x, y) => [(Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI, x * 360 - 180];

async function download(name, url, init) {
  const file = path.join(cache, name);
  if (existsSync(file)) return readFile(file);
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url, { ...init, signal: AbortSignal.timeout(90_000) }).catch((error) => ({ ok: false, status: error.name }));
    if (response.ok) {
      const data = Buffer.from(await response.arrayBuffer());
      await writeFile(file, data);
      return data;
    }
    if (attempt === 4) throw new Error(`${name} ${response.status}`);
    await new Promise((r) => setTimeout(r, attempt * 4000));
  }
}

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

const TINTS = [
  [200, [214, 229, 196]],
  [600, [203, 222, 180]],
  [1200, [181, 206, 160]],
  [1800, [205, 208, 176]],
  [2300, [216, 211, 198]],
  [2800, [236, 238, 240]],
  [3400, [255, 255, 255]],
];
const mix = (a, b, t) => a.map((n, c) => n + (b[c] - n) * t);
function tint(h) {
  const above = TINTS.findIndex(([at]) => at > h);
  const i = Math.max(1, above === -1 ? TINTS.length - 1 : above);
  const [[a, from], [b, to]] = [TINTS[i - 1], TINTS[i]];
  return mix(from, to, Math.min(1, Math.max(0, (h - a) / (b - a))));
}

/** 조각난 선을 이어 고리로 만든다. */
function rings(parts) {
  const key = ({ lat, lon }) => `${lat},${lon}`;
  const rest = parts.map((part) => [...part]);
  const done = [];
  while (rest.length) {
    const ring = rest.pop();
    while (key(ring[0]) !== key(ring.at(-1))) {
      const end = key(ring.at(-1));
      const i = rest.findIndex((part) => key(part[0]) === end || key(part.at(-1)) === end);
      if (i < 0) break;
      const [part] = rest.splice(i, 1);
      ring.push(...(key(part[0]) === end ? part : part.reverse()).slice(1));
    }
    done.push(ring);
  }
  return done;
}

async function paint(name, { center: [lat, lng], km, detail }) {
  const metres = km / SCALE;
  const perPixel = metres / (EARTH * Math.cos((lat * Math.PI) / 180));
  const [cx, cy] = mercator(lat, lng);
  const [left, top] = [cx - (W / 2) * perPixel, cy - (H / 2) * perPixel];
  const project = ({ lat, lon }) => {
    const [x, y] = mercator(lat, lon);
    return `${((x - left) / perPixel).toFixed(1)} ${((y - top) / perPixel).toFixed(1)}`;
  };

  // 고도
  const zoom = Math.min(13, Math.ceil(Math.log2(1 / (perPixel * 256))));
  const tiles = 2 ** zoom;
  const range = (from, size) => [Math.floor(from * tiles), Math.floor((from + size * perPixel) * tiles)];
  const [x0, x1] = range(left, W);
  const [y0, y1] = range(top, H);
  const width = (x1 - x0 + 1) * 256;
  const height = (y1 - y0 + 1) * 256;
  const raw = new Float32Array(width * height);
  const jobs = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) jobs.push([x, y]);
  const elevation = Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let job = jobs.pop(); job; job = jobs.pop()) {
        const [x, y] = job;
        const png = await download(`${zoom}-${x}-${y}.png`, `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${zoom}/${x}/${y}.png`);
        const pixels = await sharp(png).removeAlpha().raw().toBuffer();
        for (let i = 0; i < 65536; i++) {
          raw[((y - y0) * 256 + (i >> 8)) * width + (x - x0) * 256 + (i & 255)] = pixels[i * 3] * 256 + pixels[i * 3 + 1] + pixels[i * 3 + 2] / 256 - 32768;
        }
      }
    }),
  );

  // 물, 숲, 시가지, 길
  const [n, w] = unmercator(left, top);
  const [s, e] = unmercator(left + W * perPixel, top + H * perPixel);
  const streets = detail ? "|unclassified|residential|living_street|pedestrian" : "";
  const query = `[out:json][timeout:80][bbox:${s.toFixed(4)},${w.toFixed(4)},${n.toFixed(4)},${e.toFixed(4)}];(
    way["natural"="water"];relation["natural"="water"];
    way["waterway"="river"];
    way["landuse"~"^(forest|residential|commercial|retail|industrial)$"];relation["landuse"~"^(forest|residential|commercial|retail|industrial)$"];
    way["natural"="wood"];relation["natural"="wood"];
    way["highway"~"^(motorway|trunk|primary|secondary|tertiary${streets})$"];
    way["railway"="rail"][!"service"];
    way["aeroway"="runway"];
    ${detail ? 'way["building"];' : ""}
  );out geom;`;
  const [osm] = await Promise.all([
    download(`${name}.json`, OVERPASS, { method: "POST", headers: { "User-Agent": "relief-map-script/1.0" }, body: new URLSearchParams({ data: query }) }),
    elevation,
  ]);
  const { elements, remark } = JSON.parse(osm);
  if (remark) throw new Error(`${name} ${remark}`);
  const line = (points) => `M${points.map(project).join("L")}`;
  const shape = (item) =>
    rings(item.type === "way" ? [item.geometry] : item.members.filter(({ type, geometry }) => type === "way" && geometry).map(({ geometry }) => geometry.filter(Boolean)))
      .map((ring) => `${line(ring)}Z`)
      .join("");
  const has = (test) => elements.filter(({ tags = {} }) => test(tags));
  const fill = (items, look) => items.map((item) => `<path d="${shape(item)}" fill-rule="evenodd" ${look}/>`).join("");
  const stroke = (items, look) => (items.length ? `<path d="${items.map(({ geometry }) => line(geometry)).join("")}" fill="none" stroke-linejoin="round" stroke-linecap="round" ${look}/>` : "");
  const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${body}</svg>`);

  const woods = has((t) => t.landuse === "forest" || t.natural === "wood");
  const town = has((t) => /^(residential|commercial|retail|industrial)$/.test(t.landuse));
  const lakes = has((t) => t.natural === "water");
  const flat = await sharp(svg(`${fill(woods, 'fill="#8fb77f" fill-opacity=".62"')}${fill(town, 'fill="#f3e9da" fill-opacity=".9"')}`)).ensureAlpha().raw().toBuffer();

  const land = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = Math.min(width - 2, Math.max(0, ((left + x * perPixel) * tiles - x0) * 256 - 0.5));
      const v = Math.min(height - 2, Math.max(0, ((top + y * perPixel) * tiles - y0) * 256 - 0.5));
      const i = (v | 0) * width + (u | 0);
      const [fx, fy] = [u % 1, v % 1];
      land[y * W + x] = (raw[i] * (1 - fx) + raw[i + 1] * fx) * (1 - fy) + (raw[i + width] * (1 - fx) + raw[i + width + 1] * fx) * fy;
    }
  }
  // 고도 자료의 칸이 드러나지 않을 만큼 고르게 편다.
  const grid = Math.ceil((EARTH * Math.cos((lat * Math.PI) / 180)) / tiles / 256 / metres);
  const fine = smooth(smooth(land, grid + 1), grid + 1);
  const broad = smooth(smooth(fine, 9), 9);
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
      let color = mix(tint(fine[i]), [flat[i * 4], flat[i * 4 + 1], flat[i * 4 + 2]], flat[i * 4 + 3] / 255);
      const light = shade(fine, x, y, 1.1) * 0.6 + shade(broad, x, y, 1.8) * 0.5;
      color = light < 0 ? mix(color, [74, 104, 134], Math.min(0.66, -light * 0.95)) : mix(color, [255, 253, 244], Math.min(0.6, light * 1.4));
      for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.min(255, Math.max(0, color[c]));
    }
  }

  const road = (kinds) => has((t) => new RegExp(`^(${kinds})$`).test(t.highway) && t.tunnel !== "yes");
  const [small, middle, large] = [road("unclassified|residential|living_street|pedestrian"), road("primary|secondary|tertiary"), road("motorway|trunk")];
  const rail = has((t) => t.railway === "rail" && t.tunnel !== "yes");
  const wide = detail ? 1.7 : 1;
  const layers = [
    fill(lakes, 'fill="#7cc2dd" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"'),
    stroke(has((t) => t.waterway === "river" && t.tunnel !== "yes"), `stroke="#7cc2dd" stroke-width="${2.4 * wide}"`),
    fill(has((t) => t.building), 'fill="#d9c6ae"'),
    stroke(small, 'stroke="#fff" stroke-opacity=".85" stroke-width="2.2"'),
    stroke(middle, `stroke="#b9a68d" stroke-opacity=".5" stroke-width="${3.4 * wide}"`),
    stroke(middle, `stroke="#fff" stroke-width="${2.2 * wide}"`),
    stroke(large, `stroke="#c79a55" stroke-opacity=".7" stroke-width="${5 * wide}"`),
    stroke(large, `stroke="#ffe3a6" stroke-width="${3.4 * wide}"`),
    stroke(rail, `stroke="#5f7480" stroke-opacity=".75" stroke-width="${1.5 * wide}"`),
    stroke(has((t) => t.aeroway === "runway"), 'stroke="#fff" stroke-width="7"'),
  ];
  const file = `public/photos/swiss/map-${name}.jpg`;
  await sharp(out, { raw: { width: W, height: H, channels: 3 } })
    .composite([{ input: await sharp(svg(layers.join("")), { unlimited: true }).png().toBuffer() }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(file);
  console.log(file, W, H, elements.length);
}

// 오픈스트리트맵 서버는 한 번에 두 요청까지 받는다.
const names = picked.length ? picked : Object.keys(views);
await Promise.all(
  [0, 1].map(async () => {
    for (let name = names.shift(); name; name = names.shift()) await paint(name, views[name]);
  }),
);
