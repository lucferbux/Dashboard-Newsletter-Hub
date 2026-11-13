// Renders the page from js/sections/index.js inside a PatternFly 6 page shell (masthead, grouped
// sidebar nav, main sections), and wires theme switching, the sidebar toggle, scroll-spy and reveals.
import sections from './sections/index.js';
import site from './data/site.js';
import { html, icon, button } from './components/ui.js';

const $ = (s, r = document) => r.querySelector(s);

/* ---------- Masthead ---------- */
// Appearance, as in the RHOAI dashboard and the OpenShift console: Felt is always on, plus a colour
// scheme and a contrast mode. index.html applies the same resolution before first paint.
const SCHEMES = [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']];
const CONTRASTS = [['system', 'System'], ['default', 'Default'], ['high-contrast', 'High contrast'], ['glass', 'Glass']];
const SCHEME_ICON = { system: 'auto-light-dark-mode', light: 'light-mode', dark: 'dark-mode' };
const media = (q) => { try { return window.matchMedia(q); } catch { return null; } };
const osDark = media('(prefers-color-scheme: dark)');
const osMoreContrast = media('(prefers-contrast: more)');
const osReduceTransparency = media('(prefers-reduced-transparency: reduce)');
const stored = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const appearance = { scheme: stored('mo-color-scheme') || 'system', contrast: stored('mo-contrast') || 'system' };
const pickGroup = (name, title, options) => html`
  <section class="pf-v6-c-menu__group">
    <h1 class="pf-v6-c-menu__group-title" id="ap-${name}-title">${title}</h1>
    <div class="pf-v6-c-menu__search"><div class="pf-v6-c-menu__search-input">
      <div class="pf-v6-c-toggle-group pf-m-compact" role="group" aria-labelledby="ap-${name}-title">
        ${options.map(([id, text]) => html`<div class="pf-v6-c-toggle-group__item"><button type="button" class="pf-v6-c-toggle-group__button" data-${name}="${id}"><span class="pf-v6-c-toggle-group__text">${text}</span></button></div>`)}
      </div>
    </div></div>
  </section>`;
$('#masthead').innerHTML = html`
  <div class="pf-v6-c-masthead__main">
    <span class="pf-v6-c-masthead__toggle">
      <button class="pf-v6-c-button pf-m-plain" type="button" aria-label="Toggle navigation" aria-expanded="true" id="nav-toggle"><span class="pf-v6-c-button__icon">${icon('menu-bars')}</span></button>
    </span>
    <div class="pf-v6-c-masthead__brand">
      <a class="pf-v6-c-masthead__logo mo-brand" href="#hero">
        <span class="mo-brand__mark">${icon('cubes')}</span>
        <span class="mo-brand__text"><span class="mo-brand__product">Red Hat OpenShift AI</span><span class="mo-brand__team">${site.team}</span></span>
      </a>
    </div>
  </div>
  <div class="pf-v6-c-masthead__content">
    <div class="pf-v6-c-toolbar pf-m-static"><div class="pf-v6-c-toolbar__content"><div class="pf-v6-c-toolbar__content-section" style="justify-content:flex-end;gap:8px;width:100%">
      <div class="mo-appearance" id="appearance">
        <button class="pf-v6-c-menu-toggle pf-m-plain" type="button" id="appearance-toggle" aria-haspopup="true" aria-expanded="false" title="Theme selection">
          <span class="pf-v6-c-menu-toggle__icon" id="appearance-icon"></span>
        </button>
        <div class="pf-v6-c-menu mo-appearance__menu" id="appearance-menu" hidden>
          <div class="pf-v6-c-menu__content">
            ${pickGroup('scheme', 'Color scheme', SCHEMES)}
            <hr class="pf-v6-c-divider">
            ${pickGroup('contrast', 'Contrast mode', CONTRASTS)}
          </div>
        </div>
      </div>
      ${button('GitHub', { href: site.links.github, variant: 'plain', ic: 'github', external: true })}
    </div></div></div>
  </div>`;

function applyAppearance() {
  const { scheme, contrast } = appearance;
  const root = document.documentElement.classList;
  const highContrast = contrast === 'high-contrast' || (contrast === 'system' && !!osMoreContrast?.matches);
  const glass = !highContrast && (contrast === 'glass' || (contrast === 'system' && !osReduceTransparency?.matches));
  root.add('pf-v6-theme-felt');
  root.toggle('pf-v6-theme-dark', scheme === 'dark' || (scheme === 'system' && !!osDark?.matches));
  root.toggle('pf-v6-theme-high-contrast', highContrast);
  root.toggle('pf-v6-theme-glass', glass);
  $('#appearance-icon').innerHTML = icon(SCHEME_ICON[scheme] || SCHEME_ICON.system);
  $('#appearance-toggle').setAttribute('aria-label', `Theme selection, current: ${scheme}`);
  document.querySelectorAll('#appearance-menu [data-scheme], #appearance-menu [data-contrast]').forEach((b) => {
    const on = (b.dataset.scheme ?? b.dataset.contrast) === (b.dataset.scheme ? scheme : contrast);
    b.classList.toggle('pf-m-selected', on);
    b.setAttribute('aria-pressed', String(on));
  });
}
function setMenuOpen(open) {
  $('#appearance-menu').hidden = !open;
  $('#appearance-toggle').setAttribute('aria-expanded', String(open));
  $('#appearance-toggle').classList.toggle('pf-m-expanded', open);
}
$('#appearance-toggle').addEventListener('click', () => setMenuOpen($('#appearance-menu').hidden));
$('#appearance-menu').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-scheme], button[data-contrast]');
  if (!b) return;
  const [key, value] = b.dataset.scheme ? ['scheme', b.dataset.scheme] : ['contrast', b.dataset.contrast];
  appearance[key] = value;
  try { localStorage.setItem(key === 'scheme' ? 'mo-color-scheme' : 'mo-contrast', value); } catch { /* private mode */ }
  applyAppearance();
});
document.addEventListener('click', (e) => { if (!e.target.closest('#appearance')) setMenuOpen(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#appearance-menu').hidden) { setMenuOpen(false); $('#appearance-toggle').focus(); } });
[osDark, osMoreContrast, osReduceTransparency].forEach((q) => q?.addEventListener('change', applyAppearance));
applyAppearance();

/* ---------- Sidebar nav (grouped, with icons — like the RHOAI nav) ---------- */
const groups = [...new Set(sections.map((s) => s.nav.group))];
$('#sidebar').innerHTML = html`<div class="pf-v6-c-page__sidebar-main"><div class="pf-v6-c-page__sidebar-body">
  <nav class="pf-v6-c-nav" aria-label="Sections">
    ${groups.map((g) => html`<section class="pf-v6-c-nav__section" aria-labelledby="nav-${g.replace(/\W+/g, '-')}">
      <h2 class="pf-v6-c-nav__section-title" id="nav-${g.replace(/\W+/g, '-')}">${g}</h2>
      <ul class="pf-v6-c-nav__list" role="list">
        ${sections.filter((s) => s.nav.group === g).map((s) => html`<li class="pf-v6-c-nav__item"><a href="#${s.id}" class="pf-v6-c-nav__link" data-nav="${s.id}">
          <span class="pf-v6-c-nav__link-icon">${icon(s.nav.icon)}</span><span class="pf-v6-c-nav__link-text">${s.nav.label}</span></a></li>`)}
      </ul></section>`)}
    <section class="pf-v6-c-nav__section" aria-labelledby="nav-hub">
      <h2 class="pf-v6-c-nav__section-title" id="nav-hub">Hub</h2>
      <ul class="pf-v6-c-nav__list" role="list">
        <li class="pf-v6-c-nav__item"><a href="dashboard/" class="pf-v6-c-nav__link"><span class="pf-v6-c-nav__link-icon">${icon('ai-experience')}</span><span class="pf-v6-c-nav__link-text">Product site</span></a></li>
        <li class="pf-v6-c-nav__item"><a href="newsletter/" class="pf-v6-c-nav__link"><span class="pf-v6-c-nav__link-icon">${icon('collection')}</span><span class="pf-v6-c-nav__link-text">Newsletters</span></a></li>
      </ul></section>
  </nav></div></div>`;

const sidebar = $('#sidebar');
const toggle = $('#nav-toggle');
const mobile = () => matchMedia('(max-width: 1199px)').matches;
function setNav(open) {
  sidebar.classList.toggle('pf-m-expanded', open);
  sidebar.classList.toggle('pf-m-collapsed', !open);
  toggle.setAttribute('aria-expanded', String(open));
}
setNav(!mobile());
matchMedia('(max-width: 1199px)').addEventListener('change', (e) => setNav(!e.matches));
toggle.addEventListener('click', () => setNav(!sidebar.classList.contains('pf-m-expanded')));
sidebar.addEventListener('click', (e) => { if (e.target.closest('a') && mobile()) setNav(false); });

/* ---------- Main: one PatternFly page section per data section, plus the footer ---------- */
$('#main').innerHTML = sections.map((s) => html`<section class="pf-v6-c-page__main-section mo-section" id="${s.id}" aria-label="${s.nav.label}">
    <div class="pf-v6-c-page__main-body"><div class="mo-wrap">${s.render()}</div></div></section>`).join('') + html`
  <section class="pf-v6-c-page__main-section mo-section"><div class="pf-v6-c-page__main-body"><div class="mo-wrap mo-footer">
    <div class="mo-brand"><span class="mo-brand__mark">${icon('cubes')}</span><span class="mo-brand__text"><span class="mo-brand__product">${site.team}</span><span class="mo-brand__team">${site.footerNote ?? 'Red Hat OpenShift AI'}</span></span></div>
    <nav aria-label="Footer">${site.footer.map((f) => html`<a href="${f.href}" target="_blank" rel="noopener">${f.label}</a>`)}</nav>
  </div></div></section>`;

sections.forEach((s) => { try { s.mount?.($('#' + s.id)); } catch (e) { console.error('mount failed:', s.id, e); } });

/* ---------- Scroll-spy for the nav ---------- */
const links = new Map([...document.querySelectorAll('[data-nav]')].map((a) => [a.dataset.nav, a]));
const spy = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e) => {
    links.forEach((a, id) => { const on = id === e.target.id; a.classList.toggle('pf-m-current', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  });
}, { rootMargin: '-35% 0px -60% 0px' });
sections.forEach((s) => spy.observe($('#' + s.id)));

/* ---------- Count numbers up the first time they are seen ---------- */
function countUp(scope) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  scope.querySelectorAll('[data-count]:not([data-counted])').forEach((n) => {
    n.dataset.counted = '1';
    const to = Number(n.dataset.count);
    const t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / 1200); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ---------- Reveal on scroll (progressive: content is visible if this never runs) ---------- */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveals = document.querySelectorAll('.mo-reveal');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('mo-in'); countUp(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -5% 0px' });
  reveals.forEach((r) => {
    if (r.getBoundingClientRect().top < innerHeight) r.classList.add('mo-in');
    io.observe(r);
  });
  document.documentElement.classList.add('mo-reveal-ready');
  // Safety net: never leave anything hidden (fast scrolls, screenshots, printing).
  setTimeout(() => reveals.forEach((r) => r.classList.add('mo-in')), 4000);
}
