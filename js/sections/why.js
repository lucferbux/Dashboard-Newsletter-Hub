import why from '../data/why.js';
import { html, card, iconTile, sectionHeader, button } from '../components/ui.js';

export default {
  id: 'why',
  nav: { group: 'Overview', label: 'Why a platform', icon: 'insight' },
  render() {
    const d = why.direction;
    return html`${sectionHeader({ eyebrow: 'Why a platform', title: 'Every problem got an answer in the architecture.', description: why.intro })}
      <div class="mo-grid mo-grid--4">${why.items.map((x, i) => card({ secondary: true, cls: 'mo-reveal', attrs: `style="--i:${i}"`,
        header: iconTile(x.icon),
        body: html`<p class="mo-eyebrow" style="margin:14px 0 0">Problem</p><p class="mo-card-desc" style="margin:2px 0 0">${x.problem}</p>
          <h3 class="mo-tile-title mo-tile-title--lg">${x.answer}</h3><p class="mo-card-desc">${x.description}</p>` }))}</div>
      ${d ? card({ cls: 'mo-reveal', attrs: 'style="margin-top:16px"',
        body: html`<p class="mo-eyebrow" style="margin:0">${d.eyebrow}</p><h3 class="mo-tile-title mo-tile-title--lg" style="margin-top:6px">${d.title}</h3>
          <p class="mo-card-desc" style="max-width:80ch">${d.description}</p>
          <div class="mo-grid mo-grid--3" style="margin-top:14px">${d.evidence.map((e) => html`<div class="mo-row" style="flex-wrap:nowrap;align-items:flex-start">${iconTile(e.icon, { size: 'sm' })}<div><strong>${e.title}</strong><div class="mo-card-desc">${e.description}</div></div></div>`)}</div>
          ${d.cta ? html`<div style="margin-top:16px">${button(d.cta.label, { href: d.cta.href, variant: 'secondary' })}</div>` : ''}` }) : ''}`;
  },
};
