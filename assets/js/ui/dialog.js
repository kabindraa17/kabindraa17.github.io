// The project details dialog, with previous and next buttons and arrow keys.
import { PROJECTS } from '../data/projects.js';
import { $, esc } from '../utils.js';
import { tile } from './art.js';
import { visibleIds } from './projects.js';

let current = null;
let opener = null;

const render = (id, dir = 0) => {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  current = id;
  const body = $('d-body');
  body.innerHTML = `
    ${tile(p, true)}
    <div class="inner">
      <h3 id="d-name">${esc(p.name)}</h3>
      <p class="status">${esc(p.status)}</p>
      <p>${esc(p.line)}</p>
      <h4>Highlights</h4>
      <ul class="points">${p.points.map((t, i) => `<li style="--i:${i}">${esc(t)}</li>`).join('')}</ul>
      <h4>Built with</h4>
      <ul class="tags">${p.stack.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      ${p.links.length ? `<div class="links">${p.links.map(l =>
        `<a class="btn solid" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.text)} <span class="arr" aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
    </div>`;
  const list = visibleIds();
  $('d-pos').textContent = `${list.indexOf(id) + 1} of ${list.length}`;
  body.style.setProperty('--dx', `${dir * 30}px`);
  body.classList.remove('swap');
  void body.offsetWidth;
  if (dir) body.classList.add('swap');
};

const step = d => {
  const list = visibleIds();
  const i = (list.indexOf(current) + d + list.length) % list.length;
  render(list[i], d);
};

export function initDialog() {
  const dlg = $('detail');

  $('grid').addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card) return;
    opener = card.querySelector('button[data-id]');
    render(card.dataset.id);
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    dlg.scrollTop = 0;
  });

  $('prev').addEventListener('click', () => step(-1));
  $('next').addEventListener('click', () => step(1));
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => opener?.focus());
}
