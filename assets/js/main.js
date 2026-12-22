// Entry point. Each module owns one part of the page; content lives in data/.
import { PROJECTS } from './data/projects.js';
import { $ } from './utils.js';
import { initHero, sprinkleStars } from './ui/hero.js';
import { initNav } from './ui/nav.js';
import { initExperience } from './ui/experience.js';
import { initProjects } from './ui/projects.js';
import { initDialog } from './ui/dialog.js';
import { initSkills } from './ui/skills.js';
import { initContact } from './ui/contact.js';
import { initReveal } from './ui/reveal.js';

initHero();
initNav();
initExperience();
initProjects();
initDialog();
initSkills();
initContact();
sprinkleStars($('stars2'), 40, 90);
$('year').textContent = new Date().getFullYear();

// Reveal runs last so it sees the elements the sections above rendered.
initReveal();

// Markdown export (claude.ai preview) hands over every project, whatever the filter.
addEventListener('claude:export', e => e.detail.setRows('#grid', PROJECTS.map(p => ({
  Project: p.name, Platform: p.label, Summary: p.line, Status: p.status,
  Highlights: p.points.join('; '), Stack: p.stack.join(', '),
  Links: p.links.map(l => l.href).join(' ')
}))));
