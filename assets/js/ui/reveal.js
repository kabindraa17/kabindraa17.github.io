// Fade elements with class "rv" in as they scroll into view.
// Run this last, after every section has rendered its own .rv elements.
import { reduce } from '../utils.js';

export function initReveal() {
  const items = [...document.querySelectorAll('.rv')];
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'));
    return;
  }
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      reveal.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(el => reveal.observe(el));
}
