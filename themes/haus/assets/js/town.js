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
  count.textContent = hits === posts.length ? '' : `${hits} ${hits === 1 ? 'Beitrag' : 'Beiträge'}`; none.hidden = hits > 0 || (ask.length && !words); edges();
}
// Filter and search live in the address, so the way back from a post leads to the same result
function update() {
  const q = new URLSearchParams(location.search); cat ? q.set('thema', cat) : q.delete('thema'); find.value.trim() ? q.set('suche', find.value.trim()) : q.delete('suche');
  history.replaceState(null, '', location.pathname + (q.size ? '?' + q : '')); hide(); street.scrollTo({ left: 0 }); place();
}
const choose = b => { cat = b.dataset.cat; buttons.forEach(x => x.setAttribute('aria-pressed', x === b)); };
buttons.forEach(b => b.addEventListener('click', () => { choose(b); update(); }));
find.addEventListener('focus', fetchWords); find.addEventListener('input', () => { fetchWords(); update(); });
$('reset').addEventListener('click', () => { find.value = ''; choose(buttons[0]); update(); find.focus(); });

const asked = new URLSearchParams(location.search), wish = buttons.find(b => b.dataset.cat && b.dataset.cat === asked.get('thema'));
if (wish) choose(wish); if (asked.get('suche')) { find.value = asked.get('suche'); fetchWords(); }
place(); addEventListener('resize', edges);
if (!calm) { street.classList.add('low'); requestAnimationFrame(() => requestAnimationFrame(() => street.classList.add('rise'))); }
