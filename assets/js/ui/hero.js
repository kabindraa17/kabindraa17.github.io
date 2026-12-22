// Everything that moves in the hero: stars, typing roles, the demo player,
// the live restaurant floor, pointer parallax, and the tool strip below.
import { ROLES, TOOLS } from '../data/site.js';
import { $, esc, range, reduce, finePointer } from '../utils.js';

// Twinkling stars at random positions. maxY: how far down they go, in %.
export function sprinkleStars(el, count, maxY) {
  if (!el) return;
  el.innerHTML = range(count).map(() => {
    const size = (Math.random() * 2 + 1).toFixed(1);
    const left = (Math.random() * 100).toFixed(2);
    const top = (Math.random() * maxY).toFixed(2);
    const dur = (Math.random() * 3 + 2).toFixed(1);
    const delay = (Math.random() * -5).toFixed(1);
    return `<i style="left:${left}%;top:${top}%;--s:${size}px;--t:${dur}s;--dl:${delay}s"></i>`;
  }).join('');
}

function typeRoles() {
  const el = $('rot');
  let i = 0;
  if (reduce) {
    setInterval(() => { i = (i + 1) % ROLES.length; el.textContent = ROLES[i]; }, 2800);
    return;
  }
  const type = (word, n = 0) => {
    el.textContent = word.slice(0, n);
    if (n < word.length) setTimeout(() => type(word, n + 1), 55);
    else setTimeout(() => erase(word, word.length), 1900);
  };
  const erase = (word, n) => {
    el.textContent = word.slice(0, n);
    if (n > 0) setTimeout(() => erase(word, n - 1), 28);
    else { i = (i + 1) % ROLES.length; setTimeout(() => type(ROLES[i]), 250); }
  };
  setTimeout(() => erase(ROLES[0], ROLES[0].length), 2600);
}

// The podcast player on the phone. The play button really toggles it.
function demoPlayer() {
  const phone = document.querySelector('.phone');
  const play = $('play');
  const total = 2572;
  let cur = 1122;
  let playing = !reduce;

  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const paint = () => {
    $('seek').style.setProperty('--p', `${(cur / total) * 100}%`);
    $('t-now').textContent = fmt(cur);
    $('t-left').textContent = `-${fmt(total - cur)}`;
  };
  const setPlaying = on => {
    playing = on;
    phone.classList.toggle('paused', !on);
    play.setAttribute('aria-pressed', String(on));
    play.setAttribute('aria-label', on ? 'Pause the demo player' : 'Play the demo player');
  };

  play.addEventListener('click', () => setPlaying(!playing));
  setPlaying(playing);
  paint();
  setInterval(() => {
    if (!playing || document.hidden) return;
    cur = cur >= total ? 0 : cur + 1;
    paint();
  }, 1000);
}

// Tables on the tablet move through free → seated → fired → ready.
function liveFloor() {
  if (reduce) return;
  const tables = [...$('tables').children];
  const cycle = ['', 's', 'o', 'r'];
  setInterval(() => {
    if (document.hidden) return;
    const t = tables[Math.floor(Math.random() * tables.length)];
    const now = cycle.find(c => c && t.classList.contains(c)) || '';
    t.className = cycle[(cycle.indexOf(now) + 1) % cycle.length];
    t.classList.add('bump');
    setTimeout(() => t.classList.remove('bump'), 450);
  }, 1400);
}

// Devices drift with the pointer.
function pointerParallax() {
  if (!finePointer || reduce) return;
  const art = $('art');
  const hero = $('home');
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    art.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * 2);
    art.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * 2);
  });
  hero.addEventListener('pointerleave', () => {
    art.style.setProperty('--mx', 0);
    art.style.setProperty('--my', 0);
  });
}

function toolStrip() {
  const dots = ['#d1123a', '#2457c5', '#0e6f86', '#ff5a73'];
  const items = TOOLS.map((t, i) => `<li style="--c:${dots[i % dots.length]}">${esc(t)}</li>`).join('');
  // A second, hidden copy makes the loop seamless.
  $('track').innerHTML = items + (reduce ? '' : items.replace(/<li /g, '<li aria-hidden="true" '));
}

export function initHero() {
  sprinkleStars($('stars'), 70, 70);
  typeRoles();
  demoPlayer();
  liveFloor();
  pointerParallax();
  toolStrip();
}
