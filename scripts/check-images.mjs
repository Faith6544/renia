import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = process.cwd();
const imagesDir = path.join(root, "public", "images");
const imagesTs = fs.readFileSync(path.join(root, "src", "lib", "images.ts"), "utf8");

// extract literal paths like "/images/foo.png"
const refs = [...imagesTs.matchAll(/"\/images\/([^"]+)"/g)].map((m) => m[1]);
const uniqueRefs = [...new Set(refs)];

let bad = false;
for (const name of uniqueRefs) {
  const p = path.join(imagesDir, name);
  if (!fs.existsSync(p)) {
    console.error("MISSING image file referenced by src/lib/images.ts:", `/images/${name}`);
    bad = true;
  }
}

const diskFiles = fs.readdirSync(imagesDir).filter((f) => fs.statSync(path.join(imagesDir, f)).isFile());
const diskSet = new Set(diskFiles);
const used = new Set(uniqueRefs);
// files allowed on disk but not necessarily referenced by a slot
const allowedExtra = new Set([
  "logo.png",
  "logo-footer.png",
  "qrcode.png",
  "favicon.png",
  "icon.png",
  "apple-icon.png",
  "favicon.ico",
  "about.png",
  "about.webp",
  "flyer-1.jpg",
  "flyer-2.jpg",
  "hero-pro.webp",
  "hero.jpg",
  "hero-pro.png",
  "about-hero.jpg",
  "deep.jpg",
  "deep-clean.jpg",
  "ref.png",
  "home-card.webp",
  "include-bedroom.webp",
  "include-ironing.webp",
  "include-kitchen.webp",
  "include-living.webp",
  "pro-airbnb.jpg",
  "pro-offices.webp",
  "pro-practices.webp",
  "pro-property-managers.webp",
  "pro-shops.jpg",
  "renia-home-reference.png",
  // originals replaced by webp (kept)
  "hero-pro.png",
  "home-card.png",
  "include-bedroom.png",
  "include-ironing.png",
  "include-kitchen.png",
  "include-living.png",
  "pro-offices.png",
  "pro-practices.png",
  "pro-property-managers.png",
  "about.png",
  "about.webp",
]);
for (const f of diskFiles) {
  if (!used.has(f) && !allowedExtra.has(f)) {
    console.error("UNUSED image in public/images (not referenced by lib/images.ts or allowlist):", f);
    bad = true;
  }
}

// check tracked
try {
  const out = execSync("git ls-files --others --exclude-standard -- public/images", { cwd: root, encoding: "utf8" }).trim();
  if (out) {
    console.error("UNTRACKED image files (run: git add public/images && git commit -m \"add images\" && git push):");
    console.error(out);
    bad = true;
  }
} catch {
  // ignore git errors
}

if (bad) process.exit(1);
console.log(`ok: ${uniqueRefs.length} image refs resolved; ${diskFiles.length} files on disk; all tracked`);


