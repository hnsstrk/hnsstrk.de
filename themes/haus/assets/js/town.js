// The blog as a street: every post is a building, built from the list below it
const { calm } = window.haus;
const list = document.getElementById('list'), street = document.querySelector('.street'), town = document.getElementById('town'), tip = document.getElementById('tip');
const posts = [...list.children].map((el, i) => ({ el, i, words: +el.dataset.words, cats: el.dataset.cats.split('|'), link: el.querySelector('h2 a') })).reverse();
const count = document.getElementById('count'), none = document.getElementById('none'), find = document.getElementById('find'), buttons = [...document.querySelectorAll('.filters button')];
let cat = '', width = 0;
const noise = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return x - Math.floor(x); };
const top = Math.max(...posts.map(p => p.words));

function build() {
  const phone = innerWidth <= 820, W = town.clientWidth, side = Math.max(20, Math.min(80, W * .05)), gap = 3;
  width = phone ? 30 : (W - 2 * side) / posts.length - gap;
  const H = town.clientHeight - 30; street.innerHTML = '';
  posts.forEach((p, n) => {
    const h = 34 + Math.sqrt(p.words / top) * (H * .62) * (.82 + noise(n, 3) * .18), roof = Math.min(width * .8, 26), kind = n % 3, w = width;
    const cols = w > 24 ? 3 : 2, pw = w / (cols * 2 + 1), rows = Math.max(1, Math.floor((h - 8) / 19));
    let panes = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const lit = noise(n * 9 + r, c) > .62; panes += `<rect class="${lit ? 'lit' : 'pane'}" style="--d:${(noise(r, n + c) * 9).toFixed(1)}s" x="${(pw * (c * 2 + 1)).toFixed(1)}" y="${roof + 9 + r * 19}" width="${pw.toFixed(1)}" height="11"/>`; }
    const shape = [`0,${roof} ${w / 2},0 ${w},${roof}`, `0,${roof} ${w * .2},${roof * .35} ${w * .8},${roof * .35} ${w},${roof}`, `0,${roof} 0,${roof * .55} ${w},${roof * .1} ${w},${roof}`][kind];
    const a = document.createElement('a'); a.href = p.link.href; a.tabIndex = -1; a.className = `building g${n % 4} c${p.el.dataset.color}`; a.style.width = w + 'px'; a.style.setProperty('--n', n);
    a.innerHTML = `<svg width="${w}" height="${h + roof}" viewBox="0 0 ${w} ${h + roof}">${kind < 2 ? `<rect class="wall" x="${w * .68}" y="${roof * .12}" width="${w * .14}" height="${roof * .6}"/>` : ''}<polygon class="top" points="${shape}"/><rect class="wall" y="${roof}" width="${w}" height="${h}"/>${panes}</svg>`;
    a.addEventListener('pointerenter', () => { tip.innerHTML = ''; const b = document.createElement('b'); b.textContent = p.link.textContent; tip.append(b, `${p.el.dataset.date}, ${p.el.dataset.min} ${p.el.dataset.min === "1" ? "Minute" : "Minuten"}`); const r = a.getBoundingClientRect(), t = town.getBoundingClientRect(); tip.classList.add('show'); tip.style.left = Math.min(t.width - tip.offsetWidth - 12, Math.max(12, r.left - t.left + w / 2 - tip.offsetWidth / 2)) + 'px'; tip.style.top = Math.max(0, r.top - t.top - tip.offsetHeight - 12) + 'px'; });
    a.addEventListener('pointerleave', () => tip.classList.remove('show'));
    p.house = a; street.append(a);
  });
  street.style.width = phone ? side * 2 + posts.length * (width + gap) + 'px' : '100%'; place(side, gap);
}
function place(side = Math.max(20, Math.min(80, town.clientWidth * .05)), gap = 3) {
  let x = side; const word = find.value.trim().toLowerCase(); let hits = 0;
  posts.forEach(p => { p.on = (!cat || p.cats.includes(cat)) && (!word || word.split(/\s+/).every(w => p.el.dataset.find.includes(w)));
    if (p.on) { p.house.style.left = x + 'px'; x += width + gap; hits++; } p.house.classList.toggle('gone', !p.on); p.el.hidden = !p.on; });
  count.textContent = hits === posts.length ? '' : `${hits} ${hits === 1 ? 'Beitrag' : 'Beiträge'}`; none.hidden = hits > 0;
}
const update = () => { const q = cat ? '?thema=' + encodeURIComponent(cat) : location.pathname; history.replaceState(null, '', q); if (innerWidth <= 820) town.scrollTo({ left: 0, behavior: 'smooth' }); place(); };
buttons.forEach(b => b.addEventListener('click', () => { cat = b.dataset.cat; buttons.forEach(x => x.setAttribute('aria-pressed', x === b)); update(); }));
find.addEventListener('input', () => place());
document.getElementById('reset').addEventListener('click', () => { find.value = ''; buttons[0].click(); });
const wish = new URLSearchParams(location.search).get('thema'); build(); if (innerWidth <= 820) town.scrollLeft = 1e5;
if (wish) buttons.find(b => b.dataset.cat === wish)?.click();
requestAnimationFrame(() => requestAnimationFrame(() => street.classList.add('up')));
let old = innerWidth; addEventListener('resize', () => { if (innerWidth !== old) { old = innerWidth; build(); } });
