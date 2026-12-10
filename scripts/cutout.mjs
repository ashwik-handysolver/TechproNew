// Removes the solid white backdrop from the hero machine PNGs (closed-silhouette flood fill so white highlights inside the machine are kept).
import sharp from 'sharp';
for (const k of ['hero1', 'hero2', 'hero3']) {
  const { data, info } = await sharp(`raw-images/${k}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  // 1. mask of "not white" pixels, dilated so the silhouette is a closed barrier
  const non = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i++) non[i] = Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) < 244 ? 255 : 0;
  const barrier = await sharp(non, { raw: { width: W, height: H, channels: 1 } }).blur(5).threshold(8).toColourspace('b-w').raw().toBuffer();
  // 2. flood from the border across everything that is not barrier
  const bg = new Uint8Array(W * H); const stack = [];
  const push = (x, y) => { const i = y * W + x; if (!bg[i] && !barrier[i]) { bg[i] = 1; stack.push(i); } };
  for (let x = 0; x < W; x++) { push(x, 0); push(x, H - 1); }
  for (let y = 0; y < H; y++) { push(0, y); push(W - 1, y); }
  while (stack.length) { const i = stack.pop(); const x = i % W, y = (i / W) | 0; if (x > 0) push(x - 1, y); if (x < W - 1) push(x + 1, y); if (y > 0) push(x, y - 1); if (y < H - 1) push(x, y + 1); }
  const solid = Buffer.alloc(W * H); for (let i = 0; i < W * H; i++) solid[i] = bg[i] ? 0 : 255;
  // 3. shave the dilation halo, then soften the edge
  const alpha = await sharp(solid, { raw: { width: W, height: H, channels: 1 } }).blur(7).threshold(252).blur(1.1).toColourspace('b-w').raw().toBuffer();
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = alpha[y * W + x]; data[(y * W + x) * 4 + 3] = a; if (a > 12) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  const pad = 24; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W - 1, x1 + pad); y1 = Math.min(H - 1, y1 + pad);
  const out = sharp(data, { raw: { width: W, height: H, channels: 4 } }).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 });
  await out.clone().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 95 }).toFile(`public/img/${k}.webp`);
  await out.clone().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/img/${k}-sm.webp`);
  console.log(k, x1 - x0, y1 - y0);
}
