// Weather in Bad Münstereifel for the home page, the blog street and the store under /links/.
// Our own server fetches it, see deploy/wetter.py. Without fresh values the weather is neutral: dry, calm, no snow, the plain picture of the season.
// `?wetter=regen` shows any other weather, `?szene=` without it the neutral one.
(() => {
const root = document.documentElement, query = new URLSearchParams(location.search), chance = Math.random;
const samples = {
  sonne: { temp: 24, code: 0, snow: 0, wind: 7 }, heiter: { temp: 21, code: 1, snow: 0, wind: 9 }, wolkig: { temp: 19, code: 2, snow: 0, wind: 12 }, wolken: { temp: 11, code: 3, snow: 0, wind: 14 }, sturm: { temp: 9, code: 3, snow: 0, wind: 62 },
  nebel: { temp: 4, code: 45, snow: 0, wind: 3 }, niesel: { temp: 8, code: 51, snow: 0, wind: 14 }, regen: { temp: 10, code: 65, snow: 0, wind: 22 }, gewitter: { temp: 18, code: 95, snow: 0, wind: 34 }, hagel: { temp: 14, code: 96, snow: 0, wind: 30 },
  schneeregen: { temp: 1, code: 73, snow: 0, wind: 14 }, flocken: { temp: -1, code: 71, snow: 1, wind: 6 }, schnee: { temp: -2, code: 73, snow: 6, wind: 10 }, schneesturm: { temp: -4, code: 75, snow: 14, wind: 62 },
  schneesonne: { temp: -3, code: 0, snow: 8, wind: 5 }, grau: { temp: 3, code: 2, clouds: 82, snow: 3, wind: 13 }, nass: { temp: 9, code: 2, snow: 0, wind: 9, wet: 1 }, tauwetter: { temp: 4, code: 61, snow: 2, wind: 12 }
};
// WMO weather codes up to: rain, snow. Open-Meteo has no code for sleet, there the temperature decides.
const codes = [[48], [51, .22], [57, .35], [61, .45], [63, .7], [65, 1], [67, .5], [71, 0, .45], [73, 0, .75], [77, 0, 1], [80, .55], [82, .9], [85, 0, .6], [86, 0, 1], [99, .85]];
const shades = ['clear', 'fair', 'partly', 'dull'];
// A failed request changes nothing, the last values stay good for three hours
let kept = null;
async function read() {
  const wish = samples[query.get('wetter')]; if (wish || query.has('szene')) return wish || null;
  try { kept = await (await fetch('/wetter.json', { cache: 'no-cache', signal: AbortSignal.timeout(4000) })).json(); } catch {}
  return kept && Date.now() / 1000 - kept.time < 10800 ? kept : null;
}
// Everything the pictures need to know. `sky` ends up as data-sky, see main.css, and is empty for the plain picture.
function sky(live) {
  const season = root.dataset.season, bare = season === 'winter' ? 'kahl' : season;
  if (!live) return { ground: bare, sky: '', clear: 0, veil: 0, rain: 0, snow: 0, hail: 0, wet: 0, fog: 0, storm: false, wind: .8, heat: { winter: 8, herbst: 4 }[season] || 0 };
  let [, rain = 0, snow = 0] = codes.find(c => live.code <= c[0]) || codes[0];
  const { code, temp, wind } = live, storm = code >= 95, heavy = rain >= .7, gale = Math.max(wind, live.gust || 0) >= 60;
  // Lying snow decides about the winter picture, whatever the calendar says
  const ground = live.snow >= 3 ? 'winter' : live.snow >= 1 ? 'reste' : bare;
  // Code 2 reaches up to 90 % cloud. From 75 % on a grey veil grows over the blue, quickly but without a step.
  const t = Math.min(1, Math.max(0, (live.clouds || 0) - 75) / 10), veil = code < 3 ? .9 * (1 - (1 - t) ** 2) : 0;
  const shade = heavy ? 'grim' : snow ? 'snow' : rain ? 'dull' : veil ? 'partly' : shades[code] || '';
  if (snow && temp >= 1) { rain = snow * .5; snow *= .6; }
  return { ground, sky: shade, clear: shade === 'partly' ? .8 + .2 * veil : +!!shade, veil, rain, snow, hail: +(code === 96 || code === 99), wet: +((rain > 0 || live.wet > 0) && ground !== 'winter'), fog: +(code === 45 || code === 48), storm, wind: gale ? 3 : Math.min(2.5, .35 + wind / 20), heat: temp <= 6 ? 8 : temp <= 13 ? 4 : 0 };
}
// Puts the sky on the page. Clouds hurry in a storm, their pace changes only there, otherwise they would jump with every new wind.
// Another kind of sky fades out and in again, so no cloud jumps either.
let next = null, turn = 0;
function hang(el, now) {
  next = now; root.toggleAttribute('data-wet', !!now.wet);
  const put = () => {
    turn = 0; el.classList.remove('turning'); if (next.sky) el.dataset.sky = next.sky; else delete el.dataset.sky; el.toggleAttribute('data-veil', next.veil > 0);
    root.style.setProperty('--clear', next.clear); root.style.setProperty('--veil', next.veil); root.style.setProperty('--pace', next.wind === 3 ? 4 : 1);
  };
  if (!el.dataset.sky || el.dataset.sky === now.sky) { clearTimeout(turn); put(); } else if (!turn) { el.classList.add('turning'); turn = setTimeout(put, 1500); }
}
const dark = () => root.dataset.theme === 'dark';

// Blue sky or stars. The layer only tints a plain sky, its place and its mask come from main.css.
// Its clouds drift: single ones (i) in a broken sky, two closed layers (b) at different speeds in a grey one. Its stars are drawn once, and the moon shows its real phase. Left of `calm` stands text, there the stars are faint.
function heaven(w, h, moonX, moonY, calm) {
  const c = document.createElement('div'); c.className = 'heaven';
  c.innerHTML = '<b></b><b></b>' + '<i></i>'.repeat(6);
  // Every cloud gets a new shape, size and height whenever it is out of sight, so the sky never repeats
  const shapes = Array.from({ length: 8 }, (_, n) => n + 1).sort(() => chance() - .5), set = (el, name, value) => el.style.setProperty('--' + name, value);
  const form = (el, n) => { shapes.push(n); set(el, 'shape', `var(--w${n})`); set(el, 'size', .62 + chance() * .6); set(el, 'y', chance()); };
  c.querySelectorAll('i').forEach((el, i) => { form(el, shapes.shift()); set(el, 'at', ((i * .382 + .5 + chance() * .2) % 1).toFixed(3)); set(el, 'slow', .8 + chance() * .6); el.onanimationiteration = () => form(el, shapes.shift()); });
  c.querySelectorAll('b').forEach(el => set(el, 'at', chance().toFixed(3)));
  if (!dark()) return c;
  const p = document.createElement('canvas'), g = p.getContext('2d'); p.width = w; p.height = h;
  for (let i = 0; i < 260; i++) { const r = .8 + chance() ** 4 * 2.4, x = chance() * w; g.globalAlpha = (.25 + chance() * .6) * (x < calm ? .2 : 1); g.fillStyle = i % 5 ? '#fff' : '#ffe9c4'; g.beginPath(); g.arc(x, chance() ** 1.3 * h * .875, r, 0, 7); g.fill(); }
  const age = (Date.now() / 864e5 - 10962.76) / 29.530589 % 1, R = 34, lit = Math.cos(2 * Math.PI * age), side = age < .5 ? 1 : -1;
  // The lit half is a half circle, the edge between light and shadow half an ellipse
  g.globalAlpha = .95; g.fillStyle = '#f3ead2'; g.shadowColor = '#f3ead2'; g.shadowBlur = 26; g.translate(moonX, moonY); g.rotate(.35 * side); g.scale(side, 1);
  if (Math.abs(age - .5) < .47) { g.beginPath(); g.arc(0, 0, R, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, Math.abs(lit) * R, R, 0, Math.PI / 2, -Math.PI / 2, lit > 0); g.fill(); }
  c.prepend(p); return c;
}

const blob = (size, tall, draw) => { const c = document.createElement('canvas'); c.width = size; c.height = tall; draw(c.getContext('2d')); return c; };
const soft = blob(64, 64, g => { const f = g.createRadialGradient(32, 32, 0, 32, 32, 32); f.addColorStop(0, 'rgba(255,255,255,1)'); f.addColorStop(.45, 'rgba(255,255,255,.45)'); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.fillRect(0, 0, 64, 64); });
const grey = blob(64, 64, g => { g.drawImage(soft, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#8b9196'; g.fillRect(0, 0, 64, 64); });
// By day a flake needs a grey rim, white on a pale sky would vanish
const flake = ['#5d6b7a', '#eef3f8'].map((rim, n) => blob(32, 32, g => { g.fillStyle = n ? rim : '#fff'; g.shadowColor = rim; g.shadowBlur = n ? 9 : 6; g.beginPath(); g.ellipse(16, 16, 7, 6, .6, 0, 7); g.fill(); g.shadowBlur = 0; g.drawImage(soft, 4, 4, 24, 24); }));
const sheet = blob(1, 64, g => { const f = g.createLinearGradient(0, 0, 0, 64); f.addColorStop(0, '#f4f7ff'); f.addColorStop(1, 'rgba(244,247,255,0)'); g.fillStyle = f; g.fillRect(0, 0, 1, 64); });

// Chimneys (x, y, size) only smoke while people heat. Every puff gets new values, so nothing repeats.
// X and Y turn picture into screen coordinates, u is the scale.
const chimneys = (list, heat) => list.slice(0, heat).flatMap(c => Array.from({ length: 28 }, (_, i) => ({ c, i })));
const puff = (p, born) => Object.assign(p, { born, life: 8.2 + chance() * .6, w: chance() * 6.28, dir: .7 + chance() * .6, r: .8 + chance() * .5 });
function smoke(ctx, puffs, s, X, Y, u, show, wind) {
  const night = dark();
  for (const p of puffs) {
    let age = s - p.born;
    if (!(age < p.life + 1)) { puff(p, 0); age = (p.i + chance() * .6) / 28 * p.life; p.born = s - age; } // first time or after a break: already in full swing
    else if (age > p.life) { puff(p, s); age = 0; }
    const a = age / p.life, k = p.c[2], r = (3.2 + 21 * a ** .8) * p.r * k * u, rise = 92 * k * (1 - (1 - a) ** 1.5), blow = 62 * k * a ** 1.6 * p.dir * Math.min(1.9, wind) + Math.sin(s * .8 + p.w) * 3.5 * a;
    ctx.globalAlpha = show * Math.min(1, a * 9) * (1 - a) ** 1.4 * (night ? .17 : .3);
    ctx.drawImage(night ? soft : grey, X(p.c[0] + blow) - r, Y(p.c[1] - rise) - r, 2 * r, 2 * r);
  }
}
function fog(ctx, s, X, Y, u, show) {
  for (let i = 0; i < 16; i++) {
    const r = (150 + i * 37 % 110) * u, x = ((i * .618 + s * .0045 * (1 + i % 3 * .4)) % 1) * 1700 - 180, y = 250 + i * 71 % 260;
    ctx.globalAlpha = show * (dark() ? .13 : .42) * (.8 + .2 * Math.sin(s * .2 + i)); ctx.drawImage(soft, X(x) - r * 1.6, Y(y) - r * .6, r * 3.2, r * 1.2);
  }
}
// Rain, snowflakes and sheet lightning. The drift follows the steady wind: a gust must not make everything jump, the way is time multiplied by speed.
function fall(sky, few) {
  const many = n => Array.from({ length: Math.round(n * few) }, () => ({ x: chance(), y: chance(), s: .6 + chance() * .8, w: chance() * 6.28 }));
  const drops = many(560 * sky.rain), flakes = many(430 * sky.snow), stones = many(120 * sky.hail); let strike = 0;
  return (ctx, W, H, s, show) => {
    const night = dark(), gust = Math.min(2.2, sky.wind);
    for (const f of flakes) {
      // Near flakes are bigger, faster and fewer
      const near = (f.s - .6) / .8, r = 1.1 + near ** 2 * 2.3, x = (((f.x + Math.sin(s * .5 + f.w) * .012 + s * (.004 + near * .004) * gust ** 2) % 1) + 1) % 1 * (W + 20) - 10, y = (f.y + s * (.035 + near * .045)) % 1 * (H + 20) - 10;
      ctx.globalAlpha = show * (night ? .5 + near * .3 : .7 + near * .3); ctx.drawImage(flake[+night], x - r * 2, y - r * 2, r * 4, r * 4);
    }
    if (stones.length) {
      ctx.strokeStyle = night ? '#e6edf3' : '#f8fafc'; ctx.lineCap = 'round'; ctx.lineWidth = 3; ctx.globalAlpha = show * .9; if (!night) { ctx.shadowColor = '#4c5966'; ctx.shadowBlur = 3; } ctx.beginPath();
      for (const d of stones) { const y = (d.y + s * (.9 + d.s * .5)) % 1 * (H + 20) - 10, x = (d.x * W + y * .1 * sky.wind) % W; ctx.moveTo(x, y); ctx.lineTo(x + .3, y + 3 * d.s); }
      ctx.stroke(); ctx.shadowBlur = 0; ctx.lineCap = 'butt';
    }
    if (drops.length) {
      const lean = .16 * sky.wind; ctx.strokeStyle = night ? '#c9d4dd' : '#66717b'; ctx.lineWidth = 1; ctx.globalAlpha = show * (night ? .36 : .42); ctx.beginPath();
      for (const d of drops) {
        const l = 13 * d.s + 5, y = (d.y + s * (.75 + d.s * .55)) % 1 * (H + 60) - 30, x = (d.x * (W + H * lean) + y * lean) % (W + H * lean) - H * lean * .5;
        ctx.moveTo(x, y); ctx.lineTo(x + l * lean, y + l);
      }
      ctx.stroke();
    }
    // Two soft flickers, never faster than the eye likes
    if (sky.storm) {
      if (s > strike + 1) strike = s + 7 + chance() * 12;
      const a = s - strike; if (a > 0) { ctx.globalAlpha = show * (night ? .42 : .6) * Math.max(0, 1 - Math.abs(a - .06) / .09, .7 * (1 - Math.abs(a - .55) / .4)); ctx.drawImage(sheet, 0, 0, W, H * .75); }
    }
  };
}
window.haus.weather = { read, sky, hang, heaven, chimneys, smoke, fog, fall };

// The two streets, /blog/ and /links/: sky behind the houses, weather in front of them. The home page paints itself, see house.js.
const place = document.querySelector('.outdoors'); if (!place) return;
const canvas = place.querySelector('.air'), ctx = canvas.getContext('2d'), store = place.querySelector('.store-in'), stalls = [...place.querySelectorAll('.stall')], quiet = window.haus.calm;
let live = null, now = null, drawn = '', night = null, paint = null, puffs = [], W = 0, H = 0, id = 0, on = false;
function dress() {
  now = sky(live); root.dataset.ground = now.ground; hang(place, now);
  // Only day and night change the sky, otherwise the stars would jump with every new value
  if (night !== dark()) { night = dark(); place.querySelector('.heaven')?.remove(); place.prepend(heaven(2000, 700, store ? 1640 : 1700, store ? 210 : 250, 900)); }
  const state = JSON.stringify(now); if (state === drawn) return; drawn = state;
  // Narrow screens show the shops without the building, so there is no chimney
  paint = fall(now, Math.min(1.4, W * H / 1.1e6)); puffs = store?.firstElementChild.clientWidth ? chimneys([[1106, 2, 1.5]], now.heat) : [];
}
function measure() {
  W = canvas.clientWidth; H = canvas.clientHeight; const d = Math.min(2, devicePixelRatio || 1);
  canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); drawn = ''; if (now) { dress(); wake(); }
}
function frame(time) {
  id = 0; const s = time / 1000; ctx.clearRect(0, 0, W, H); if (!now || quiet) return;
  const from = canvas.getBoundingClientRect(), wind = now.wind * (1 + .5 * Math.sin(s * .21) + .3 * Math.sin(s * .57 + 1));
  if (puffs.length) {
    const b = store.firstElementChild.getBoundingClientRect(), u = b.width / 1204;
    smoke(ctx, puffs, s, x => b.left - from.left + x * u, y => b.top - from.top + y * u, u, 1, wind);
  }
  if (now.fog) fog(ctx, s, x => x / 1344 * W, y => H * (.35 + (y - 250) / 480), Math.max(.6, W / 1344), .7);
  paint(ctx, W, H, s, 1);
  // Inside the shops it stays dry
  ctx.globalAlpha = 1; for (const r of stalls) { const b = r.getBoundingClientRect(); ctx.clearRect(b.left - from.left, b.top - from.top, b.width, b.height); }
  if (on && (puffs.length || now.fog || now.rain || now.snow)) wake();
}
const wake = () => { if (!id) id = requestAnimationFrame(frame); };
const look = async () => { live = await read(); dress(); wake(); };
addEventListener('themechange', () => { if (now) { dress(); wake(); } });
new ResizeObserver(measure).observe(canvas);
new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) wake(); }).observe(place);
look(); setInterval(look, 6e5);
})();
