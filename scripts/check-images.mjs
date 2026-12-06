import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const imagesDir = path.join(root, "public", "images");
const mapPath = path.join(root, "src", "lib", "siteImages.ts");

const mapSrc = fs.readFileSync(mapPath, "utf8");
const refs = [...mapSrc.matchAll(/file:\s*"([^"]+)"/g)].map((m) => m[1]);
const mapFiles = new Set(refs.map((r) => r.replace(/^\/images\//, "")));

const diskFiles = fs.readdirSync(imagesDir).filter((f) => fs.statSync(path.join(imagesDir, f)).isFile());
const diskSet = new Set(diskFiles);

// Files allowed on disk but not in siteImages map (brand/assets).
const allowed = new Set([
  "logo.png",
  "logo-footer.png",
  "qrcode.png",
  "favicon.png",
  "icon.png",
  "apple-icon.png",
  "favicon.ico",
  "about.png", // legacy/extra
  "flyer-1.jpg",
  "flyer-2.jpg",
  "hero.jpg.png",
  "renia-home-reference.png",
]);

let bad = false;
for (const f of mapFiles) {
  if (!diskSet.has(f)) {
    console.error("MISSING in public/images:", f);
    bad = true;
  }
}
for (const f of diskFiles) {
  if (!mapFiles.has(f) && !allowed.has(f)) {
    console.error("UNUSED in public/images (not in map/allowlist):", f);
    bad = true;
  }
}

if (bad) process.exit(1);
console.log(`ok: ${mapFiles.size} mapped images present; ${diskFiles.length} files on disk`);
