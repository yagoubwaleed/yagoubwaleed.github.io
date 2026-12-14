// One centred page: the welcome, then every section laid out in full, one after another.
// ?p=section or ?p=section/item scrolls straight to that section or item.
import { PROFILE, SECTIONS, GALLERY } from './content.js';

const page = document.getElementById('page');
// Handwritten titles (img/titles/*.png, black ink on transparent). Each is drawn as a mask
// filled with the text colour, so it takes the ink colour like ordinary text.
const TITLES = { name: [871, 197], about: [339, 104], research: [458, 122], experience: [516, 139], teaching: [1290, 165], fun: [868, 146], blog: [1072, 165] };
const hand = (key, text, scale) => {
  const [w, h] = TITLES[key];
  return `<span class="hw" role="img" aria-label="${text}" style="--src: url(img/titles/${key}.png); width: ${Math.round(w * scale)}px; height: ${Math.round(h * scale)}px"></span>`;
};
const ARROW = '<svg class="arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3.5 8.5l5-5M4 3.5h4.5V8"/></svg>';
const external = (href) => /^(https?:|mailto:)/.test(href);

// the body of a section or item: subtitle, link buttons, facts table, text
function pageBody({ meta, pills = [], facts = [], body = '' }) {
  return `
    ${meta ? `<p class="meta">${meta}</p>` : ''}
    ${pills.length ? `<div class="pills">${pills.map((p) => `
      <a class="pill${p.primary ? ' primary' : ''}" href="${p.href}"${external(p.href) && !p.href.startsWith('mailto:') ? ' target="_blank" rel="noopener"' : ''}>
        ${p.label}${external(p.href) ? ARROW : ''}</a>`).join('')}</div>` : ''}
    ${facts.length ? `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
    ${body ? `<div class="body">${body}</div>` : ''}`;
}

function itemRow(s, it) {
  return `
    <article class="item" data-route="${s.id}/${it.id}">
      <h3 class="item-head">
        <span class="item-title">${it.title}</span>${it.tagline ? `<span class="item-tag">: ${it.tagline}</span>` : ''}
        ${it.summary ? `<span class="item-sum">${it.summary}</span>` : ''}
      </h3>
      <div class="item-body">${it.page ? pageBody(it.page) : ''}</div>
    </article>`;
}

function sectionRow(s) {
  const inner = s.page
    ? pageBody(s.page)
    : `${s.intro ? `<p class="lede">${s.intro}</p>` : ''}
       ${s.items.length ? s.items.map((it) => itemRow(s, it)).join('') : `<p class="empty">${s.empty || 'Nothing here yet.'}</p>`}`;
  return `
    <section class="section" id="${s.id}">
      <h2 class="section-head">${TITLES[s.id] ? hand(s.id, s.title, 0.22) : s.title}</h2>
      <div class="section-body">${inner}</div>
    </section>`;
}

page.innerHTML = `
  <figure class="gallery"><img alt="" /><figcaption></figcaption></figure>
  <div class="masthead">
    <h1 class="name">${hand('name', PROFILE.name, 0.3)}</h1>
    <div class="hello" aria-hidden="true"><img class="globe" src="img/globe.png" alt="" width="44" height="44" /><img class="einstein" src="img/einstein.png" alt="" height="48" /></div>
  </div>
  <div class="intro">${PROFILE.intro.map((l) => `<p>${l}</p>`).join(' ')}</div>
  <div class="sections">${SECTIONS.map(sectionRow).join('')}</div>`;

// the banner: flick through the gallery, holding still while hovered. Each image is fetched
// ahead of its turn, and the flicker only moves on to images that have finished loading.
{
  const fig = page.querySelector('.gallery'), img = fig.querySelector('img'), cap = fig.querySelector('figcaption');
  const slow = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ready = [];
  let i = 0, held = false;
  const show = ([key, caption]) => { img.src = `img/gallery/${key}.jpg`; img.alt = caption; cap.textContent = caption; };
  GALLERY.forEach((g, n) => {
    const pre = new Image();
    pre.onload = () => { ready[n] = true; if (n === 0) show(g); };
    pre.src = `img/gallery/${g[0]}.jpg`;
  });
  fig.addEventListener('mouseenter', () => { held = true; });
  fig.addEventListener('mouseleave', () => { held = false; });
  setInterval(() => {
    if (held || document.hidden) return;
    for (let step = 1; step <= GALLERY.length; step++) {
      const n = (i + step) % GALLERY.length;
      if (ready[n]) { i = n; show(GALLERY[n]); return; }
    }
  }, slow ? 4000 : 300);
}

// scroll to whatever the address points at
const [ps, pi] = (new URLSearchParams(location.search).get('p') || '').split('/');
const target = (pi && page.querySelector(`.item[data-route="${ps}/${pi}"]`)) || (ps && document.getElementById(ps));
if (target) target.scrollIntoView({ block: 'start' });
