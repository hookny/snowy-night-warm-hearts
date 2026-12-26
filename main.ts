// Snowy Night, Warm Hearts — build entry (Node 22+).
// Run: node main.ts   ->  writes the playable static game to out/
import { cpSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameDir: string = join(root, "game");
const outDir: string = join(root, "out");
const indexPath: string = join(gameDir, "index.html");

if (!existsSync(indexPath)) {
  console.error("Missing game/index.html — nothing to build.");
  process.exit(1);
}
const html: string = readFileSync(indexPath, "utf8");
for (const needle of ["<canvas", "Snowy Night, Warm Hearts", "requestAnimationFrame"]) {
  if (!html.includes(needle)) {
    console.error(`game/index.html failed sanity check: missing ${needle}`);
    process.exit(1);
  }
}
mkdirSync(outDir, { recursive: true });
cpSync(gameDir, outDir, { recursive: true });
console.log(`Built out/index.html (${statSync(join(outDir, "index.html")).size} bytes). Open it in a desktop browser — fully offline, no network requests.`);
