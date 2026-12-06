import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
const dir = path.join(process.cwd(),'public','images');
const files = fs.readdirSync(dir).filter(f=>/\.(jpe?g|png)$/i.test(f));
for (const f of files) {
  const p = path.join(dir,f);
  const buf = fs.readFileSync(p);
  const meta = await sharp(buf,{failOn:'none'}).metadata();
  const ext = path.extname(f).toLowerCase();
  let out;
  if (ext === '.jpg' || ext === '.jpeg') {
    out = await sharp(buf,{failOn:'none'}).rotate().jpeg({quality:82, mozjpeg:true, progressive:true}).toBuffer();
  } else if (ext === '.png') {
    out = await sharp(buf,{failOn:'none'}).rotate().png({compressionLevel:9, palette:false}).toBuffer();
  } else {
    continue;
  }
  if (out.length < buf.length) {
    fs.writeFileSync(p,out);
    console.log('OPT', f, `${meta.width}x${meta.height}`, buf.length, '->', out.length, `(${Math.round((1-out.length/buf.length)*100)}%)`);
  } else {
    console.log('SKIP', f, `${meta.width}x${meta.height}`, buf.length, '<=', out.length);
  }
}
