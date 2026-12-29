import { createApp, createSSRApp } from 'vue';
import App from './App.vue';

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const reveal = {
  mounted(el, { value = 0 }) {
    // already on screen: leave the pre-rendered content visible
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal');
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      el.classList.add('in');
      return;
    }
    el.style.transitionDelay = `${value}ms`;
    el._io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in');
          el._io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' },
    );
    el._io.observe(el);
  },
  getSSRProps: () => ({}),
  unmounted: (el) => el._io?.disconnect(),
};

// hydrate pre-rendered HTML in production, plain mount in dev
export const buildApp = (prerendered) =>
  (prerendered ? createSSRApp : createApp)(App).directive('reveal', reveal);
