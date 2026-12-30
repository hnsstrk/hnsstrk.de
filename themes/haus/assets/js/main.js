// Theme switch, looping videos, table of contents, copy buttons, image zoom, Mermaid
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const load = v => { if (calm || !v?.dataset.src) return false; if (!v.src) { v.preload = 'auto'; v.src = v.dataset.src; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); } return true; };
const play = v => { if (load(v)) v.play().catch(() => {}); };
window.haus = { calm, load, play };

document.getElementById('lamp').addEventListener('click', () => {
  // A view transition calls this a little later, so a second quick click has to look at the theme then
  const go = () => {
    const next = root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { sessionStorage.setItem('haus-theme', next); } catch (e) {}
    dispatchEvent(new Event('themechange'));
  };
  if (document.startViewTransition && !calm) document.startViewTransition(go); else go();
});

// Follow sunrise and sunset while the page is open, and the lamp when the way back leads to a page kept in memory
const follow = () => {
  const at = window.daylight(); if (at.theme === root.dataset.theme && at.season === root.dataset.season) return;
  root.dataset.theme = at.theme; root.dataset.season = at.season; dispatchEvent(new Event('themechange'));
};
setInterval(follow, 6e4); addEventListener('pageshow', follow);

const seen = new IntersectionObserver(list => list.forEach(e => e.isIntersecting ? play(e.target) : e.target.pause()));
// After the page itself: a film or its mask that hangs must not keep the browser loading
addEventListener('load', () => document.querySelectorAll('.post-room video, .stall video').forEach(v => seen.observe(v)));

const links = new Map([...document.querySelectorAll('.toc a')].map(a => [decodeURIComponent(a.hash.slice(1)), a]));
if (links.size) {
  const heads = [...document.querySelectorAll('.prose :is(h2,h3,h4)[id]')].filter(h => links.has(h.id));
  const mark = () => {
    let now = heads[0];
    for (const h of heads) if (h.getBoundingClientRect().top < innerHeight * .3) now = h;
    links.forEach((a, id) => a.classList.toggle('now', now && id === now.id));
  };
  addEventListener('scroll', mark, { passive: true }); mark();
}

// Prompts in posts get a copy button
if (navigator.clipboard) document.querySelectorAll('.prompt').forEach(box => {
  const button = document.createElement('button'); let timer;
  const say = text => { button.textContent = text; clearTimeout(timer); timer = setTimeout(() => button.textContent = 'Kopieren', 2000); };
  button.type = 'button'; button.textContent = 'Kopieren'; button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', () => navigator.clipboard.writeText(box.querySelector('code').textContent.trim()).then(() => say('Kopiert'), () => say('Ging nicht')));
  box.querySelector('.prompt-head').append(button);
});

// Pictures and diagrams open in full size. What does not fit can be moved around.
let zoom = null, tapped = false;
function enlarge(node, name, width) {
  if (!zoom) {
    zoom = document.createElement('dialog'); zoom.className = 'zoom'; zoom.innerHTML = '<div class="zoom-pane" tabindex="0"></div><button type="button">Schließen</button>'; document.body.append(zoom);
    zoom.lastChild.addEventListener('click', () => zoom.close()); zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
    zoom.addEventListener('close', () => { if (tapped) document.activeElement?.blur(); });
  }
  const pane = zoom.firstChild; pane.replaceChildren(node); zoom.setAttribute('aria-label', name); node.style.width = width + 'px'; zoom.showModal();
  pane.scrollTo((pane.scrollWidth - pane.clientWidth) / 2, 0);
}
const opens = (el, name, open) => { el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', `${name} (vergrößern)`);
  el.onclick = () => { tapped = true; open(); }; el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapped = false; open(); } }; };
