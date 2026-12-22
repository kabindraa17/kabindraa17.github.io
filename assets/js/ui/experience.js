// Fills the "What I build" tiles and the payment gateway list.
import { CAPABILITIES, GATEWAYS } from '../data/experience.js';
import { $, esc } from '../utils.js';

export function initExperience() {
  $('caps').innerHTML = CAPABILITIES.map((c, i) => `
    <li class="rv" style="--i:${i % 4}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${c.icon}</svg>
      <div><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div>
    </li>`).join('');

  $('gateways').innerHTML = GATEWAYS.map((g, i) => `
    <li style="--i:${i}"><b>${esc(g.name)}</b><span>${esc(g.how)}</span></li>`).join('');
}
