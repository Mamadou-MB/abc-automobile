// Build statique : produit dist/ avec UNIQUEMENT les assets publics.
//   node build.mjs
import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");

const files = ["index.html", "Style.css", "Script.js", "robots.txt"];
const dirs = ["Voiturer ABC"];

await fs.rm(dist, { recursive: true, force: true });
await fs.mkdir(dist, { recursive: true });

for (const f of files) {
  await fs.copyFile(path.join(root, f), path.join(dist, f));
}
for (const d of dirs) {
  await fs.cp(path.join(root, d), path.join(dist, d), { recursive: true });
}

console.log("✓ build terminé ->", dist);
