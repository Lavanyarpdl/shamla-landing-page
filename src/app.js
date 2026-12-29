import { createApp, createSSRApp } from 'vue';
import App from './App.vue';

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const delays = new WeakMap();
let sharedObserver = null;

function getObserver() {
  if (sharedObserver) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      const vh = window.innerHeight;
      for (const entry of entries) {
        const el = entry.target;
        const alreadyHidden = el.classList.contains('reveal');
        if (entry.isIntersecting) {
          if (alreadyHidden) el.classList.add('in');
          sharedObserver.unobserve(el);
          continue;
        }
        if (!alreadyHidden) {
          if (entry.boundingClientRect.top < vh) {
            // Already above the fold on initial load — leave pre-rendered content visible
            sharedObserver.unobserve(el);
          } else {
            const delay = delays.get(el) || 0;
            if (delay) el.style.transitionDelay = `${delay}ms`;
            el.classList.add('reveal');
          }
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' },
  );
  return sharedObserver;
}

const reveal = {
  mounted(el, { value = 0 }) {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') return;
    delays.set(el, value);
    getObserver().observe(el);
  },
  getSSRProps: () => ({}),
  unmounted: (el) => {
    delays.delete(el);
    sharedObserver?.unobserve(el);
  },
};

// hydrate pre-rendered HTML in production, plain mount in dev
export const buildApp = (prerendered) =>
  (prerendered ? createSSRApp : createApp)(App).directive('reveal', reveal);
