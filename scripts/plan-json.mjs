/**
 * data/plan-b.ts의 출발일별 일정을 JSON으로 내보낸다. 견적서 엑셀(scripts/make_quote.py)이 읽는다.
 * Node가 TypeScript를 그대로 읽으므로 따로 빌드할 필요가 없다. "@/" 경로와 JSON import만 여기서 풀어 준다.
 *   node scripts/plan-json.mjs > plan.json
 */
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const withExtension = (path) => [path, `${path}.ts`, `${path}.tsx`].find((p) => existsSync(p) && !p.endsWith("/"));

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) specifier = pathToFileURL(withExtension(root + specifier.slice(2)) ?? specifier).href;
    else if (specifier.startsWith(".") && !/\.\w+$/.test(specifier)) {
      const found = withExtension(fileURLToPath(new URL(specifier, context.parentURL)));
      if (found) specifier = pathToFileURL(found).href;
    }
    if (specifier.endsWith(".json")) context = { ...context, importAttributes: { type: "json" } };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.endsWith(".json")) context = { ...context, importAttributes: { type: "json" } };
    return next(url, context);
  },
});

const { departures } = await import(pathToFileURL(`${root}data/plan-b.ts`).href);
process.stdout.write(JSON.stringify(departures));
