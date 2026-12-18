// One page: the gallery across the top, the welcome and About, then each section's handwritten
// title over a short listing of its entries.
import { PROFILE, SECTIONS, GALLERY } from './content.js';

const page = document.getElementById('page');
// Handwritten titles (img/titles/*.png, black ink on transparent). Each is drawn as a mask
// filled with the text colour, so it takes the ink colour like ordinary text.
const TITLES = { name: [871, 197], about: [339, 104], research: [458, 122], experience: [516, 139], teaching: [1290, 165], fun: [868, 146], blog: [1072, 165] };
const hand = (key, text, scale) => {
  const [w, h] = TITLES[key];
  return `<span class="hw" role="img" aria-label="${text}" style="--src: url(img/titles/${key}.png); width: ${Math.round(w * scale)}px; height: ${Math.round(h * scale)}px"></span>`;
};
const external = (href) => /^(https?:|mailto:)/.test(href);
const ARROW = '<svg class="arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3.5 8.5l5-5M4 3.5h4.5V8"/></svg>';
const link = (label, href) => external(href)
  ? `<a href="${href}"${href.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${label}${ARROW}</a>`
  : `<a href="${href}">${label}</a>`;
const linkRow = (links) => links.length ? `<p class="links">${links.map(({ label, href }) => link(label, href)).join('')}</p>` : '';
const sectionTitle = (s) => TITLES[s.id] ? hand(s.id, s.title, Math.min(0.26, 250 / TITLES[s.id][0])) : s.title;
const name = (it) => `${it.title}${it.tagline ? `<span class="entry-tag">: ${it.tagline}</span>` : ''}`;
const ABOUT = SECTIONS.find((s) => s.id === 'about');

// An entry: title, authors, venue line, links. Roles also show their write-up; papers stop at the links.
// Only the image grid opens on a click.
function entry(s, it) {
  if (it.collapsed) return `
    <details class="entry fold" data-route="${s.id}/${it.id}">
      <summary class="entry-title">${name(it)}</summary>
      <div class="fold-body">${it.page.body}</div>
    </details>`;
  const p = it.page || {};
  return `
    <article class="entry" data-route="${s.id}/${it.id}">
      <div>
        <h3 class="entry-title">${name(it)}</h3>
        ${it.authors ? `<p class="entry-line">${it.authors}${it.authors.includes('*') ? ' (* Denotes equal contribution, in no particular order)' : ''}</p>` : ''}
        ${it.summary ? `<p class="entry-line">${it.summary}</p>` : p.meta ? `<p class="entry-line">${p.meta}</p>` : ''}
        ${linkRow(p.pills || [])}
        ${p.body && !it.authors ? `<div class="body">${p.body}</div>` : ''}
      </div>
    </article>`;
}

function section(s) {
  return `
    <section class="section" id="${s.id}">
      <h2 class="section-head">${sectionTitle(s)}</h2>
      <div>
        ${s.intro ? `<p class="lede">${s.intro}</p>` : ''}
        ${s.items.length ? s.items.map((it) => entry(s, it)).join('') : `<p class="empty">${s.empty || 'Nothing here yet.'}</p>`}
      </div>
    </section>`;
}

page.innerHTML = `
  <figure class="gallery"><img alt="" /><figcaption></figcaption></figure>
  <header>
    <div class="masthead">
      <h1 class="name">${hand('name', PROFILE.name, 0.3)}</h1>
      <div class="hello" aria-hidden="true"><img class="globe" src="img/globe.png" alt="" width="44" height="44" /><img class="einstein" src="img/einstein.png" alt="" height="48" /></div>
    </div>
    <div>
      <div class="intro">${PROFILE.intro.map((l) => `<p>${l}</p>`).join(' ')}</div>
      <div class="body">${ABOUT.page.body}</div>
      ${linkRow(ABOUT.page.pills)}
    </div>
  </header>
  ${SECTIONS.filter((s) => s !== ABOUT && !s.hidden).map(section).join('')}`;

// the banner: flick through the gallery, holding still while hovered. Each image is fetched
// ahead of its turn, and the flicker only moves on to images that have finished loading.
{
  const fig = page.querySelector('.gallery'), cap = fig.querySelector('figcaption');
  let img = fig.querySelector('img');
  const slow = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // each image keeps its own element, so its src and framing swap in together
  const frames = GALLERY.map(([key, caption, y = 50]) => {
    const el = new Image();
    el.src = `img/gallery/${key}.jpg`; el.alt = caption; el.style.objectPosition = `50% ${y}%`;
    return el;
  });
  const ready = [];
  let i = 0, held = false, busy = false;
  // wait until the frame is decoded (a background tab drops decoded images) before swapping it in
  const show = (n) => {
    busy = true;
    frames[n].decode().then(() => {
      i = n; img.replaceWith(frames[n]); img = frames[n]; cap.textContent = GALLERY[n][1];
    }, () => { ready[n] = false; }).finally(() => { busy = false; });
  };
  frames.forEach((el, n) => {
    el.onload = () => { ready[n] = true; if (n === 0) show(0); };
  });
  fig.addEventListener('mouseenter', () => { held = true; });
  fig.addEventListener('mouseleave', () => { held = false; });
  setInterval(() => {
    if (held || busy || document.hidden) return;
    for (let step = 1; step <= GALLERY.length; step++) {
      const n = (i + step) % GALLERY.length;
      if (ready[n]) { show(n); return; }
    }
  }, slow ? 4000 : 300);
}

// ?p=section scrolls to that section; ?p=section/item to that entry
const [ps, pi] = (new URLSearchParams(location.search).get('p') || '').split('/');
const target = (pi && page.querySelector(`.entry[data-route="${ps}/${pi}"]`)) || (ps && document.getElementById(ps));
if (target) {
  if (target.tagName === 'DETAILS') target.open = true;
  target.scrollIntoView({ block: 'start' });
}
// opening the image grid glides it into view
page.addEventListener('toggle', (e) => {
  if (!e.target.open || !e.target.matches('details.fold')) return;
  const slow = matchMedia('(prefers-reduced-motion: reduce)').matches;
  e.target.scrollIntoView({ behavior: slow ? 'auto' : 'smooth', block: 'start' });
}, true);
