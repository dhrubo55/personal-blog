// usage: node cook/harness/color_check.mjs reference.png render.png
// Mean HSV saturation and brightness on a 4x4 grid, render minus reference. Decodes with ffmpeg.
import { execFileSync } from 'node:child_process';
const W = 256, H = 160, G = 4;
function cells(path) {
  const buf = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', path, '-vf', `scale=${W}:${H}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1 << 24 });
  const out = [];
  for (let gy = 0; gy < G; gy++) for (let gx = 0; gx < G; gx++) {
    let s = 0, v = 0, n = 0;
    for (let y = gy * H / G; y < (gy + 1) * H / G; y++) for (let x = gx * W / G; x < (gx + 1) * W / G; x++) {
      const i = (y * W + x) * 3; const r = buf[i] / 255, g = buf[i + 1] / 255, b = buf[i + 2] / 255;
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      s += mx === 0 ? 0 : (mx - mn) / mx; v += mx; n++;
    }
    out.push([s / n, v / n]);
  }
  return out;
}
const a = cells(process.argv[2]), b = cells(process.argv[3]);
const fmt = (x) => (x >= 0 ? '+' : '') + x.toFixed(3);
const parts = ['sat', 'bri'].map((name, k) => {
  const d = b.map((c, i) => c[k] - a[i][k]);
  const mean = d.reduce((p, c) => p + c, 0) / d.length;
  const worst = d.reduce((p, c) => (Math.abs(c) > Math.abs(p) ? c : p), 0);
  return `${name} mean ${fmt(mean)} worst ${fmt(worst)}`;
});
console.log(parts.join(' | '));
