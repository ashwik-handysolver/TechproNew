// Clean product shots: crop the real hero photos to the machine on its original white backdrop (no cut-out halo).
import sharp from 'sharp';
for (const k of ['hero1', 'hero2', 'hero3']) {
  const flat = await sharp(`raw-images/${k}.png`).flatten({ background: '#ffffff' }).toBuffer();
  const { data, info } = await sharp(flat).raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * C; if (Math.min(data[i], data[i + 1], data[i + 2]) < 238) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1, side = Math.round(Math.max(bw, bh * 4 / 3) * 1.22), sh = Math.round(side * 3 / 4);
  const cx = Math.round((x0 + x1) / 2), cy = Math.round((y0 + y1) / 2);
  const left = Math.max(0, Math.min(W - 1, cx - Math.round(side / 2))), top = Math.max(0, Math.min(H - 1, cy - Math.round(sh / 2)));
  const w = Math.min(side, W - left), h = Math.min(sh, H - top);
  const out = sharp(flat).extract({ left, top, width: w, height: h });
  await out.clone().resize({ width: 1400, withoutEnlargement: false, kernel: 'lanczos3' }).webp({ quality: 90 }).toFile(`public/img/${k}.webp`);
  await out.clone().resize({ width: 720 }).webp({ quality: 82 }).toFile(`public/img/${k}-sm.webp`);
  console.log(k, bw, bh, '->', w, h);
}
