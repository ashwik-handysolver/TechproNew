// Downloads the original photos from the live TechPro site and builds optimised WebP variants.
// Usage: node scripts/images.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const B = 'https://techprocanada.com/wp-content/uploads/';
const G = '2025/06/Copy-of-';
const list = {
  // key: path under uploads
  hero1: '2025/06/1-1.png', hero2: '2025/06/2.png', hero3: '2025/06/3.png',
  featuresBg: '2025/05/features-bg.png',
  shop1: '2025/05/20240815_162800-scaled-1.jpg', shop2: '2025/05/20240815_160950-scaled-1.jpg',
  cap1: '2025/05/20240815_160410-scaled-1.jpg', cap2: '2025/05/20240815_160421-scaled-2.jpg', cap3: '2025/05/20240815_160428-scaled-1.jpg',
  machine1: '2025/06/machining448x336-1.png', machine2: '2025/06/mandrel448x336.png', machine3: '2025/06/pinchroll448x336-1-1.png',
  sliderBanner: '2025/04/Slider-Image09.jpg',
  about1: '2025/07/a-person-cnc-machining-1.jpg', about2: '2025/07/Screenshot-2025-07-01-174920-2.png',
  about3: '2025/07/pngtree-high-precision-cnc-milling-drilling-machines-in-action-at-a-modern-image_16320626-3-1-1.png', about4: '2025/07/Picture1-4-1-1000x0-c-default.png',
  svc1: '2025/06/Closeup-of-CNC-machine-with-sparks-1.jpg', svc2: '2025/05/Welding-scaled.jpg', svc3: '2025/05/Prototype-Development-and-Custom-Parts-1-scaled.jpg',
  svc4: '2025/05/Precision-Machining-for-Power-Systems-scaled.jpg', svc5: '2025/06/Copy-of-industrial-welders-working-sparks-heavy-metal-fabrication-high-quality-photo-362092374.webp', svc6: '2025/05/Hydraulic-and-Pneumatic-Support-scaled.jpg',
  svc7: '2025/06/Copy-of-598_1200x675.jpg', svc8: '2025/06/Copy-of-istockphoto-959244462-640x640-1.jpg', svc9: '2025/07/image27.jpg',
  svc10: '2025/06/Copy-of-AdobeStock_172041052-scaled-1.jpeg', svc11: '2025/05/Custom-Assembly-for-Control-Systems.jpg', svc12: '2025/06/Copy-of-istockphoto-1367617035-612x612-1.jpg',
};
const gallery = ['unwinder-mandrel-scaled.jpg','Uncoiler-Housing-scaled.jpg','IMG-20240821-WA0009-scaled.jpg','IMG-20240821-WA0007-scaled.jpg','IMG-20240821-WA0006-scaled.jpg','IMG-20240821-WA0005-scaled.jpg','IMG-20240821-WA0003-scaled.jpg','IMG-20161130-WA0008.jpg','IMG_20170408_162512-scaled.jpg','IMG_20170407_161044-1-scaled.jpg','IMG_20161125_092340-scaled.jpg','IMG_20161102_143354-scaled.jpg','IMG_20161102_101709-scaled.jpg','IMG_20160409_182725-1-scaled.jpg','IMG_20160223_110315-1-scaled.jpg','IMG_20151008_115729-1-scaled.jpg','IMG_20150916_124005-1-scaled.jpg','IMG_20150507_201107-1-scaled.jpg','IMG_20140829_184641-1-scaled.jpg','IMG_20160409_182725-scaled.jpg','IMG_20160304_094334-scaled.jpg','IMG_20160223_110315-scaled.jpg','IMG_20151008_115729-scaled.jpg','IMG_0167-scaled.jpg','IMG_0090-scaled.jpg','IMG_0089-scaled.jpg','IMG_0009-scaled.jpg','Gear-case-scaled.jpg','Frame-weldment-scaled.jpg','Die-plate-3-scaled.jpg','Airturn-bars.jpg','96-inch-Recoiler-Mandrel-Wedges-scaled.jpg'];
gallery.forEach((f, i) => (list[`g${String(i + 1).padStart(2, '0')}`] = G.replace('Copy-of-', '') + 'Copy-of-' + f));
const g2 = ['2025/06/image6.jpg','2025/06/image11.png','2025/06/image15.jpg','2025/06/image17.jpg','2025/07/Copy-of-casting-008-Photoroom-1.png','2025/07/Aluminum-Adaptors-001.png','2025/07/Aluminum-Adaptor-002.png','2025/07/4934.png','2025/07/2076.png','2025/07/2073.png','2025/07/Aluminum-Adaptors-003.png','2025/07/Casting.png','2025/07/2078.png'];
g2.forEach((p, i) => (list[`g${String(gallery.length + i + 1).padStart(2, '0')}`] = p));

fs.mkdirSync('raw-images', { recursive: true });
fs.mkdirSync('public/img', { recursive: true });
const manifest = {};
let fail = [];
async function one([key, p]) {
  const raw = path.join('raw-images', key + path.extname(p));
  try {
    if (!fs.existsSync(raw)) {
      const r = await fetch(B + p);
      if (!r.ok) throw new Error(r.status);
      fs.writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
    }
    const img = sharp(raw, { failOn: 'none' }).rotate();
    const meta = await img.metadata();
    const w = meta.width, h = meta.height;
    const hasAlpha = meta.hasAlpha;
    await sharp(raw, { failOn: 'none' }).rotate().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 84, alphaQuality: 90 }).toFile(`public/img/${key}.webp`);
    await sharp(raw, { failOn: 'none' }).rotate().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`public/img/${key}-sm.webp`);
    const o = meta.orientation && meta.orientation >= 5;
    manifest[key] = { w: o ? h : w, h: o ? w : h, alpha: !!hasAlpha };
  } catch (e) { fail.push(key + ' ' + e.message); }
}
const entries = Object.entries(list);
for (let i = 0; i < entries.length; i += 6) await Promise.all(entries.slice(i, i + 6).map(one));
fs.writeFileSync('src/site/images.json', JSON.stringify(manifest, null, 1));
console.log('ok', Object.keys(manifest).length, 'failed', fail);
