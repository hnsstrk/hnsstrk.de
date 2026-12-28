// Camera ride through the house. World units are pixels of the house (864 × 1152).
// Scrolling only picks a scene, the camera then always flies the whole way.
const { calm, load, play, weather } = window.haus;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const tour = $('#tour'), stage = $('.stage'), house = $('.house'), city = $('.city'), veil = $('.veil');
const canvas = $('.air'), ctx = canvas.getContext('2d');
const rooms = $$('.room'), copies = $$('.copy'), spots = $$('.spots a'), dots = $$('.dots a');
const numbers = s => s.split(',').map(Number), rects = rooms.map(r => numbers(r.dataset.rect)), fits = rooms.map(r => numbers(r.dataset.fit)), scenes = JSON.parse(city.dataset.scenes);
const focus = rooms.map(r => +getComputedStyle(r.querySelector('.pic')).getPropertyValue('--focus') || .7);
const clamp = x => Math.min(1, Math.max(0, x)), ease = x => x * x * (3 - 2 * x), mix = (a, b, t) => a + (b - a) * t;
// The street picture (1344 × 756) holds the house at 58 % size, 640 px from the left and 44 px from the top
const PLATE = { x: -640 / .58, y: -44 / .58, w: 1344 / .58, h: 756 / .58 };
const LAST = rooms.length, END = LAST + 1;
let W, H, box, wide, small, cover, paint, now = 0, cam, flight = null, cityShow = 1, dim = 0, shown = rooms.map(() => 0);
let mouse = { x: 0, y: 0 }, drift = { x: 0, y: 0 };

function measure() {
  // Not innerWidth: that includes the scrollbar, and the canvas would be squeezed against the street
  W = stage.clientWidth; H = stage.clientHeight;
  // The same query as in main.css, there with .copy and .city: change both together
  small = matchMedia('(max-aspect-ratio:11/10),(max-width:820px) and (max-aspect-ratio:29/20)').matches; const right = PLATE.x + PLATE.w, bottom = PLATE.y + PLATE.h;
  box = { w: W, h: small ? H * .56 : H };
  if (small) {
    const z = Math.min(W * 1.04 / 864, H * .56 / 1152);
    wide = { x: 432, y: 580, z, a: Math.max(W / 2, W + 12 - (right - 432) * z), b: H * .37 };
  } else {
    const z = Math.min(Math.max((W + 30) / PLATE.w, H * .9 / PLATE.h), (H - 84) / bottom), spare = PLATE.w * z - W;
    wide = { x: right, y: bottom, z, a: W + (spare > 0 ? Math.max(15, spare * .3) : 0), b: H + 6 };
  }
  city.style.width = PLATE.w * wide.z + 'px'; city.style.height = PLATE.h * wide.z + 'px';
  city.classList.toggle('narrow', PLATE.w * wide.z < W);
  // Room pictures are sharper cuts of the house itself, 1344 units wide, laid exactly over the place they were cut from
  cover = Math.max(box.w / 1344, box.h / 756) * 1.03;
  rooms.forEach(r => { r.style.width = 1344 * cover + 'px'; r.style.height = 756 * cover + 'px'; });
  // The house is laid out at the full size of its picture and then only ever scaled down, which keeps it sharp
  paint = (innerWidth <= 820 ? 1296 : 2592) / 864 / Math.min(2, devicePixelRatio || 1); house.style.width = 864 * paint + 'px'; house.style.height = 1152 * paint + 'px';
  const d = Math.min(2, devicePixelRatio || 1); canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  if (!flight) cam = view(now);
}
function view(i) {
  if (!i) return { ...wide };
  const [x, y, k] = fits[i - 1];
  return { x, y, z: cover * k, a: small ? Math.min(0, Math.max(box.w - 1344 * cover, box.w / 2 - focus[i - 1] * 1344 * cover)) : (box.w - 1344 * cover) * .7, b: (box.h - 756 * cover) / 2 };
}
// All views expressed around the same screen point, so that flights between them run straight
const centred = v => ({ x: v.x + (box.w / 2 - v.a) / v.z, y: v.y + (box.h / 2 - v.b) / v.z, z: v.z, a: box.w / 2, b: box.h / 2 });

