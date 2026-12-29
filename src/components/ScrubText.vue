<script setup>
// Words light up as the reader scrolls, as in the ShamlaTech Story section
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useScroll } from '../useScroll';

const props = defineProps({ text: { type: String, required: true }, tag: { type: String, default: 'p' }, fromTop: Boolean, dim: { type: Number, default: 0.16 } });
const words = computed(() => props.text.split(' '));
const { el, progress: inView } = useScroll(0.9, 0.55, !props.fromTop);
// text already on screen at load is driven by how far the page has scrolled
const scrolled = ref(0);
let rafId = 0;
const updateScroll = () => {
  rafId = 0;
  const next = Math.min(1, window.scrollY / (window.innerHeight * 0.45));
  if (next !== scrolled.value) scrolled.value = next;
};
const onScroll = () => {
  if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
};
onMounted(() => {
  if (props.fromTop) {
    if (window.scrollY > 0) updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
});
onUnmounted(() => {
  if (rafId) window.cancelAnimationFrame(rafId);
  window.removeEventListener('scroll', onScroll);
});
const lit = (i) => {
  const p = props.fromTop ? scrolled.value : inView.value;
  if (!props.fromTop && !p) return true;
  return i / words.value.length < p;
};
</script>
<template>
  <component :is="tag" ref="el">
    <span v-for="(w, i) in words" :key="i" class="scrub" :style="{ opacity: lit(i) ? 1 : dim }">{{ w + ' ' }}</span>
  </component>
</template>
<style>
.scrub { transition: opacity .3s; }
@media (prefers-reduced-motion: reduce) { .scrub { opacity: 1 !important; } }
</style>
