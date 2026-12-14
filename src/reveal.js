import { useEffect } from 'react';
import { reducedMotion } from './lib.js';

/* [selector, animation]. data-attributes use hote hain taaki React re-render inhe mitaye nahi. */
const RULES = [
  ['.specs > div', 'up'],
  ['.core', 'left'], ['.about-copy > *', 'right'],
  ['#features h2', 'up'], ['.bento > .card', 'flip'],
  ['#how h2, #how .sub', 'up'], ['.chain > li', 'zoom'],
  ['#technology .split > div:first-child > h2, #technology .lead', 'left'], ['.tech-list > li', 'left'], ['.stack', 'zoom'],
  ['#dashboard h2, #dashboard .lead', 'up'], ['.screen-wrap', 'zoom'], ['.points > li', 'zoom'],
  ['.vision .wrap > *', 'up'],
  ['#faq h2', 'up'], ['#faq details', 'right'],
  ['.cta-logo', 'zoom'], ['.cta h2, .cta .lead, .cta .actions', 'up'],
  ['.foot > *, .legal > p', 'up'],
];

export function useReveal() {
  useEffect(() => {
    if (reducedMotion()) return;
    const items = [];
    for (const [selector, type] of RULES) {
      document.querySelectorAll(selector).forEach((el) => {
        const index = [...el.parentElement.children].indexOf(el);
        el.style.setProperty('--d', `${Math.min(index, 7) * 90}ms`);
        el.setAttribute('data-rv', type);
        items.push(el);
      });
    }
    const show = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && e.target.setAttribute('data-in', '')), { threshold: 0.12 });
    // Screen se poora bahar jaane par reset, taaki dobara scroll par animation chale
    const hide = new IntersectionObserver((list) => list.forEach((e) => !e.isIntersecting && e.target.removeAttribute('data-in')), { rootMargin: '120px' });
    items.forEach((el) => { show.observe(el); hide.observe(el); });
    return () => { show.disconnect(); hide.disconnect(); items.forEach((el) => { el.removeAttribute('data-rv'); el.removeAttribute('data-in'); }); };
  }, []);
}
