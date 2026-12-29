<script setup>
import { ref, watch } from 'vue';
import { menu } from '../menu';

const props = defineProps({ open: Boolean });
defineEmits(['close']);
const root = ref(null);
const items = [{ label: 'Home', href: '#top' }, ...menu, { label: 'Contact Us', href: '#contact' }];
const links = (item) => [{ label: `All ${item.label}`, href: item.all }, ...item.groups.flatMap((g) => g.links)];

watch(() => props.open, (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : '';
  if (!isOpen) root.value.querySelectorAll('details[open]').forEach((d) => (d.open = false));
});
</script>
<template>
  <div id="mobile-menu" ref="root" class="drawer" :class="{ open }">
    <nav aria-label="Mobile">
      <ul>
        <li v-for="(item, i) in items" :key="item.label" :style="{ '--i': i }">
          <a v-if="item.href" class="row" :href="item.href" @click="$emit('close')">
            <span class="n" aria-hidden="true">{{ String(i).padStart(2, '0') }}</span>{{ item.label }}
          </a>
          <details v-else>
            <summary class="row">
              <span class="n" aria-hidden="true">{{ String(i).padStart(2, '0') }}</span>{{ item.label }}
              <span class="plus" aria-hidden="true"></span>
            </summary>
            <ul class="sub">
              <li v-for="l in links(item)" :key="l.label"><a :href="l.href" @click="$emit('close')">{{ l.label }}</a></li>
            </ul>
          </details>
        </li>
      </ul>
      <a class="cta" href="#contact" @click="$emit('close')">Let's Talk →</a>
    </nav>
  </div>
</template>
<style scoped>
.drawer { position: absolute; top: 72px; left: 0; right: 0; height: calc(100vh - 72px); height: calc(100dvh - 72px); overflow-y: auto; overscroll-behavior: contain; padding: 1.5rem 20px 2.5rem; background: radial-gradient(90% 50% at 100% 0, #174bff2e, transparent 60%), #05070f; visibility: hidden; clip-path: inset(0 0 100% 0); transition: clip-path .64s cubic-bezier(.65, 0, .35, 1), visibility 0s .64s; }
.drawer.open { visibility: visible; clip-path: inset(0); transition-delay: 0s; }
nav > ul { border-top: 1px solid #ffffff14; }
nav > ul > li { position: relative; border-bottom: 1px solid #ffffff14; opacity: 0; translate: 0 12px; transition: opacity .32s, translate .64s cubic-bezier(.22, 1, .36, 1); }
.open nav > ul > li { opacity: 1; translate: none; transition-delay: calc(.12s + var(--i) * 35ms); }
.row { display: flex; align-items: center; gap: .9rem; padding: 1rem .75rem; font-size: clamp(1.375rem, 1.1rem + 1.6vw, 2rem); font-weight: 500; line-height: 1.1; letter-spacing: -.025em; list-style: none; cursor: pointer; }
.row::-webkit-details-marker { display: none; }
.n { flex: none; width: 1.75rem; font: 500 .75rem/1 var(--mono, monospace); color: #7d8496; }
.plus { position: relative; width: 1rem; height: 1rem; margin-left: auto; }
.plus::before, .plus::after { content: ''; position: absolute; inset: 50% 0 auto; height: 1.5px; background: currentColor; transition: transform .32s; }
.plus::after { transform: rotate(90deg); }
details[open] { background: linear-gradient(180deg, #174bff2e, #174bff0f); box-shadow: inset 0 2px 0 #3d5afe; }
details[open] .plus::after { transform: none; }
details[open] :is(.n, .plus) { color: #7c96ff; }
.sub { display: grid; padding: 0 .75rem 1.25rem 3.4rem; }
.sub a { display: block; padding: .6rem 0; color: #c4d2ff; }
.cta { display: inline-flex; min-height: 3.25rem; align-items: center; margin-top: 2rem; padding: 0 1.6rem; border-radius: 99px; background: #1239dd; font-weight: 500; }
@media (min-width: 40rem) { .sub { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1101px) { .drawer { display: none; } }
@media (prefers-reduced-motion: reduce) { .drawer, nav > ul > li { transition: none !important; } }
</style>
