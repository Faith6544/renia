import fs from 'fs';
const map = {
  '/images/hero-pro.png': '/images/hero-pro.webp',
  '/images/home-card.png': '/images/home-card.webp',
  '/images/include-bedroom.png': '/images/include-bedroom.webp',
  '/images/include-ironing.png': '/images/include-ironing.webp',
  '/images/include-kitchen.png': '/images/include-kitchen.webp',
  '/images/include-living.png': '/images/include-living.webp',
  '/images/pro-offices.png': '/images/pro-offices.webp',
  '/images/pro-practices.png': '/images/pro-practices.webp',
  '/images/pro-property-managers.png': '/images/pro-property-managers.webp',
  '/images/about.png': '/images/about.webp',
};
const files = [
  'src/lib/images.ts',
  'src/lib/siteImages.ts',
  'src/lib/imageAlts.ts',
  'src/lib/media.ts',
  'src/data/reniaHome.ts',
  'src/app/page.tsx',
  'src/app/renia-home/ReniaHomeContent.tsx',
  'src/app/about/AboutContent.tsx',
  'src/app/renia-pro/ReniaProContent.tsx',
  'src/app/contact/ContactContent.tsx',
  'src/app/faq/FaqContent.tsx',
  'src/app/gallery/GalleryContent.tsx',
  'src/components/gallery/GalleryGrid.tsx',
  'scripts/check-images.mjs',
  'docs/image-map.md',
];
for (const file of files) {
  if(!fs.existsSync(file)) continue;
  let s = fs.readFileSync(file,'utf8');
  let orig = s;
  for (const [from,to] of Object.entries(map)) s = s.split(from).join(to);
  if (s !== orig) { fs.writeFileSync(file,s); console.log('UPDATED',file); }
  else console.log('NOCHANGE',file);
}
