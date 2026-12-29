import './styles.css';
import { buildApp } from './app';

const root = document.getElementById('root');
const prerendered = root.hasChildNodes();

if (!prerendered) {
  buildApp(false).mount(root);
} else {
  let hydrated = false;
  let idleHandle = 0;
  const events = ['pointerdown', 'keydown', 'focusin', 'touchstart', 'scroll'];

  const cleanup = () => {
    for (const ev of events) window.removeEventListener(ev, hydrate, true);
    if (idleHandle) {
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleHandle);
      else window.clearTimeout(idleHandle);
      idleHandle = 0;
    }
  };

  const hydrate = () => {
    if (hydrated) return;
    hydrated = true;
    cleanup();
    buildApp(true).mount(root);
  };

  // Hydrate immediately on first user interaction so clicks/taps are never missed
  for (const ev of events) window.addEventListener(ev, hydrate, { capture: true, passive: true });

  // Otherwise yield until after initial paint / idle to keep Total Blocking Time low
  if (typeof window.requestIdleCallback === 'function') {
    idleHandle = window.requestIdleCallback(hydrate, { timeout: 600 });
  } else {
    idleHandle = window.setTimeout(hydrate, 50);
  }
}
