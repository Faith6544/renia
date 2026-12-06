import fs from 'node:fs';
import path from 'node:path';
const dir = path.join(process.cwd(),'public','images');
const files = fs.readdirSync(dir).filter(f=>fs.statSync(path.join(dir,f)).isFile());
let changed=[];
for(const f of files){
  if(f === 'hero.jpg.png') continue; // keep as-is
  let n = f.toLowerCase().replace(/\s+/g,'-').replace(/_/g,'-');
  // collapse double extension like name.jpg.png
  n = n.replace(/\.(jpg|jpeg|png|webp)\.(jpg|jpeg|png|webp)$/i, '.$2');
  if(n !== f){
    const target = path.join(dir,n);
    if(fs.existsSync(target)) { console.error('CONFLICT', f, '->', n); process.exit(1); }
    fs.renameSync(path.join(dir,f), target);
    changed.push([f,n]);
  }
}
console.log('renamed:', changed.length);
for(const [a,b] of changed) console.log(a,'=>',b);
