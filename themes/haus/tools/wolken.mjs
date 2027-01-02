// Rechnet die Wolken des Himmels aus Rauschen, ohne Vorlage und ohne KI.
// Aufruf im Projektordner: node themes/haus/tools/wolken.mjs   Braucht nur Node und ImageMagick.
// Ergebnis in assets/house/: wolke-1.webp bis wolke-8.webp (Haufenwolken) und wolkendecke.webp (läuft waagerecht nahtlos weiter).
import { Worker, isMainThread, workerData } from 'node:worker_threads';
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';

const OUT = process.cwd() + '/themes/haus/assets/house/', N = 96;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const step = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const random = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Zellrauschen in einem Würfel, der sich in alle Richtungen nahtlos wiederholt: runde Ballen statt Schlieren
function billows(cells, seed) {
  const rnd = random(seed), p = Array.from({ length: cells ** 3 * 3 }, rnd), v = new Float32Array(N ** 3), m = a => (a + cells) % cells;
  for (let z = 0, i = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
    const X = x / N * cells, Y = y / N * cells, Z = z / N * cells, a = X | 0, b = Y | 0, c = Z | 0; let best = 9;
    for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let h = -1; h < 2; h++) {
      const q = 3 * (m(a + h) + cells * (m(b + j) + cells * m(c + k))), dx = a + h + p[q] - X, dy = b + j + p[q + 1] - Y, dz = c + k + p[q + 2] - Z, d = dx * dx + dy * dy + dz * dz;
      if (d < best) best = d;
    }
    v[i] = 1 - Math.min(1, Math.sqrt(best));
  }
  return v;
}
// Weich zwischen den Gitterpunkten lesen, Koordinaten in Würfellängen
function at(v, x, y, z) {
  x = (x - Math.floor(x)) * N; y = (y - Math.floor(y)) * N; z = (z - Math.floor(z)) * N;
  const a = x | 0, b = y | 0, c = z | 0, u = x - a, w = y - b, t = z - c, A = (a + 1) % N, B = (b + 1) % N * N, C = (c + 1) % N * N * N, b0 = b * N, c0 = c * N * N;
  return mix(mix(mix(v[a + b0 + c0], v[A + b0 + c0], u), mix(v[a + B + c0], v[A + B + c0], u), w), mix(mix(v[a + b0 + C], v[A + b0 + C], u), mix(v[a + B + C], v[A + B + C], u), w), t);
}
function save(name, w, h, px, ...args) {
  const dir = mkdtempSync(tmpdir() + '/wolken-'); writeFileSync(dir + '/w.rgba', px);
  execFileSync('magick', ['-size', `${w}x${h}`, '-depth', '8', 'rgba:' + dir + '/w.rgba', ...args, '-define', 'webp:alpha-quality=80', '-quality', '72', OUT + name]);
}

