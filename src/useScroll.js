import { onMounted, onUnmounted, ref } from 'vue';
// 0 → 1 as the element scrolls from `start` to `end` (fractions of viewport height)
export function useScroll(start = 0, end = 1) {
  const el = ref(null);
  const progress = ref(0);
  const update = () => {
    const r = el.value.getBoundingClientRect();
    const from = innerHeight * start;
    const span = from + r.height - innerHeight * end;
    progress.value = Math.min(1, Math.max(0, (from - r.top) / (span || 1)));
  };
  onMounted(() => { update(); addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); });
  onUnmounted(() => { removeEventListener('scroll', update); removeEventListener('resize', update); });
  return { el, progress };
}