// Smooth zooming and panning after van Wijk and Nuij (2003): pulls back only as far as the distance needs
function route(from, to) {
  const A = centred(from), B = centred(to), w0 = box.w / A.z, w1 = box.w / B.z, dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy), r = 1.25;
  const out = (x, y, w) => ({ x, y, z: box.w / w, a: box.w / 2, b: box.h / 2 });
  if (d < 1) { const S = Math.log(w1 / w0) / r; return { S: Math.abs(S), at: t => out(mix(A.x, B.x, t), mix(A.y, B.y, t), w0 * Math.exp(r * S * t)) }; }
  const b0 = (w1 * w1 - w0 * w0 + r ** 4 * d * d) / (2 * w0 * r * r * d), b1 = (w1 * w1 - w0 * w0 - r ** 4 * d * d) / (2 * w1 * r * r * d);
  const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1), S = (r1 - r0) / r, c = Math.cosh(r0);
  return { S, at: t => { const s = t * S, u = w0 / (r * r * d) * (c * Math.tanh(r * s + r0) - Math.sinh(r0)); return out(A.x + u * dx, A.y + u * dy, w0 * c / Math.cosh(r * s + r0)); } };
}
function visit(n) {
  if (n === now) return;
  const way = route(cam, view(n));
  flight = { way, start: performance.now(), time: calm ? 1 : Math.min(2300, Math.max(1500, 900 + way.S * 360)), shown: [...shown], city: cityShow, dim, copy: copies.map(c => +c.style.opacity || 0) };
  now = n; mark(); wake();
}
// Room pictures load shortly before they are needed: the room itself and its neighbours
function fetchPictures(n) {
  [n, n + 1, n - 1].forEach(j => { const img = rooms[j - 1]?.querySelector('img[data-src]'); if (!img) return; img.srcset = img.dataset.srcset; img.src = img.dataset.src; img.removeAttribute('data-src'); });
}
function mark() {
  if (now || document.readyState === 'complete') fetchPictures(now);
  dots.forEach((d, i) => i === now ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
  // The film of the next room loads during the flight and starts on arrival, from the pose seen in the house
  const v = now && rooms[now - 1]?.querySelector('video'); if (v) flight ? load(v) : play(v);
}
function frame(time) {
  let t = 1;
  if (flight) {
    t = clamp((time - flight.start) / flight.time);
    cam = flight.way.at(ease(t));
  } else cam = view(now);
  drift.x += (mouse.x - drift.x) * .06; drift.y += (mouse.y - drift.y) * .06;
  const z = cam.z, dx = drift.x * 12, dy = drift.y * 5;
  const px = x => cam.a + (x - cam.x) * z + dx, py = y => cam.b + (y - cam.y) * z + dy;
  const leave = (o, b) => o * (1 - ease(clamp(t / b))), come = (o, a, b) => mix(o, 1, ease(clamp((t - a) / b)));

  cityShow = !flight ? +!now : now ? flight.city * (1 - ease(clamp((t - .08) / .45))) : come(flight.city, .45, .45);
  city.style.opacity = cityShow; city.style.visibility = cityShow ? 'visible' : 'hidden';
  if (cityShow) city.style.transform = `translate(${px(PLATE.x)}px,${py(PLATE.y)}px) scale(${z / wide.z})`;
  // The house stays painted behind the street, so the first dive does not wait for it
  house.style.transform = `translate(${px(0)}px,${py(0)}px) scale(${z / paint})`;
  rooms.forEach((r, j) => {
    // House and room show the same picture, so the sharper one simply takes over once the camera is close
    const near = ease(clamp((z / (cover * fits[j][2]) - .4) / .2));
    // The room left behind stays until the camera has turned away, so nobody in it changes pose in plain sight
    const o = shown[j] = flight ? Math.min(near, j + 1 === now ? come(flight.shown[j], .5, .35) : flight.shown[j] * (1 - ease(clamp((t - .55) / .35)))) : +(j + 1 === now);
    r.style.visibility = o ? 'visible' : 'hidden'; if (!o) return;
    r.style.opacity = o;
    const [x, y, k] = fits[j];
    r.style.transform = `translate(${px(x)}px,${py(y)}px) scale(${z / (cover * k)})`;
  });
  copies.forEach((c, j) => {
    const o = flight ? (j === now ? come(flight.copy[j], .72, .28) : leave(flight.copy[j], .25)) : +(j === now);
    c.style.opacity = o; c.style.visibility = o ? 'visible' : 'hidden'; c.style.transform = `translateY(${(j === now ? 1 : -1) * 28 * (1 - o)}px)`;
  });
  // The backdrop of the text leaves and returns with the text
  dim = !flight ? +!!now : Math.max(leave(flight.dim, .4), now ? come(0, .52, .44) : 0);
  veil.style.opacity = Math.max(dim, cityShow); veil.classList.toggle('in-room', dim >= cityShow);
  spots.forEach((s, j) => { const [x, y, w, h] = rects[j]; s.style.display = !now && !flight ? '' : 'none'; Object.assign(s.style, { left: px(x) + 'px', top: py(y) + 'px', width: w * z + 'px', height: h * z + 'px' }); });
  if (t === 1 && flight) { flight = null; settle(); }
}
// Only what is on screen keeps running
function settle() {
  // Films rewind when left, so the next visit starts with the pose seen in the house
  rooms.forEach((r, j) => { const v = r.querySelector('video'); if (v && j + 1 !== now) { v.pause(); if (v.currentTime) v.currentTime = 0; } });
  const film = now && rooms[now - 1]?.querySelector('video'); if (film) play(film);
  const v = city.querySelector('video'); if (v) now ? v.pause() : play(v);
}

// Weather in Bad Münstereifel, see weather.js. Without fresh values the season alone decides.
let live = null, sky = {};
async function look() {
  live = await weather.read(); clearTimeout(patience); dress(); wake();
}
// Street picture for the current season, weather and time of day
let scene = '', dressed = '';
function dress() {
  sky = weather.sky(live); const { ground, rain, clear } = sky;
  root.style.setProperty('--clear', clear); city.classList.toggle('fair', clear > 0); city.classList.toggle('grim', rain >= .7);
  const state = JSON.stringify(sky); if (state !== dressed) { dressed = state; bits = scatter(); clouds = weather.chimneys(chimneys, sky.heat); }
  const name = `${ground}-${root.dataset.theme === 'dark' ? 'nacht' : 'tag'}`; if (name === scene) return;
  scene = name; const s = scenes[name], box = document.createElement('div'), img = new Image(), v = document.createElement('video');
  box.className = 'pic'; img.alt = ''; img.src = innerWidth <= 820 ? s.small : s.img;
  Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none' }); v.dataset.src = s.video; v.style.setProperty('--mask', `url(${s.mask})`);
  box.append(img, v, weather.heaven(2720, 640, 2210, 175, 1400));
  // The old street stays until the new one can be painted
  img.decode().catch(() => {}).then(() => { if (scene !== name) return; city.replaceChildren(box); if (!now) play(v); wake(); });
}
// What is in the air. Petals and leaves come from the trees, rain and snow from the sky, fireflies from the garden.
// Trees and chimneys are given in pixels of the street picture.
const trees = [[85, 395, 482], [275, 400, 503], [485, 400, 528], [1085, 385, 470], [1300, 410, 540]];
const chimneys = [[738, 80, 1], [1018, 70, 1], [553, 146, .8], [407, 177, .75], [100, 169, .75], [254, 257, .7], [1215, 200, .6], [1297, 181, .65]];
const kinds = {
  fruehling: { n: 48, size: 2.9, colours: ['#f2b8c6', '#f7d3db', '#e79db0'] },
  sommer: { n: 16, size: 1.5 },
  herbst: { n: 34, size: 3.2, colours: ['#c9772b', '#a85220', '#d9a03c', '#8c4a22'] }
};
let bits = [], clouds = [], fall = null;
const chance = Math.random;
function scatter() {
  const few = W < 700 ? .6 : 1, k = !sky.rain && kinds[sky.ground]; fall = weather.fall(sky, few);
  return !k ? [] : Array.from({ length: Math.round(k.n * few) }, (_, i) => ({ x: chance(), y: chance(), s: k.size * (.6 + chance() * .8), w: chance() * 6.28, life: 7 + chance() * 6, tree: trees[i % trees.length], c: k.colours?.[i % k.colours.length] }));
}
function air(time) {
  ctx.clearRect(0, 0, W, H); if (!fall || !cityShow || calm) return;
  const s = time / 1000, dark = root.dataset.theme === 'dark', season = sky.ground, u = cam.z / .58;
  const X = x => cam.a + (PLATE.x + x / .58 - cam.x) * cam.z + drift.x * 12, Y = y => cam.b + (PLATE.y + y / .58 - cam.y) * cam.z + drift.y * 5;
  const wind = sky.wind * (1 + .5 * Math.sin(s * .21) + .3 * Math.sin(s * .57 + 1));
  weather.smoke(ctx, clouds, s, X, Y, u, cityShow, wind);
  for (const b of bits) {
    const a = (s / b.life + b.y) % 1, turn = Math.sin(s * 1.6 + b.w);
    if (season === 'sommer') {
      if (!dark) continue;
      ctx.globalAlpha = cityShow * Math.max(0, Math.sin(s * 1.1 + b.w * 3)); ctx.drawImage(spark, X(1010 + b.x * 330 + Math.sin(s * .4 + b.w) * 14) - 7, Y(440 + b.y * 110 + Math.sin(s * .7 + b.w * 2) * 9) - 7, 14, 14);
    } else {
      const [tx, top, ground] = b.tree, x = tx + (b.x - .5) * 90 + a * 55 * wind + turn * 6, y = Math.min(ground + b.x * 18, top - 40 + b.x * 60 + a * 210);
      ctx.save(); ctx.translate(X(x), Y(y)); ctx.rotate(b.w + turn * .9 + a * 4); ctx.globalAlpha = cityShow * Math.min(1, a * 12, (1 - a) * 5);
      const l = b.s * u, f = l * (.35 + .3 * Math.abs(turn)); ctx.fillStyle = b.c; ctx.beginPath(); ctx.moveTo(-l, 0); ctx.quadraticCurveTo(0, -f * 2, l, 0); ctx.quadraticCurveTo(0, f * 2, -l, 0); ctx.fill(); ctx.restore();
    }
  }
  if (sky.fog) weather.fog(ctx, s, X, Y, u, cityShow);
  fall(ctx, W, H, s, cityShow);
  ctx.globalAlpha = 1;
}
const spark = document.createElement('canvas'); spark.width = spark.height = 64;
{ const g = spark.getContext('2d'), f = g.createRadialGradient(32, 32, 0, 32, 32, 32); f.addColorStop(0, '#fffbe0'); f.addColorStop(.2, 'rgba(255,220,110,.9)'); f.addColorStop(1, 'rgba(255,200,60,0)'); g.fillStyle = f; g.fillRect(0, 0, 64, 64); }
let on = false, id = 0;
// In a room nothing moves but the film. The loop then rests until the mouse, a step or the weather wakes it.
const tick = time => {
  const flying = flight; id = 0; frame(time); air(time);
  if (on && (flying || !calm && (cityShow || Math.abs(mouse.x - drift.x) + Math.abs(mouse.y - drift.y) > .001))) wake();
};
const wake = () => { if (!id) id = requestAnimationFrame(tick); };

// Scrolling: every gesture leads to exactly one scene
const at = n => tour.offsetTop + n * H;
const go = n => { until = 0; n = Math.min(END, Math.max(0, n)); const list = n === END || scrollY > at(LAST) + 2; scrollTo({ top: at(n), behavior: list && !calm ? 'smooth' : 'instant' }); };
const follow = () => { visit(Math.min(LAST, Math.max(0, Math.round((scrollY - tour.offsetTop) / H)))); wake(); };
let seen = 0, stepped = 0, force = 0;
addEventListener('wheel', e => {
  if (calm || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
  const down = e.deltaY > 0, size = Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1), t = e.timeStamp, end = at(END);
  // Trackpads keep sending ever smaller events after the fingers have left, sometimes with gaps.
  // A new gesture follows a real pause, grows clearly against the run-out, or is a wheel turning at a constant rate.
  const gap = t - seen, since = t - stepped;
  const fresh = gap > 400 || (since > 600 && size > 12 && size > force * 1.5) || (since > 900 && size >= 40 && size === force);
  seen = t; force = size;
  if (scrollY >= end - 2 && (down || scrollY > end + 2)) {
    if (t - stepped < 900 && !fresh) return e.preventDefault();
    if (!down && scrollY - size < end) { e.preventDefault(); stepped = t; scrollTo({ top: end, behavior: 'instant' }); }
    return;
  }
  e.preventDefault(); if (!fresh || t - stepped < 450) return;
  stepped = t; go((scrollY >= end - 2 ? END : now) + (down ? 1 : -1));
}, { passive: false });
addEventListener('keydown', e => {
  const step = { ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 }[e.key], inList = scrollY >= at(END) - 2;
  if (!step || e.metaKey || e.altKey || e.ctrlKey || e.target.closest('input,button') || (inList && (step > 0 || scrollY > at(END) + 2))) return;
  e.preventDefault(); go((inList ? END : now) + step);
});
// One swipe, one scene. Below the tour the page scrolls as usual.
let touch = null;
stage.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0].clientY : null; }, { passive: true });
stage.addEventListener('touchmove', e => {
  if (e.touches.length > 1) return;
  // Safari scrolls along despite touch-action and would undo the step
  if (e.cancelable) e.preventDefault();
  if (touch === null) return;
  const way = touch - e.touches[0].clientY; if (Math.abs(way) < 32) return;
  touch = null; go(now + Math.sign(way));
}, { passive: false });
// Nobody is left between two scenes, whatever moved the page. A finger on the screen is never overruled,
// and it takes more than a twitch to get from the list back into the house.
let last = scrollY, rested = scrollY, held = false, rest = 0;
const land = () => {
  if (held) return;
  const y = (scrollY - tour.offsetTop) / H;
  if (calm || y > END - .01 || Math.abs(y - Math.round(y)) < .01) { rested = scrollY; return; }
  go(y > LAST ? (rested >= at(END) - 2 && y < END - .15 ? LAST : END) : Math.round(y));
};
const settleSoon = () => { clearTimeout(rest); rest = setTimeout(land, 160); };
// Turning a phone makes Safari scroll on its own, before and after the resize. Until that is over the visitor stays where they were.
let stay = 0, until = 0;
const resizing = () => stage.clientWidth !== W || stage.clientHeight !== H;
addEventListener('scroll', () => {
  if (resizing()) return;
  if (performance.now() < until && !held && Math.abs(scrollY - stay) > 2) { scrollTo({ top: stay, behavior: 'instant' }); return; }
  last = scrollY; follow(); settleSoon();
}, { passive: true });
addEventListener('touchstart', () => { held = true; }, { passive: true });
['touchend', 'touchcancel'].forEach(n => addEventListener(n, e => { held = e.touches.length > 0; if (!held) settleSoon(); }, { passive: true }));
// Phones report a new size whenever their address bar comes or goes. The stage keeps its size then, and so does the position.
const resized = () => {
  if (!resizing()) return;
  const below = last - at(END), leaving = last > at(LAST) + 2;
  measure(); stay = Math.round(below > 2 ? at(END) + below : at(leaving ? END : now)); until = performance.now() + 600; last = stay; scrollTo({ top: stay, behavior: 'instant' });
  wake();
};
// A scrollbar that appears or vanishes changes the stage without a resize event
addEventListener('resize', resized); new ResizeObserver(resized).observe(stage);
addEventListener('themechange', () => { dress(); wake(); });
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse = { x: e.clientX / W - .5, y: e.clientY / H - .5 }; if (on && !calm) wake(); } }, { passive: true });
new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) { wake(); mark(); settle(); } else $$('.stage video').forEach(v => v.pause()); }).observe(tour);
measure();
// Wait a moment for the weather, so that the street is not painted twice
const patience = setTimeout(dress, 900); look(); setInterval(look, 6e5);
if (document.readyState !== 'complete') addEventListener('load', () => fetchPictures(now));
spots.forEach((s, j) => s.addEventListener('pointerenter', () => fetchPictures(j + 1)));
dots.forEach((d, j) => d.addEventListener('pointerenter', () => fetchPictures(j)));
// A link to a room must not depend on whether the browser has already jumped there
const linked = dots.findIndex(d => location.hash && d.hash === location.hash);
if (linked > 0 && scrollY < H) scrollTo({ top: at(linked), behavior: 'instant' });
now = Math.min(LAST, Math.max(0, Math.round((scrollY - tour.offsetTop) / H))); mark(); wake();