// Eine Haufenwolke: Ballen auf gemeinsamer flacher Basis, vom Rauschen angefressen. Jeder Sehstrahl sammelt Dichte und prüft, wie viel Sonne ankommt.
function cumulus(n) {
  const rnd = random(n * 7919), W = 880, H = 440, big = billows(5, n + 11), mid = billows(11, n + 31), fine = billows(23, n + 51), px = Buffer.alloc(W * H * 4);
  // Breite, Höhe und Zerrissenheit je Wolke: von der stattlichen Haufenwolke bis zum Fetzen
  const [wide, high, torn] = [[.66, .8, .55], [.74, .5, .8], [.6, .72, .5], [.78, .34, 1.05], [.55, .5, .95], [.72, .7, .65], [.66, .38, 1.15], [.58, .46, .9]][n - 1], balls = [], off = rnd(), lean = (rnd() - .5) * .7;
  for (let i = 0; i < 40; i++) {
    const u = rnd() * 2 - 1, x = u * Math.abs(u) ** .2, tall = Math.exp(-((x - lean) ** 2) * 2.6), r = (.035 + .105 * rnd() ** 1.3) * (.42 + .95 * tall);
    balls.push([x * wide, .2 + (r * .5 + rnd() * .42 * tall) * high, (rnd() - .5) * .4, r * 1.45, r * 1.05 * (.6 + .4 * high)]);
  }
  const density = (x, y, z, full) => {
    if (y < .06 || y > .97) return 0;
    // Der Wind verzieht die Ränder, sonst sähe man die Ballen
    const pull = at(mid, x * .3, y * .3, z * .3 + off) - .5; const curl = at(fine, x * .4, y * .4 + off, z * .4) - .5; x += pull * .2 + curl * .05; y += (at(big, x * .5 + .5, y * .5, z * .5) - .5) * .12 + curl * .07;
    let e = 0; for (const b of balls) { const dx = (x - b[0]) / b[3], dy = (y - b[1]) / b[4], dz = (z - b[2]) / b[3], d = dx * dx + dy * dy + dz * dz; if (d < 2.6) e += (1 - d / 2.6) ** 2; }
    if (e <= 0) return 0;
    e = 1 - Math.exp(-e * 1.15);
    const shape = at(big, x * .42 + off, y * .42, z * .42 + off) * .46 + at(mid, x * .5, y * .5 + off, z * .5) * .34 + at(fine, x * .55 + off, y * .55, z * .55) * .2;
    let d = e * 1.12 - (1 - shape) * (1.02 + .22 * torn); if (d <= 0) return 0;
    // Feines Rauschen frisst vor allem dünne Stellen an und franst sie aus
    if (full) { const f = at(fine, x * .62 + pull, y * .62, z * .62 + off) * .5 + at(fine, x * 1.37, y * 1.37 + off, z * 1.37) * .32 + at(fine, x * 2.9 + off, y * 2.9, z * 2.9) * .18; d -= (1 - f) * (.4 + .24 * torn) * Math.exp(-d * 2.2); }
    return clamp(d * 1.7) * step(.1, .27, y + (shape - .5) * .22);
  };
  const sun = [-.42, .8, .43], S = 84, depth = 1.5, ds = depth / S;
  for (let j = 0, o = 0; j < H; j++) for (let i = 0; i < W; i++, o += 4) {
    const x = i / W * 2 - 1, y = 1 - j / H; let through = 1, light = 0, sum = 0, z = .75 - rnd() * ds;
    for (let s = 0; s < S && through > .015; s++, z -= ds) {
      const d = density(x, y, z, true); if (d <= 0) continue;
      let shade = 0; for (let k = 1; k < 7; k++) { const l = .022 * k * k * .62 + .012; shade += density(x + sun[0] * l, y + sun[1] * l, z + sun[2] * l, k < 3) * .03 * k; }
      const gone = 1 - Math.exp(-d * ds * 24), direct = Math.exp(-shade * 7.5) * .72 + Math.exp(-shade * 1.7) * .28, sky = .45 + .55 * step(.12, .8, y);
      light += through * gone * (direct * .78 + sky * .3); sum += through * gone; through *= 1 - gone;
    }
    const a = 1 - through, l = sum > 0 ? clamp(light / sum) : 0, edge = step(0, .05, i / W) * step(1, .95, i / W);
    px[o] = mix(122, 255, l ** .8); px[o + 1] = mix(135, 255, l ** .8); px[o + 2] = mix(152, 255, l ** .8); px[o + 3] = 255 * a * edge;
  }
  save(`wolke-${n}.webp`, W, H, px, '-channel', 'RGBA', '-blur', '0x0.5');
}

// Geschlossene Wolkendecke: helle Kuppen und dunkle Unterseiten, zum Horizont hin flacher. Dunkles und Helles liegen halb durchsichtig über dem Grau der Seite.
function cover() {
  const W = 1800, H = 600, px = Buffer.alloc(W * H * 4), a = billows(5, 5), b = billows(11, 6), c = billows(23, 7);
  // Ganze Vielfache der Würfellänge in der Breite schließen die Naht links und rechts
  const field = (i, j) => {
    const x = i / W, y = j / H * (.75 + .55 * j / H), warp = (at(a, x, y * .5, .3) - .5) * .3, lift = (at(b, x, y, .7) - .5) * .12;
    return (at(a, x + warp, y * .44 + lift, .1) + at(a, x + .37 + lift, y * .4 + warp, .6)) * .3 + (at(b, x + warp, y * .5 + lift, .5) + at(b, x + .21, y * .46 + warp, .9)) * .14 + (at(c, x + lift, y * .5, .8) + at(c, x + warp, y * .5 + .3, .3)) * .06;
  };
  for (let j = 0, o = 0; j < H; j++) for (let i = 0; i < W; i++, o += 4) {
    const f = field(i, j), lit = f - field((i + W - 9) % W, j - 14), v = clamp((f - .47) * 4.2 + lit * 1.5, -1, 1), rim = step(0, .16, j / H) * step(1, .5, j / H);
    const up = v > 0; px[o] = up ? 255 : 110; px[o + 1] = up ? 255 : 121; px[o + 2] = up ? 255 : 135; px[o + 3] = 255 * Math.abs(v) ** 1.1 * (up ? .8 : .62) * rim;
  }
  save('wolkendecke.webp', W, H, px, '-channel', 'RGBA', '-blur', '0x3');
}

if (isMainThread) { const only = process.argv[2]; for (let n = 0; n < 9; n++) if (!only || only.split(',').includes(String(n))) new Worker(new URL(import.meta.url), { workerData: n }); }
else workerData ? cumulus(workerData) : cover();
