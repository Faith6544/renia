import fs from 'fs';
let s = fs.readFileSync('src/app/page.tsx','utf8');
const before = s;
s = s.split('â˜…').join('★');
s = s.split('Â·').join('·');
s = s.split('â€œ').join('\u201C');
s = s.split('â€�').join('\u201D');
if (s === before) console.log('NO CHANGE');
else { fs.writeFileSync('src/app/page.tsx',s,'utf8'); console.log('fixed'); }
