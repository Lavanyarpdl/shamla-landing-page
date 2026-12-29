<script setup>
import { facts, industries } from '../data';
import { useScroll } from '../useScroll';

const words =
  "At ShamlaTech, an artificial intelligence development company, we understand how a business works before we start building AI around it. We check the software it runs, the people who actually use it, the processes that keep things moving. That's where we find opportunities for AI for our clients. Our team builds agents, generative AI applications and machine learning solutions around those real needs, turning ideas into custom AI development solutions people use every day.".split(
    ' ',
  );

const icons = [
  ['#6f9bff', 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M9 3v4M15 3v4'],
  ['#5ec8ff', 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'],
  ['#a78bfa', 'M3.5 12.5v-8h8l9 9-8 8zM8 8v.1'],
  ['#fbbf24', 'm12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z'],
];
const tones = ['#6f9bff', '#a78bfa', '#5ec8ff', '#4ade80', '#fbbf24'];

const { el: text, progress: read } = useScroll(0.85, 0.55);
</script>
<template>
  <section id="story" class="wrap section story" aria-labelledby="story-title">
    <div class="bar-left">
      <p class="label eyebrow">The ShamlaTech story</p>
      <h2 id="story-title" class="small" v-reveal>Good AI starts with understanding the business.</h2>
      <p ref="text" class="words">
        <span v-for="(w, i) in words" :key="i" :style="{ opacity: !read || i / words.length <= read ? 1 : 0.16 }">{{ w + ' ' }}</span>
      </p>
    </div>
    <aside class="panel-glance" v-reveal aria-label="Shamlatech AI at a glance">
      <p class="label eyebrow">At a glance</p>
      <dl class="glance">
        <div v-for="([term, value, extra], i) in facts" :key="term" :style="{ '--tone': icons[i][0] }">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[i][1]" /></svg>
          <dt class="label">{{ term }}</dt>
          <dd>
            <strong>{{ value.split(' ★')[0] }} <b v-if="value.includes('★')" aria-label="5 stars">★★★★★</b></strong>
            <span v-if="extra">{{ extra }}</span>
          </dd>
        </div>
      </dl>
    </aside>
  </section>

  <section id="industries" class="section" aria-labelledby="industries-title">
    <div class="wrap">
      <p class="label eyebrow">Where AI meets everyday business</p>
      <h2 id="industries-title" class="small">AI built for the way businesses actually work.</h2>
    </div>
    <div class="ticker">
      <ul>
        <li v-for="(t, i) in [...industries, ...industries]" :key="i" :style="{ '--tone': tones[i % 5] }" :aria-hidden="i >= industries.length">
          {{ t }}
        </li>
      </ul>
    </div>
  </section>
</template>
<style scoped>
.story { align-items: start; }
.eyebrow { color: var(--accent); margin-bottom: 1.25rem; }
.story h2 { font-size: clamp(1.875rem, 1.2rem + 2vw, 3rem); line-height: 1.1; }
.words { font-size: clamp(1.25rem, 1rem + .8vw, 1.75rem); line-height: 1.45; }
.panel-glance { padding: 1.75rem; border: 1px solid #174bff59; border-radius: 1.25rem; background: radial-gradient(120% 80% at 100% 0, #174bff38, transparent 60%), #03050abf; box-shadow: 0 0 48px #174bff2e; backdrop-filter: blur(12px); }
.glance { gap: .75rem; padding: 0; border: 0; background: none; box-shadow: none; }
.glance > div { display: flex; flex-direction: column; gap: .35rem; min-height: 13rem; padding: 1.1rem; border-radius: .9rem; background: linear-gradient(160deg, color-mix(in srgb, var(--tone) 10%, transparent), #ffffff05 70%); }
.glance > div:hover { border-color: var(--tone); }
.glance svg { box-sizing: content-box; width: 1.15rem; height: 1.15rem; margin-bottom: .9rem; padding: .55rem; border-radius: .6rem; background: color-mix(in srgb, var(--tone) 14%, transparent); fill: none; stroke: var(--tone); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.glance dt { letter-spacing: .12em; font-size: .6875rem; color: var(--muted); }
.glance strong { font-size: clamp(1.375rem, 1.1rem + .9vw, 2rem); letter-spacing: -.03em; line-height: 1.1; }
.glance b { font-size: .8rem; color: #fbbf24; }
.glance dd span { display: block; margin-top: .4rem; font-size: .8125rem; line-height: 1.4; color: var(--text2); }
#industries h2 { font-size: clamp(1.5rem, 1.1rem + 1.4vw, 2.25rem); }
.ticker ul { padding-block: 2px; }
.ticker li { font-size: clamp(.9375rem, .9rem + .3vw, 1.125rem); border-color: color-mix(in srgb, var(--tone) 55%, transparent); background: linear-gradient(135deg, color-mix(in srgb, var(--tone) 38%, transparent), color-mix(in srgb, var(--tone) 12%, transparent)), #03050a99; }
@media (max-width: 40rem) { .panel-glance { backdrop-filter: none; -webkit-backdrop-filter: none; } }
</style>
