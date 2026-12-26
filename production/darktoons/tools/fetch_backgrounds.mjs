// Fetch REAL photo backgrounds (Wikimedia Commons, freely licensed) into public/backgrounds/.
// Usage: node tools/fetch_backgrounds.mjs [name ...]   (no args = all plates below)
// Plates: night-city, loft-office, boardroom, skyline-dusk
// Writes/appends public/backgrounds/CREDITS.md with author + licence + source page for every plate.
// Commons search is intermittently "too busy" — this retries with backoff.
import { mkdir, writeFile, appendFile, access } from "node:fs/promises";

const PLATES = {
  "night-city": { q: "city skyline night", pick: 1 },
  "loft-office": { q: "open plan office interior", pick: 2 },
  "boardroom": { q: "meeting room chairs table window", pick: 1 },
  "skyline-dusk": { q: "skyline sunset", pick: 0 },
};
const UA = { "user-agent": "startupbytrey-production/1.0 (Remotion background fetch)" };
const strip = (s = "") => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function search(query) {
  const u = new URL("https://commons.wikimedia.org/w/api.php");
  u.search = new URLSearchParams({
    action: "query", generator: "search", gsrsearch: query,
    gsrnamespace: "6", gsrlimit: "8", prop: "imageinfo",
    iiprop: "url|size|extmetadata|mime", iiurlwidth: "1600", format: "json",
  }).toString();
  for (let attempt = 0; attempt < 8; attempt++) {
    const res = await fetch(u, { headers: UA });
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { error: { code: "busy-text" } }; }
    if (data.error?.code === "cirrussearch-too-busy-error" || data.error?.code === "busy-text") {
      await sleep(2000 * (attempt + 1));
      continue;
    }
    const pages = Object.values(data?.query?.pages ?? {}).sort((a, b) => a.index - b.index);
    return pages
      .map((p) => p.imageinfo?.[0])
      .filter((ii) => ii && ii.mime === "image/jpeg" && ii.width >= 1000 && ii.thumburl);
  }
  return [];
}

const wanted = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PLATES);
await mkdir("public/backgrounds", { recursive: true });
try { await access("public/backgrounds/CREDITS.md"); }
catch { await writeFile("public/backgrounds/CREDITS.md", "# Background photo credits\n\nReal photos via Wikimedia Commons. Keep this file with published videos.\n"); }

for (const name of wanted) {
  const plate = PLATES[name];
  if (!plate) { console.error(`unknown plate ${name}`); continue; }
  const hits = await search(plate.q);
  const ii = hits[plate.pick] ?? hits[0];
  if (!ii) { console.error(`no Commons hits for ${name} ("${plate.q}") after retries`); continue; }
  const res = await fetch(ii.thumburl, { headers: UA });
  if (!res.ok) { console.error(`download failed ${name}: HTTP ${res.status}`); continue; }
  await writeFile(`public/backgrounds/${name}.jpg`, Buffer.from(await res.arrayBuffer()));
  const em = ii.extmetadata ?? {};
  const credit = [
    `- **${name}.jpg** — ${strip(em.ImageDescription?.value).slice(0, 90)}`,
    `  Author: ${strip(em.Artist?.value) || "unknown"} · Licence: ${em.LicenseShortName?.value ?? "?"} · Source: ${ii.descriptionurl}`,
  ].join("\n");
  await appendFile("public/backgrounds/CREDITS.md", credit + "\n");
  console.log(`wrote public/backgrounds/${name}.jpg (${ii.width}x${ii.height})`);
}
