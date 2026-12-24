/**
 * 런던·파리 페이지에서 도시를 누르면 나오는 확대 지도의 바탕(public/photos/londonparis-tour/map-<도시>.jpg)을 그린다.
 * 전체 지도(scripts/londonparis-map.mjs)와 같은 색을 쓴다. 볼거리는 components/LondonParisMap.tsx가 얹는다.
 * 쓰는 법: node scripts/londonparis-city-maps.mjs <받은 자료를 둘 폴더>
 * 중심과 너비는 data/londonparis-views.json에서 고친다. 길과 건물, 강은 OpenFreeMap의 오픈스트리트맵 벡터 타일에서 받는다.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { gunzipSync } from "node:zlib";
import sharp from "sharp";

const views = JSON.parse(await readFile("data/londonparis-views.json", "utf8"));
const cache = process.argv[2];
if (!cache) throw new Error("받은 자료를 둘 폴더를 적어 주세요.");
await mkdir(cache, { recursive: true });

/** 전체 지도처럼 가로세로 1000칸을 가운데 두고 사방으로 더 넓게 그린다. */
const UNITS = [2100, 1300];
const SCALE = 1.6;
const [W, H] = UNITS.map((n) => Math.round(n * SCALE));
const Z = 14;
const mercator = (lat, lng) => [(lng + 180) / 360, (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2];

async function get(url) {
  const response = await fetch(url, { headers: { "User-Agent": "relief-map-script/1.0" }, signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url} ${response.status}`);
  return response;
}
const [template] = (await (await get("https://tiles.openfreemap.org/planet")).json()).tiles;
async function tile(x, y) {
  const file = path.join(cache, `ofm-${Z}-${x}-${y}.pbf`);
  if (existsSync(file)) return readFile(file);
  let data = Buffer.from(await (await get(template.replace("{z}", Z).replace("{x}", x).replace("{y}", y))).arrayBuffer());
  if (data[0] === 0x1f && data[1] === 0x8b) data = gunzipSync(data);
  await writeFile(file, data);
  return data;
}

/** 프로토콜 버퍼의 [번호, 값]을 차례로 읽는다. */
function* fields(bytes) {
  let at = 0;
  const varint = () => {
    let [value, scale] = [0, 1];
    for (;;) {
      const byte = bytes[at++];
      value += (byte & 127) * scale;
      if (byte < 128) return value;
      scale *= 128;
    }
  };
  while (at < bytes.length) {
    const key = varint();
    const type = key & 7;
    if (type === 0) yield [key >> 3, varint()];
    else if (type === 2) {
      const size = varint();
      yield [key >> 3, bytes.subarray(at, (at += size))];
    } else at += type === 1 ? 8 : 4;
  }
}
function numbers(bytes) {
  const list = [];
  let [value, scale] = [0, 1];
  for (const byte of bytes) {
    value += (byte & 127) * scale;
    if (byte < 128) {
      list.push(value);
      [value, scale] = [0, 1];
    } else scale *= 128;
  }
  return list;
}
/** 벡터 타일을 { 층: [{ tags, type, lines }] }로 푼다. */
function decode(bytes) {
  const layers = {};
  for (const [, body] of fields(bytes)) {
    let name = "";
    let extent = 4096;
    const [keys, values, raw] = [[], [], []];
    for (const [id, value] of fields(body)) {
      if (id === 1) name = Buffer.from(value).toString();
      else if (id === 2) raw.push(value);
      else if (id === 3) keys.push(Buffer.from(value).toString());
      else if (id === 4) values.push([...fields(value)].map(([kind, v]) => (kind === 1 ? Buffer.from(v).toString() : v))[0]);
      else if (id === 5) extent = value;
    }
    layers[name] = raw.map((feature) => {
      const tags = {};
      let type = 0;
      const lines = [];
      for (const [id, value] of fields(feature)) {
        if (id === 2) numbers(value).forEach((n, i, all) => i % 2 || (tags[keys[n]] = values[all[i + 1]]));
        else if (id === 3) type = value;
        else if (id === 4) {
          const steps = numbers(value);
          let [x, y] = [0, 0];
          for (let i = 0; i < steps.length; ) {
            const [command, count] = [steps[i] & 7, steps[i++] >> 3];
            if (command === 7) continue;
            for (let n = 0; n < count; n++) {
              x += steps[i] % 2 ? -(steps[i] + 1) / 2 : steps[i] / 2;
              y += steps[i + 1] % 2 ? -(steps[i + 1] + 1) / 2 : steps[i + 1] / 2;
              i += 2;
              if (command === 1) lines.push([]);
              lines.at(-1).push([x / extent, y / extent]);
            }
          }
        }
      }
      return { tags, type, lines };
    });
  }
  return layers;
}

async function paint(name, { center: [lat, lng], km }) {
  const perPixel = km / SCALE / (40075016 * Math.cos((lat * Math.PI) / 180));
  const [cx, cy] = mercator(lat, lng);
  const [left, top] = [cx - (W / 2) * perPixel, cy - (H / 2) * perPixel];
  const tiles = 2 ** Z;
  const range = (from, size) => [Math.floor(from * tiles), Math.floor((from + size * perPixel) * tiles)];
  const [x0, x1] = range(left, W);
  const [y0, y1] = range(top, H);
  const jobs = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) jobs.push([x, y]);
  const count = jobs.length;
  const items = [];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let job = jobs.pop(); job; job = jobs.pop()) {
        const [x, y] = job;
        const point = ([u, v]) => `${(((x + u) / tiles - left) / perPixel).toFixed(1)} ${(((y + v) / tiles - top) / perPixel).toFixed(1)}`;
        for (const [layer, features] of Object.entries(decode(await tile(x, y)))) {
          for (const { tags, type, lines } of features) if (type > 1) items.push({ layer, tags, type, d: lines.map((line) => `M${line.map(point).join("L")}${type === 3 ? "Z" : ""}`).join("") });
        }
      }
    }),
  );
  const pick = (layer, type, test = () => true) => items.filter((item) => item.layer === layer && item.type === type && test(item.tags));
  const fill = (list, look) => `<g fill-rule="evenodd" ${look}>${list.map(({ d }) => `<path d="${d}"/>`).join("")}</g>`;
  const stroke = (list, color, width, opacity = 1) => `<path d="${list.map(({ d }) => d).join("")}" fill="none" stroke="${color}" stroke-width="${width}" stroke-opacity="${opacity}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const road = (...kinds) => pick("transportation", 2, (t) => kinds.includes(t.class) && t.brunnel !== "tunnel");
  const [small, middle, large] = [road("minor"), road("primary", "secondary", "tertiary"), road("motorway", "trunk")];
  const body = [
    '<rect width="100%" height="100%" fill="#f3e9da"/>',
    fill(pick("landuse", 3, (t) => t.class === "cemetery" || t.class === "pitch"), 'fill="#cfe0b8"'),
    fill([...pick("landcover", 3, (t) => t.class === "grass"), ...pick("park", 3)], 'fill="#c3dcaa"'),
    fill(pick("landcover", 3, (t) => t.class === "wood"), 'fill="#9fc48b"'),
    stroke(small, "#fff", 2.6),
    fill(pick("building", 3), 'fill="#e3d1ba"'),
    fill(pick("water", 3), 'fill="#7cc2dd"'),
    stroke(road("rail"), "#8b9aa3", 1.4, 0.6),
    stroke([...middle, ...large], "#b9a68d", 7, 0.45),
    stroke(middle, "#fff", 5),
    stroke(large, "#ffe3a6", 5.4),
  ].join("");
  const file = `public/photos/londonparis-tour/map-${name}.jpg`;
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${body}</svg>`), { unlimited: true }).jpeg({ quality: 78, mozjpeg: true }).toFile(file);
  console.log(file, "타일", count, "도형", items.length);
}
await Promise.all(Object.entries(views).map(([name, view]) => paint(name, view)));
