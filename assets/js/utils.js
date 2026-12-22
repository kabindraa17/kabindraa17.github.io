// Small helpers shared by every module.

export const $ = id => document.getElementById(id);

export const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const range = n => Array.from({ length: n }, (_, i) => i);

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

export const scrollToEl = el => el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });

// Remove and re-add a class so its animation plays again.
export const replay = (el, cls) => {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
};
