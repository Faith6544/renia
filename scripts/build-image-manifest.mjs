import fs from 'node:fs';
import path from 'node:path';
const dir = path.join(process.cwd(),'public','images');
const files = fs.readdirSync(dir).filter(f=>fs.statSync(path.join(dir,f)).isFile());
const map = {};
for(const f of files){
  const ext = path.extname(f).toLowerCase();
  const stem = f.slice(0, -ext.length).toLowerCase();
  // keep first? but also handle double ext like hero.jpg.png -> stem hero.jpg
  map[stem] = `/images/${f}`;
  // also map without double ext
  const stem2 = stem.replace(/\.jpg$|\.jpeg$|\.png$|\.webp$/,'');
  if(stem2 !== stem) map[stem2] = `/images/${f}`;
}
fs.mkdirSync(path.join(process.cwd(),'src','lib'), {recursive:true});
fs.writeFileSync(path.join(process.cwd(),'src','lib','image-manifest.json'), JSON.stringify(map,null,2)+"\n");
console.log('ok', Object.keys(map).length);