const pics = document.querySelectorAll('.prose figure img');
if (window.HTMLDialogElement) pics.forEach(p => opens(p, p.alt || 'Bild', () => {
  const img = new Image(), full = p.dataset.full; img.src = p.src; img.alt = p.alt;
  // Desktop: as large as the window allows. Phone: at least twice the size in the text.
  const size = wide => { const fit = Math.min(wide, innerWidth * .94, innerHeight * .88 * p.naturalWidth / p.naturalHeight); return innerWidth <= 820 ? Math.max(fit, Math.min(wide, p.clientWidth * 2.4)) : fit; };
  enlarge(img, p.alt || 'Bild', size(p.naturalWidth));
  // The text shows a smaller copy. It stands in until the original has arrived.
  if (full) { const big = new Image(); big.onload = () => { img.src = big.src; img.style.width = size(big.naturalWidth) + 'px'; }; big.src = full; }
}));

// Several scenes on one map: the small pictures swap the large one. Without a script they are plain links.
document.querySelectorAll('.views').forEach(box => {
  const main = box.querySelector('.frame-img img'), links = [...box.querySelectorAll('.views-list a')];
  main.style.setProperty('--ratio', main.getAttribute('width') + '/' + main.getAttribute('height'));
  links.forEach(link => link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); main.removeAttribute('srcset'); main.src = link.href; main.alt = link.dataset.alt;
    links.forEach(l => l === link ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
  }));
});

addEventListener('load', () => {
  const all = [...document.querySelectorAll('.mermaid')];
  if (!all.length || !window.mermaid) return;
  const source = all.map(m => m.textContent);
  // Diagrams keep a readable size: at least three quarters of their natural one, wide ones may use the free space beside the text
  const fit = m => {
    const svg = m.querySelector('svg'), natural = svg?.viewBox.baseVal.width; if (!natural) return;
    m.style.width = ''; const free = innerWidth - m.getBoundingClientRect().left - parseFloat(getComputedStyle(document.querySelector('.wrap')).paddingRight), room = Math.max(m.clientWidth, innerWidth > 820 ? Math.min(free, natural) : 0);
    m.style.width = room + 'px'; svg.style.maxWidth = 'none'; svg.style.width = Math.min(natural, Math.max(room, natural * .75)) + 'px'; svg.style.height = 'auto';
    opens(m, 'Diagramm', () => { const copy = svg.cloneNode(true); copy.style.height = 'auto'; enlarge(copy, 'Diagramm', Math.max(natural, Math.min(innerWidth * .9, natural * 1.4))); });
  };
  let old = innerWidth; addEventListener('resize', () => { if (innerWidth !== old) { old = innerWidth; all.forEach(fit); } });
  const draw = () => {
    const css = getComputedStyle(root), c = n => css.getPropertyValue(n).trim(), dark = root.dataset.theme === 'dark';
    all.forEach((m, i) => { m.removeAttribute('data-processed'); m.textContent = source[i]; });
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'base', gantt: { useMaxWidth: false, useWidth: 960 }, themeVariables: {
      darkMode: dark, fontFamily: c('--head'), fontSize: '16px', background: c('--bg'), primaryColor: c('--panel'), primaryTextColor: c('--ink'), primaryBorderColor: c('--soft'),
      secondaryColor: c('--bg'), tertiaryColor: c('--bg'), lineColor: c('--soft'), edgeLabelBackground: c('--bg'), textColor: c('--ink'), noteBkgColor: c('--panel'), noteTextColor: c('--ink'),
      taskBkgColor: c('--panel'), activeTaskBkgColor: c('--panel'), doneTaskBkgColor: c('--line'), taskBorderColor: c('--soft'), activeTaskBorderColor: c('--lamp'), doneTaskBorderColor: c('--soft'),
      taskTextColor: c('--ink'), taskTextDarkColor: c('--ink'), taskTextLightColor: c('--ink'), taskTextOutsideColor: c('--ink') } });
    mermaid.run({ nodes: all }).then(() => all.forEach(fit));
  };
  // Mermaid measures its labels, so the font has to be there first
  document.fonts.ready.then(draw); addEventListener('themechange', draw);
});
