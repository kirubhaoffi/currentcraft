// Extracts the Currentcraft logo from the supplied advertisement (_src/ad.jpeg)
// and writes transparent PNG variants into public/images.
import sharp from 'sharp';
const SRC = '_src/ad.jpeg';
const BOX = { left: 6, top: 6, width: 860, height: 312 };
const SCALE = 2;

const { data, info } = await sharp(SRC).extract(BOX)
  .resize({ width: BOX.width * SCALE, kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const mn = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) mn[i] = Math.min(data[i*4], data[i*4+1], data[i*4+2]);

// 1. ink = not near-white. Label connected components.
const THR = 200;
const label = new Int32Array(W * H).fill(-1);
const comps = [];
const stack = [];
for (let s = 0; s < W * H; s++) {
  if (mn[s] >= THR || label[s] !== -1) continue;
  const id = comps.length; let area = 0, border = false;
  label[s] = id; stack.push(s);
  while (stack.length) {
    const p = stack.pop(); area++;
    const x = p % W, y = (p / W) | 0;
    if (x === 0 || y === 0 || x === W-1 || y === H-1) border = true;
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) {
      const nx = x+dx, ny = y+dy;
      if (nx<0||ny<0||nx>=W||ny>=H) continue;
      const q = ny*W+nx;
      if (mn[q] < THR && label[q] === -1) { label[q] = id; stack.push(q); }
    }
  }
  comps.push({ area, border });
}
const keep = comps.map(c => !c.border && c.area > 12);
console.log('components', comps.length, 'kept', keep.filter(Boolean).length);
let mask = new Uint8Array(W * H);
for (let i = 0; i < W*H; i++) if (label[i] >= 0 && keep[label[i]]) mask[i] = 1;

// 2. dilate mask a few px so anti-aliased edges survive
function dilate(m, r) {
  const out = new Uint8Array(m.length);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!m[y*W+x]) continue;
    for (let dy=-r; dy<=r; dy++) for (let dx=-r; dx<=r; dx++) {
      const nx=x+dx, ny=y+dy; if (nx>=0&&ny>=0&&nx<W&&ny<H) out[ny*W+nx]=1;
    }
  }
  return out;
}
const dil = dilate(mask, 3);

async function write(out, white) {
  const px = Buffer.from(data);
  for (let i = 0; i < W*H; i++) {
    let a = dil[i] ? Math.max(0, Math.min(1, (238 - mn[i]) / 80)) : 0;
    if (white && a > 0) {
      const r = px[i*4], b = px[i*4+2];
      if (b > r + 6 && mn[i] < 170) { px[i*4]=255; px[i*4+1]=255; px[i*4+2]=255; }
    }
    px[i*4+3] = Math.round(a * 255);
  }
  return sharp(px, { raw: { width: W, height: H, channels: 4 } }).trim().resize({ width: 900 }).webp({ quality: 88, alphaQuality: 95, effort: 6 });
}
await (await write('', false)).toFile('public/images/logo.webp');
await (await write('', true)).toFile('public/images/logo-white.webp');
