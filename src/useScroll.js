import { onMounted, onUnmounted, ref } from 'vue';

// 0 → 1 as the element scrolls from `start` to `end` (fractions of viewport height)
export function useScroll(start = 0, end = 1) {
  const el = ref(null);
  const progress = ref(0);
  let rafId = 0;

  const update = () => {
    rafId = 0;
    if (!el.value) return;
    const r = el.value.getBoundingClientRect();
    const from = window.innerHeight * start;
    const span = from + r.height - window.innerHeight * end;
    progress.value = Math.min(1, Math.max(0, (from - r.top) / (span || 1)));
  };

  const schedule = () => {
    if (!rafId) rafId = window.requestAnimationFrame(update);
  };

  onMounted(() => {
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
  });

  onUnmounted(() => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  });

  return { el, progress };
}
