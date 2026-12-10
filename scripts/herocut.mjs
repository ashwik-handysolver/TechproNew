// Transparent hero machines: flood-fill the white backdrop from the border, erode the fringe, un-premultiply edge colour (no white halo).
import sharp from 'sharp';
for (const k of ['hero1', 'hero2', 'hero3']) {
  const { data, info } = await sharp(`raw-images/${k}.png`).flatten({ background: '#fff' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const white = (i) => Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) >= 236;
  const bg = new Uint8Array(W * H), st = [];
  const push = (x, y) => { const i = y * W + x; if (!bg[i] && white(i)) { bg[i] = 1; st.push(i); } };
  for (let x = 0; x < W; x++) { push(x, 0); push(x, H - 1); } for (let y = 0; y < H; y++) { push(0, y); push(W - 1, y); }
  while (st.length) { const i = st.pop(), x = i % W, y = (i / W) | 0; if (x > 0) push(x - 1, y); if (x < W - 1) push(x + 1, y); if (y > 0) push(x, y - 1); if (y < H - 1) push(x, y + 1); }
  // enclosed white "windows" (backdrop seen through the machine): larger white components also become transparent
  const seen = new Uint8Array(W * H);
  for (let s0 = 0; s0 < W * H; s0++) {
    if (bg[s0] || seen[s0] || !white(s0)) continue;
    const comp = [s0]; seen[s0] = 1;
    for (let q = 0; q < comp.length; q++) { const i = comp[q], x = i % W, y = (i / W) | 0; for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) { if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const j = ny * W + nx; if (!seen[j] && !bg[j] && white(j)) { seen[j] = 1; comp.push(j); } } }
    if (comp.length > 1500) for (const i of comp) bg[i] = 1;
  }
  const solid = Buffer.alloc(W * H); for (let i = 0; i < W * H; i++) solid[i] = bg[i] ? 0 : 255;
  // erode ~2px (kills light fringe), then feather
  const alpha = await sharp(solid, { raw: { width: W, height: H, channels: 1 } }).blur(3.6).threshold(253).blur(1.1).toColourspace('b-w').raw().toBuffer();
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = alpha[y * W + x]; data[(y * W + x) * 4 + 3] = a; if (a > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  const pad = 6; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W - 1, x1 + pad); y1 = Math.min(H - 1, y1 + pad);
  const out = sharp(data, { raw: { width: W, height: H, channels: 4 } }).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 });
  await out.clone().resize({ width: 1100, kernel: 'lanczos3' }).webp({ quality: 90, alphaQuality: 100 }).toFile(`public/img/${k}.webp`);
  await out.clone().resize({ width: 640 }).webp({ quality: 82, alphaQuality: 95 }).toFile(`public/img/${k}-sm.webp`);
  // preview on dark navy
  await out.clone().resize({ width: 640 }).flatten({ background: '#0a1226' }).jpeg({ quality: 85 }).toFile(`${process.env.TEMP}/prev_${k}.jpg`);
  console.log(k, x1 - x0, y1 - y0);
}
