// The blog as a street. Hugo builds the houses, this file adds the tooltip, the walk, the filter and the search.
const { calm } = window.haus;
const $ = id => document.getElementById(id);
const town = $('town'), street = town.querySelector('.street'), tip = $('tip'), count = $('count'), none = $('none'), find = $('find');
const buttons = [...document.querySelectorAll('.filters button')], months = [...street.querySelectorAll('.month')];
const houses = new Map([...street.querySelectorAll('.building')].map(h => [h.dataset.url, h]));
const posts = [...$('list').children].map(el => { const link = el.querySelector('h2 a'); return { el, link, url: link.getAttribute('href'), cats: el.dataset.cats.split('|'), house: houses.get(link.getAttribute('href')) }; });
let cat = '', words = null, loading = null;

// Tooltip. On touch screens the first tap shows it, the second one opens the post.
let shown = null;
function show(p) {
  shown = p; const b = document.createElement('b'); b.textContent = p.link.textContent;
  tip.replaceChildren(b, `${p.el.dataset.date}, ${p.el.dataset.min} ${p.el.dataset.min === '1' ? 'Minute' : 'Minuten'}`); tip.classList.add('show');
  const r = p.house.getBoundingClientRect(), t = town.getBoundingClientRect();
  tip.style.left = Math.min(t.width - tip.offsetWidth - 12, Math.max(12, r.left - t.left + (r.width - tip.offsetWidth) / 2)) + 'px';
  tip.style.top = Math.max(0, r.top - t.top - tip.offsetHeight - 10) + 'px';
}
const hide = () => { shown = null; tip.classList.remove('show'); };
posts.forEach(p => { if (!p.house) return;
  p.house.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(p); });
  p.house.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
  p.house.addEventListener('click', e => { if (matchMedia('(hover: none)').matches && shown !== p) { e.preventDefault(); show(p); } });
});
street.addEventListener('scroll', () => { if (shown) hide(); edges(); }, { passive: true });

const walk = way => street.scrollBy({ left: way * street.clientWidth * .8, behavior: calm ? 'instant' : 'smooth' });
const edges = () => { $('newer').disabled = street.scrollLeft < 4; $('older').disabled = street.scrollLeft > street.scrollWidth - street.clientWidth - 4; };
$('newer').addEventListener('click', () => walk(-1)); $('older').addEventListener('click', () => walk(1));

// The word list of all posts is only needed for searching. Until it has arrived, titles and descriptions answer.
const fetchWords = () => loading ??= fetch(find.dataset.index).then(r => r.json()).then(w => { words = w; place(); }).catch(() => { loading = null; });
function place() {
  const ask = find.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let hits = 0;
  posts.forEach(p => {
    const text = p.el.dataset.find + ' ' + (words?.[p.url] || ''), on = (!cat || p.cats.includes(cat)) && ask.every(w => text.includes(w));
    p.el.hidden = !on; p.house?.classList.toggle('gone', !on); hits += on;
  });
  months.forEach(m => m.classList.toggle('gone', !m.querySelector('.building:not(.gone)')));
  count.textContent = hits === posts.length ? 'Alle Beiträge' : `${hits} ${hits === 1 ? 'Beitrag' : 'Beiträge'}`; none.hidden = hits > 0 || (ask.length && !words); edges();
}
// Filter and search live in the address, so the way back from a post leads to the same result
function update() {
  const q = new URLSearchParams(location.search); cat ? q.set('thema', cat) : q.delete('thema'); find.value.trim() ? q.set('suche', find.value.trim()) : q.delete('suche');
  // Safari throws after 100 changes within ten seconds, a held key gets there
  try { history.replaceState(null, '', location.pathname + (q.size ? '?' + q : '')); } catch {}
  hide(); street.scrollTo({ left: 0 }); place();
}
const choose = b => { cat = b.dataset.cat; buttons.forEach(x => x.setAttribute('aria-pressed', x === b)); };
buttons.forEach(b => b.addEventListener('click', () => { choose(b); update(); }));
find.addEventListener('focus', fetchWords); find.addEventListener('input', () => { fetchWords(); update(); });
$('reset').addEventListener('click', () => { find.value = ''; choose(buttons[0]); update(); if (matchMedia('(hover:hover)').matches) find.focus(); });

const asked = new URLSearchParams(location.search), wish = buttons.find(b => b.dataset.cat && b.dataset.cat === asked.get('thema'));
if (wish) choose(wish); if (asked.get('suche')) { find.value = asked.get('suche'); fetchWords(); }
place(); addEventListener('resize', edges);
if (!calm) { street.classList.add('low'); requestAnimationFrame(() => requestAnimationFrame(() => street.classList.add('rise'))); }

// The tram: it brakes, waits at a lamp, leaves again and comes back the other way. It is part of the street and scrolls with it.
const tram = $('tram'), car = tram.lastElementChild, wheels = [...tram.querySelectorAll('i')];
let x = 0, way = -1, speed = 0, stop = null, wait = 1.5, turn = 0, last = 0, seen = false, frame = 0;
const TOP = 150, BRAKE = 55, START = 42;
const draw = lean => {
  tram.style.translate = `${x}px 0`; tram.style.scale = `${way} 1`;
  car.style.transform = `translateY(${speed ? Math.sin(turn * 2.1) * .5 : 0}px) rotate(${lean}deg)`; wheels.forEach(w => { w.style.rotate = turn + 'rad'; });
};
function depart() {
  const w = tram.offsetWidth, left = street.scrollLeft, wide = street.clientWidth; way = -way; speed = TOP; x = way > 0 ? left - w * 1.6 : left + wide + w * .6;
  const lamps = months.filter(m => !m.classList.contains('gone')).map(m => m.offsetLeft).filter(l => l > left + wide * .15 && l < left + wide * .75);
  stop = (lamps.length ? lamps[Math.floor(Math.random() * lamps.length)] : left + wide * .45) - w * .3;
}
function run(now) {
  frame = seen ? requestAnimationFrame(run) : 0; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; let lean = 0;
  if (wait > 0) { wait -= dt; if (wait > 0) return; if (stop === null && !speed) depart(); }
  if (stop !== null) {
    const rest = Math.max(0, (stop - x) * way), next = Math.min(TOP, Math.sqrt(2 * BRAKE * rest)); if (next < speed) lean = .22; speed = next;
    if (rest < .6) { speed = 0; stop = null; wait = 4; draw(0); speed = 1; return; }
  } else if (speed < TOP) { speed = Math.min(TOP, speed + START * dt); lean = -.18; }
  x += way * speed * dt; turn += speed * dt / (tram.offsetWidth * .0466); draw(lean);
  const at = x - street.scrollLeft; if (stop === null && (way > 0 ? at > street.clientWidth + tram.offsetWidth : at < -tram.offsetWidth * 2)) { speed = 0; wait = 9 + Math.random() * 9; }
}
if (calm) { way = 1; x = street.clientWidth * .5; draw(0); }
else new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !frame) { last = performance.now(); frame = requestAnimationFrame(run); } }).observe(town);
