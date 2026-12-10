// Builds the 1200x630 social share image (WhatsApp / LinkedIn / Facebook previews).
import sharp from 'sharp';
const bg = await sharp('public/img/shop2.webp').resize(1200, 630, { fit: 'cover' }).modulate({ brightness: 0.55 }).toBuffer();
const logo = await sharp('public/icons/icon-512.png').resize(150, 150).toBuffer();
const svg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0a1226" stop-opacity=".92"/><stop offset="1" stop-color="#0a1226" stop-opacity=".25"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/><rect x="70" y="440" width="90" height="6" fill="#ee2b36"/>
<text x="70" y="400" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="72" fill="#fff">Precision. Partnership.</text>
<text x="70" y="480" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="72" fill="#fff">Performance.</text>
<text x="70" y="560" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#ffffffcc">TechPro Industries Inc. · Machining &amp; Fabrication · Mississauga, ON</text></svg>`);
await sharp(bg).composite([{ input: svg }, { input: logo, left: 70, top: 70 }]).jpeg({ quality: 82, mozjpeg: true }).toFile('public/og-image.jpg');
console.log('og-image.jpg done');
