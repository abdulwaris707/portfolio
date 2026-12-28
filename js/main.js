import { projects, renderIndex, renderProjects } from './projects.js';
import { initSkills } from './skills.js';
import { initContact } from './contact.js';
import { initBill, initSearch } from './demos.js';

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const $ = (s) => document.querySelector(s);

/* The wall behind the headline, made from the same project screenshots. */
function initWall() {
  const col = (order, kind) => {
    const imgs = order
      .map((id) => `<img src="/projects/${id}/${kind}-small.webp" alt="" ${kind === 'phone' ? 'width="360" height="779"' : 'width="800" height="500"'} decoding="async">`)
      .join('');
    return `<div class="wall-col ${kind === 'phone' ? 'wall-col--phones' : ''}">${imgs.repeat(4)}</div>`; // four sets: one can scroll away and the rest still fill the wall
  };
  const inner = $('.wall-inner');
  inner.innerHTML = 
    col(['haven', 'dukaan', 'lumora', 'wessmaa', 'velora'], 'desktop') +
    col(['diyar', 'worklink', 'nexora', 'deepfeel', 'brightstar', 'wessmaa'], 'phone') +
    col(['deepfeel', 'nexora', 'worklink', 'diyar', 'brightstar'], 'desktop');
  // Show the wall once its pictures are ready, so it never appears with holes in it.
  const ready = Promise.allSettled([...inner.querySelectorAll('img')].map((i) => i.decode()));
  Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]).then(() => $('.wall').classList.add('is-ready'));
  if (calm) return;

  const hero = $('.hero');
  const at = { x: 0, y: 0 };
  const to = { x: 0, y: 0 };
  let raf = 0;
  const ease = () => {
    at.x += (to.x - at.x) * 0.07;
    at.y += (to.y - at.y) * 0.07;
    inner.style.setProperty('--mx', at.x.toFixed(3));
    inner.style.setProperty('--my', at.y.toFixed(3));
    raf = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.004 ? requestAnimationFrame(ease) : 0;
  };
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    to.x = (e.clientX / innerWidth) * 2 - 1;
    to.y = (e.clientY / innerHeight) * 2 - 1;
    raf ||= requestAnimationFrame(ease);
  });
  new IntersectionObserver(([e]) => {
    inner.querySelectorAll('.wall-col').forEach((c) => (c.style.animationPlayState = e.isIntersecting ? '' : 'paused'));
  }).observe(hero);
}

function splitWords(el) {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
  return [...el.children];
}

function initScroll() {
  const sheets = [...document.querySelectorAll('.sheet')];
  const pages = sheets.map((s) => s.querySelector('.sheet-page'));
  const systems = [...document.querySelectorAll('.system')];
  const lead = $('.clients-lead');
  const words = splitWords(lead);
  const contact = $('.contact');
  const closing = $('.contact h2');
  const nav = $('.nav');
  const dot = $('.nav-dot');
  const links = [...nav.querySelectorAll('a')];
  const targets = links.map((a) => $(a.hash));
  let current = null;
  let queued = false;

  function mark(i) {
    current = i;
    links.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    dot.style.width = i < 0 ? '0px' : `${links[i].offsetWidth}px`;
    if (i >= 0) dot.style.transform = `translateX(${links[i].offsetLeft}px)`;
  }

  function update(force) {
    queued = false;
    const vh = innerHeight;
    if (!calm) {
      const tops = sheets.map((s) => s.getBoundingClientRect().top);
      const boxes = systems.map((s) => s.offsetTop + s.offsetParent.getBoundingClientRect().top);
      const l = lead.getBoundingClientRect();
      const c = contact.getBoundingClientRect().top;
      pages.forEach((page, i) => {
        page.style.setProperty('--enter', clamp(1 - tops[i] / vh).toFixed(4));
        page.style.setProperty('--leave', (i < sheets.length - 1 ? clamp(1 - tops[i + 1] / vh) : 0).toFixed(4));
      });
      systems.forEach((s, i) => s.style.setProperty('--p', clamp((vh - boxes[i]) / (vh * 0.75)).toFixed(4)));
      const lit = clamp((vh * 0.85 - l.top) / (l.height + vh * 0.25)) * words.length;
      words.forEach((w, i) => w.classList.toggle('on', i < lit));
      closing.style.setProperty('--w', (62 + 24 * clamp((vh - c) / (vh * 0.8))).toFixed(1));
    }
    let i = -1;
    targets.forEach((t, k) => t.getBoundingClientRect().top < vh * 0.5 && (i = k));
    if (vh + scrollY >= document.documentElement.scrollHeight - 4) i = targets.length - 1;
    if (i !== current || force === true) mark(i);
  }
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => update(true));
  document.fonts.ready.then(() => update(true));
  update(true);

  const io = new IntersectionObserver(
    (items) =>
      items.forEach((it) => {
        if (it.isIntersecting) {
          it.target.classList.add('is-in');
          io.unobserve(it.target);
        }
      }),
    { rootMargin: '0px 0px -10% 0px' }
  );
  document.querySelectorAll('.job').forEach((n) => io.observe(n));
}

renderProjects($('#sheets'));
renderIndex($('#project-index'));
initSkills();

// Load every project picture just before the section arrives, so jumping to one never shows an empty frame.
new IntersectionObserver(
  ([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    document.querySelectorAll('.sheet img').forEach((i) => (i.loading = 'eager'));
  },
  { rootMargin: '50% 0px' }
).observe($('#work'));
initWall();
initBill();
initSearch();
initContact();
initScroll();
