// Genereert PNG-app-iconen zonder externe dependencies (alleen node:zlib).
// Salie vlak met crème stippen die een stijgend pad vormen; laatste stip terracotta.
import zlib from 'node:zlib';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, '..', 'public', 'icons');

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}
function encodePng(size, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0; // filter: none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

function stamp(buf, size, cx, cy, r, [cr, cg, cb], maxA) {
  const x0 = Math.max(0, Math.floor(cx - r - 1));
  const x1 = Math.min(size - 1, Math.ceil(cx + r + 1));
  const y0 = Math.max(0, Math.floor(cy - r - 1));
  const y1 = Math.min(size - 1, Math.ceil(cy + r + 1));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
      const a = Math.max(0, Math.min(1, r + 0.5 - d)) * maxA;
      if (a <= 0) continue;
      const i = (y * size + x) * 4;
      buf[i] = Math.round(buf[i] * (1 - a) + cr * a);
      buf[i + 1] = Math.round(buf[i + 1] * (1 - a) + cg * a);
      buf[i + 2] = Math.round(buf[i + 2] * (1 - a) + cb * a);
      buf[i + 3] = 255;
    }
  }
}

function render(size) {
  const buf = Buffer.alloc(size * size * 4);
  const salie = [0x8b, 0xa8, 0x88];
  const cream = [0xfa, 0xf6, 0xf0];
  const terra = [0xd9, 0x8e, 0x73];
  for (let i = 0; i < size * size; i++) {
    buf[i * 4] = salie[0];
    buf[i * 4 + 1] = salie[1];
    buf[i * 4 + 2] = salie[2];
    buf[i * 4 + 3] = 255;
  }
  const pts = [[0.2, 0.76], [0.34, 0.66], [0.48, 0.56], [0.62, 0.46], [0.78, 0.34]];
  for (let s = 0; s < pts.length - 1; s++) {
    const [x0, y0] = pts[s];
    const [x1, y1] = pts[s + 1];
    for (let k = 0; k <= 48; k++) {
      const t = k / 48;
      stamp(buf, size, (x0 + (x1 - x0) * t) * size, (y0 + (y1 - y0) * t) * size, size * 0.016, cream, 0.45);
    }
  }
  pts.forEach((p, i) => {
    const last = i === pts.length - 1;
    stamp(buf, size, p[0] * size, p[1] * size, size * (last ? 0.085 : 0.062), last ? terra : cream, 1);
  });
  return buf;
}

fs.mkdirSync(OUT, { recursive: true });
for (const size of [192, 512]) {
  fs.writeFileSync(path.join(OUT, `icon-${size}.png`), encodePng(size, render(size)));
}
// apple-touch-icon (iOS rondt zelf de hoeken af)
fs.writeFileSync(path.join(here, '..', 'public', 'apple-touch-icon.png'), encodePng(180, render(180)));
console.log('Iconen gegenereerd in public/icons/ en public/apple-touch-icon.png');
