// Theme switch, looping videos, table of contents, image zoom, Mermaid
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const load = v => { if (calm || !v?.dataset.src) return false; if (!v.src) { v.preload = 'auto'; v.src = v.dataset.src; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); } return true; };
const play = v => { if (load(v)) v.play().catch(() => {}); };
window.haus = { calm, load, play };

document.getElementById('lamp').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const go = () => { root.dataset.theme = next; dispatchEvent(new CustomEvent('themechange', { detail: next })); };
  try { sessionStorage.setItem('haus-theme', next); } catch (e) {}
  if (document.startViewTransition && !calm) document.startViewTransition(go); else go();
});

// Follow sunrise and sunset in Berlin while the page is open
setInterval(() => {
  const at = window.berlin(); if (at.theme === root.dataset.theme && at.season === root.dataset.season) return;
  root.dataset.theme = at.theme; root.dataset.season = at.season; dispatchEvent(new CustomEvent('themechange', { detail: at.theme }));
}, 6e4);

const seen = new IntersectionObserver(list => list.forEach(e => e.isIntersecting ? play(e.target) : e.target.pause()));
document.querySelectorAll('.post-room video').forEach(v => seen.observe(v));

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

const pics = document.querySelectorAll('.prose figure img');
if (pics.length && window.HTMLDialogElement) {
  const box = document.createElement('dialog'); box.className = 'zoom'; box.innerHTML = '<img alt="">'; document.body.append(box);
  box.addEventListener('click', () => box.close());
  pics.forEach(p => { p.tabIndex = 0; p.setAttribute('role', 'button'); p.setAttribute('aria-label', `${p.alt} (vergrößern)`);
    const open = () => { box.firstChild.src = p.src; box.firstChild.alt = p.alt; box.showModal(); };
    p.addEventListener('click', open); p.addEventListener('keydown', e => { if (e.key === 'Enter') open(); }); });
}

addEventListener('load', () => {
  const all = [...document.querySelectorAll('.mermaid')];
  if (!all.length || !window.mermaid) return;
  const source = all.map(m => m.textContent);
  const draw = () => {
    const css = getComputedStyle(root), c = n => css.getPropertyValue(n).trim(), dark = root.dataset.theme === 'dark';
    all.forEach((m, i) => { m.removeAttribute('data-processed'); m.textContent = source[i]; });
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'base', gantt: { useMaxWidth: false, useWidth: 960 }, themeVariables: {
      darkMode: dark, fontFamily: c('--head'), fontSize: '16px', background: c('--bg'), primaryColor: c('--panel'), primaryTextColor: c('--ink'), primaryBorderColor: c('--soft'),
      secondaryColor: c('--bg'), tertiaryColor: c('--bg'), lineColor: c('--soft'), textColor: c('--ink'), noteBkgColor: c('--panel'), noteTextColor: c('--ink') } });
    mermaid.run({ nodes: all });
  };
  draw(); addEventListener('themechange', draw);
});
