// Fetch a company's proper logo (Simple Icons glyph via jsDelivr) into public/logos/.
// Usage: node tools/fetch_logo.mjs <slug> <name> [brandColorHex]
//   e.g. node tools/fetch_logo.mjs slack slack 4A154B
//        node tools/fetch_logo.mjs netflix netflix E50914
//        node tools/fetch_logo.mjs airbnb airbnb FF5A5F
// Source: simple-icons npm package (CC0 glyphs, official brand shapes).
// Output: public/logos/<name>.svg with fill + 512px intrinsic size injected for crisp textures.
import { mkdir, writeFile } from "node:fs/promises";

const [slug, name, color = "111111"] = process.argv.slice(2);
if (!slug || !name) {
  console.error("usage: node tools/fetch_logo.mjs <slug> <name> [brandColorHex]");
  process.exit(1);
}
const url = `https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/${slug}.svg`;
const res = await fetch(url, { headers: { "user-agent": "startupbytrey-production/1.0" } });
if (!res.ok) {
  console.error(`HTTP ${res.status} for ${url} — wrong slug? Browse https://simpleicons.org`);
  process.exit(1);
}
let svg = await res.text();
const fill = color.startsWith("#") ? color : `#${color}`;
svg = svg.replace("<svg", `<svg width="512" height="512" fill="${fill}"`);
await mkdir("public/logos", { recursive: true });
await writeFile(`public/logos/${name}.svg`, svg);
console.log(`wrote public/logos/${name}.svg from ${url} (fill ${fill})`);
