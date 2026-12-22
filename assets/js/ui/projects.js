// Project cards, the filter chips, and the pointer tilt on each card.
import { PROJECTS } from '../data/projects.js';
import { $, esc, reduce, finePointer } from '../utils.js';
import { tile } from './art.js';

let visible = PROJECTS.map(p => p.id);
let cards = [];
let chips = [];

// Ids of the cards showing right now, in order. The dialog pages through these.
export const visibleIds = () => (visible.length ? visible : PROJECTS.map(p => p.id));

const show = ids => {
  visible = ids;
  let n = 0;
  cards.forEach(c => {
    const on = ids.includes(c.dataset.id);
    c.hidden = !on;
    c.classList.remove('enter');
    if (on) {
      c.classList.add('in');
      c.style.setProperty('--n', n++);
      void c.offsetWidth;
      if (!reduce) c.classList.add('enter');
    }
  });
  $('count').textContent = `${n} ${n === 1 ? 'project' : 'projects'}`;
};

export const byKind = kind => {
  chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.f === kind)));
  $('skill-chip').hidden = true;
  show(PROJECTS.filter(p => kind === 'all' || p.kind === kind).map(p => p.id));
};

// Show only the projects that use one skill, with a chip to clear it.
export const bySkill = (name, ids) => {
  const chip = $('skill-chip');
  chips.forEach(c => c.setAttribute('aria-pressed', 'false'));
  chip.hidden = false;
  chip.textContent = `${name} ×`;
  chip.setAttribute('aria-label', `Showing projects using ${name}. Clear filter`);
  show(ids);
};

const tilt = card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.classList.add('tilting');
    card.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
    card.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
    card.style.setProperty('--gx', `${x * 100}%`);
    card.style.setProperty('--gy', `${y * 100}%`);
  });
  card.addEventListener('pointerleave', () => {
    card.classList.remove('tilting');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });
};

export function initProjects() {
  const grid = $('grid');
  grid.innerHTML = PROJECTS.map(p => `
    <article class="card rv" data-kind="${p.kind}" data-id="${p.id}">
      <div class="glare"></div>
      ${tile(p)}
      <div class="card-body">
        <h3><button type="button" data-id="${p.id}" aria-haspopup="dialog">${esc(p.name)}</button></h3>
        <p>${esc(p.line)}</p>
        <ul class="tags">${p.stack.slice(0, 4).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <span class="more" aria-hidden="true">View details <i>→</i></span>
      </div>
    </article>`).join('');

  cards = [...grid.querySelectorAll('.card')];
  cards.forEach((c, i) => c.style.setProperty('--i', i % 3));
  chips = [...document.querySelectorAll('.chip[data-f]')];

  chips.forEach(c => c.addEventListener('click', () => byKind(c.dataset.f)));
  $('skill-chip').addEventListener('click', () => { byKind('all'); chips[0].focus(); });
  $('count').textContent = `${PROJECTS.length} projects`;

  if (finePointer && !reduce) cards.forEach(tilt);
}
