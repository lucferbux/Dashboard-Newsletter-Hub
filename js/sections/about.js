import areas from '../data/areas.js';
import site from '../data/site.js';
import { html, card, iconTile, sectionHeader, jiraLinks, label } from '../components/ui.js';

// Areas are grouped by team (site.teams); each group is a 3-up bento (span 2 of 6 columns).
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const tile = (a, i) => card({
  secondary: true,
  cls: 'mo-reveal',
  attrs: `style="--span:2;--i:${i}"`,
  header: iconTile(a.icon),
  body: html`<h3 class="mo-tile-title">${a.title}</h3><p class="mo-card-desc">${a.summary}</p>
    ${a.points?.length ? html`<ul class="mo-points">${a.points.map((p) => html`<li>${p}</li>`)}</ul>` : ''}`,
  footer: a.jira?.length ? jiraLinks(a.jira) : '',
});

export default {
  id: 'about',
  nav: { group: 'Overview', label: 'What we own', icon: 'cubes' },
  render() {
    const teams = site.teams ?? [{ id: undefined }];
    return html`${sectionHeader({ eyebrow: 'What we own', title: `Two teams, ${WORDS[areas.length] ?? areas.length} areas, one platform.`, description: 'The platform engineering teams inside the Red Hat AI dashboard: the architecture, runtime and engineering system every feature team builds and ships on.' })}
      ${teams.map((t) => {
        const list = areas.filter((a) => a.team === t.id);
        return html`<div class="mo-subhead mo-row" style="margin-top:28px">${t.name ? html`${label(t.name, { color: 'blue' })} <span>${t.focus}</span>` : ''}</div>
          ${t.description ? html`<p class="mo-card-desc" style="margin:0 0 14px;max-width:80ch">${t.description}</p>` : ''}
          <div class="mo-bento">${list.map(tile)}</div>`;
      })}`;
  },
};
