// Weather in Bad Münstereifel for the home page, the blog street and the store under /links/.
// Our own server fetches it, see deploy/wetter.py. Without fresh values the season alone decides.
// `?wetter=regen` shows any other weather, `?szene=` without it keeps the plain season.
(() => {
const root = document.documentElement, query = new URLSearchParams(location.search), chance = Math.random;
const samples = {
  sonne: { temp: 24, code: 0, snow: 0, wind: 7 }, heiter: { temp: 19, code: 2, snow: 0, wind: 12 }, wolken: { temp: 11, code: 3, snow: 0, wind: 14 }, sturm: { temp: 9, code: 3, snow: 0, wind: 62 },
  nebel: { temp: 4, code: 45, snow: 0, wind: 3 }, niesel: { temp: 8, code: 51, snow: 0, wind: 14 }, regen: { temp: 10, code: 65, snow: 0, wind: 22 }, gewitter: { temp: 18, code: 95, snow: 0, wind: 34 }, schnee: { temp: -2, code: 73, snow: 6, wind: 10 }
};
// WMO weather codes up to: rain, snow, clear sky
const codes = [[0, 0, 0, 1], [1, 0, 0, 1], [2, 0, 0, .6], [3], [48], [51, .22], [57, .35], [61, .45], [63, .7], [65, 1], [67, .5], [71, 0, .45], [73, 0, .75], [77, 0, 1], [80, .55], [82, .9], [86, 0, .7], [99, .85]];
// A failed request changes nothing, the last values stay good for three hours
let kept = null;
async function read() {
  const wish = samples[query.get('wetter')]; if (wish || query.has('szene')) return wish || null;
  try { kept = await (await fetch('/wetter.json', { cache: 'no-cache', signal: AbortSignal.timeout(4000) })).json(); } catch {}
  return kept && Date.now() / 1000 - kept.time < 10800 ? kept : null;
}
function sky(live) {
  const season = root.dataset.season, [, rain = 0, snow = 0, clear = 0] = live ? codes.find(c => live.code <= c[0]) || codes[3] : [0, 0, season === 'winter' ? .75 : 0];
  // Lying snow decides about the winter picture, whatever the calendar says
  const ground = !live ? season : live.snow >= 1 ? 'winter' : season === 'winter' ? 'kahl' : season;
  return { ground, rain, snow, clear, fog: live ? +(live.code === 45 || live.code === 48) : 0, storm: live?.code >= 95, wind: live ? Math.min(3, .35 + live.wind / 20) : 1, heat: live ? (live.temp <= 6 ? 8 : live.temp <= 13 ? 4 : 0) : { winter: 8, herbst: 4 }[ground] || 0 };
}
const dark = () => root.dataset.theme === 'dark';

// Blue sky or stars. The layer only tints a plain sky, its place and its mask come from main.css.
// Its clouds drift, its stars are drawn once, and the moon shows its real phase. Left of `calm` stands text, there the stars are faint.
function heaven(w, h, moonX, moonY, calm) {
  const c = document.createElement('div'); c.className = 'heaven';
  if (!dark()) { c.innerHTML = '<i></i><i></i><i></i>'; return c; }
  const p = document.createElement('canvas'), g = p.getContext('2d'); p.width = w; p.height = h;
  for (let i = 0; i < 260; i++) { const r = .8 + chance() ** 4 * 2.4, x = chance() * w; g.globalAlpha = (.25 + chance() * .6) * (x < calm ? .2 : 1); g.fillStyle = i % 5 ? '#fff' : '#ffe9c4'; g.beginPath(); g.arc(x, chance() ** 1.3 * h * .875, r, 0, 7); g.fill(); }
  const age = (Date.now() / 864e5 - 10962.76) / 29.530589 % 1, R = 34, lit = Math.cos(2 * Math.PI * age), side = age < .5 ? 1 : -1;
  // The lit half is a half circle, the edge between light and shadow half an ellipse
  g.globalAlpha = .95; g.fillStyle = '#f3ead2'; g.shadowColor = '#f3ead2'; g.shadowBlur = 26; g.translate(moonX, moonY); g.rotate(.35 * side); g.scale(side, 1);
  if (Math.abs(age - .5) < .47) { g.beginPath(); g.arc(0, 0, R, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, Math.abs(lit) * R, R, 0, Math.PI / 2, -Math.PI / 2, lit > 0); g.fill(); }
  c.append(p); return c;
}

const blob = (size, tall, draw) => { const c = document.createElement('canvas'); c.width = size; c.height = tall; draw(c.getContext('2d')); return c; };
const soft = blob(64, 64, g => { const f = g.createRadialGradient(32, 32, 0, 32, 32, 32); f.addColorStop(0, 'rgba(255,255,255,1)'); f.addColorStop(.45, 'rgba(255,255,255,.45)'); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.fillRect(0, 0, 64, 64); });
const grey = blob(64, 64, g => { g.drawImage(soft, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#8b9196'; g.fillRect(0, 0, 64, 64); });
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
  const drops = many(560 * sky.rain), flakes = many(174 * sky.snow); let strike = 0;
  return (ctx, W, H, s, show) => {
    const night = dark(); ctx.fillStyle = '#fff'; ctx.globalAlpha = show * (night ? .65 : .9);
    for (const f of flakes) {
      const r = f.s * 1.9, x = (((f.x + Math.sin(s * .5 + f.w) * .02 + s * .004 * sky.wind ** 2) % 1) + 1) % 1 * W, y = (f.y + s * .04 * (.6 + r / 4)) % 1 * H;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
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
window.haus.weather = { read, sky, heaven, chimneys, smoke, fog, fall };

// The two streets, /blog/ and /links/: sky behind the houses, weather in front of them. The home page paints itself, see house.js.
const place = document.querySelector('.outdoors'); if (!place) return;
const canvas = place.querySelector('.air'), ctx = canvas.getContext('2d'), store = place.querySelector('.store-in'), stalls = [...place.querySelectorAll('.stall')], quiet = window.haus.calm;
let live = null, now = null, drawn = '', night = null, paint = null, puffs = [], W = 0, H = 0, id = 0, on = false;
function dress() {
  now = sky(live); root.dataset.ground = now.ground; root.style.setProperty('--clear', now.clear);
  place.classList.toggle('fair', now.clear > 0); place.classList.toggle('grim', now.rain >= .7);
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
