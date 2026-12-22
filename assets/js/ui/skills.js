// Skills grid. Clicking a skill filters the projects, or jumps to the
// experience card when the skill was used only at work.
import { SKILLS } from '../data/skills.js';
import { PROJECTS } from '../data/projects.js';
import { EXPERIENCE } from '../data/experience.js';
import { $, esc, scrollToEl, replay } from '../utils.js';
import { bySkill } from './projects.js';

const lookup = id => PROJECTS.find(p => p.id === id) || EXPERIENCE[id];

export function initSkills() {
  const list = $('skill-list');

  list.innerHTML = SKILLS.map((g, gi) => `
    <div class="group rv" style="--i:${gi}">
      <h3><svg viewBox="0 0 24 24" aria-hidden="true">${g.icon}</svg>${esc(g.group)}</h3>
      ${g.items.map(([name, ids], ii) => `
        <button class="sk" type="button" data-g="${gi}" data-k="${ii}">
          <b>${esc(name)}</b>
          <span class="uses">${ids.map(id => {
            const x = lookup(id);
            return `<span style="--c:${x.dot}">${esc(x.name)}</span>`;
          }).join('')}</span>
        </button>`).join('')}
    </div>`).join('');

  list.addEventListener('click', e => {
    const b = e.target.closest('.sk');
    if (!b) return;
    const [name, ids] = SKILLS[b.dataset.g].items[b.dataset.k];
    const projects = ids.filter(id => PROJECTS.some(p => p.id === id));

    if (projects.length) {
      bySkill(name, projects);
      scrollToEl($('work'));
      return;
    }
    // Only used at work: point at that experience card.
    const card = $(EXPERIENCE[ids[0]]?.card);
    if (!card) return;
    scrollToEl(card);
    replay(card, 'flash');
  });
}
