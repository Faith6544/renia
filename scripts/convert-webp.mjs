import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
const dir = path.join(process.cwd(),'public','images');
// convert these pngs to webp (keep originals)
const targets = ['hero-pro.png','home-card.png','include-bedroom.png','include-ironing.png','include-kitchen.png','include-living.png','pro-offices.png','pro-practices.png','pro-property-managers.png','about.png'];
for (const f of targets) {
  const p = path.join(dir,f);
  if(!fs.existsSync(p)) { console.log('MISS',f); continue; }
  const buf = fs.readFileSync(p);
  const outName = f.replace(/\.png$/i,'.webp');
  const outPath = path.join(dir,outName);
  const webp = await sharp(buf,{failOn:'none'}).rotate().webp({quality:82}).toBuffer();
  fs.writeFileSync(outPath, webp);
  const meta = await sharp(buf).metadata();
  console.log('WEBP', f, `${meta.width}x${meta.height}`, buf.length, '->', webp.length, `(${Math.round((1-webp.length/buf.length)*100)}%)`, '=>', outName);
}
