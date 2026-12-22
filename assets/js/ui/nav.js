// Header and scrolling: mobile menu, active-section pill, reading progress,
// back-to-top button and the hills' scroll parallax.
import { $, reduce } from '../utils.js';

const SECTIONS = ['home', 'experience', 'work', 'skills', 'about', 'contact'];

function mobileMenu() {
  const menu = $('menu');
  const nav = $('nav');
  const set = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menu.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); menu.focus(); }
  });
}

function sectionSpy() {
  const nav = $('nav');
  const pill = $('pill');
  const links = [...nav.querySelectorAll('a')];

  const movePill = a => {
    if (!a || a.classList.contains('cta')) { pill.style.opacity = 0; return; }
    pill.style.left = `${a.offsetLeft}px`;
    pill.style.width = `${a.offsetWidth}px`;
    pill.style.opacity = 1;
  };

  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      let active = null;
      links.forEach(a => {
        const on = a.getAttribute('href') === `#${en.target.id}`;
        a.classList.toggle('on', on);
        if (on) active = a;
      });
      movePill(active);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  SECTIONS.forEach(id => { const el = $(id); if (el) spy.observe(el); });
  addEventListener('resize', () => movePill(nav.querySelector('a.on')));
}

function scrollEffects() {
  const hills = [...document.querySelectorAll('.hills svg[data-depth]')];
  const prog = $('prog');
  const totop = $('totop');
  let ticking = false;

  const update = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    totop.classList.toggle('show', y > 700);
    if (!reduce && y < innerHeight * 1.2) {
      hills.forEach(h => { h.style.transform = `translateY(${y * h.dataset.depth}px)`; });
    }
    ticking = false;
  };

  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
}

export function initNav() {
  mobileMenu();
  sectionSpy();
  scrollEffects();
}
