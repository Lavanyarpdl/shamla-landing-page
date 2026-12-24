<script setup>
import { computed, ref, watchEffect } from 'vue';
import { industries } from '../data';
import { useScroll } from '../useScroll';

const words = "At ShamlaTech, an artificial intelligence development company, we understand how a business works before we start building AI around it. We check the software it runs, the people who actually use it, the processes that keep things moving. That's where we find opportunities for AI for our clients. Our team builds agents, generative AI applications and machine learning solutions around those real needs, turning ideas into custom AI development solutions people use every day.".split(' ');
const facts = [['Founded', '2015', '10+ years building software'], ['Offices', 'Dubai & Elkridge', 'UAE and Maryland, USA'], ['Projects from', '$10K', ''], ['Rated on Clutch', '4.9 ★★★★★', 'From 14 verified reviews']];
const challenges = [
  ['Getting your data ready for AI', 'AI needs good data to work well. But in most businesses, information is spread across databases, spreadsheets, documents and different apps. Getting everything ready can take more work than expected.', 'We connect your data sources, build the necessary pipelines and prepare your information for the project so that AI can work with it.'],
  ['Making AI part of everyday work', "A useful AI tool can still go unnoticed if people have to open another app to use it. Your team already has its own way of working, and adding AI shouldn't make everyday tasks harder.", 'We build AI agents and assistants into the software your team already uses, so they can get things done without changing their usual workflow.'],
  ['Keeping AI secure and accountable', 'Businesses need to know what their AI systems can access, how they make decisions and when they take action. Without the right controls, getting an AI project approved and trusted can be difficult.', 'We build in access controls, activity logs and approval steps where needed, giving your team visibility into how AI works and control over what it can do.'],
];
const { el: text, progress: read } = useScroll(0.85, 0.55);
const { el: pin, progress } = useScroll(0, 1);
const track = ref(null);
const shift = ref(0);
watchEffect(() => {
  const list = track.value;
  if (!list) return;
  shift.value = innerWidth >= 1024 ? progress.value * Math.max(0, list.scrollWidth - list.parentElement.clientWidth * 0.9) : 0;
});
const active = computed(() => Math.min(2, Math.floor(progress.value * 3)));
</script>
<template>
  <section id="story" class="wrap section story">
    <div class="bar-left">
      <p class="label kick">The Shamlatech story</p>
      <h2 class="small" v-reveal>Good AI starts with understanding the business.</h2>
      <p ref="text" class="words"><span v-for="(w, i) in words" :key="i" :style="{ opacity: i / words.length <= read ? 1 : 0.2 }">{{ w }} </span></p>
    </div>
    <aside v-reveal>
      <p class="label kick">At a glance</p>
      <dl class="glance"><div v-for="[term, value, extra] in facts" :key="term"><dt class="label">{{ term }}</dt><dd><strong>{{ value }}</strong>{{ extra }}</dd></div></dl>
    </aside>
  </section>
  <div class="wrap"><p class="label kick">Where AI meets everyday business</p><h3>AI built for the way businesses actually work.</h3></div>
  <div class="ticker"><ul><li v-for="(t, i) in [...industries, ...industries]" :key="i" :aria-hidden="i >= industries.length">{{ t }}</li></ul></div>
  <section id="challenges" class="wrap section">
      <p class="label kick">What gets in the way</p>
      <h2 class="small">Every business has its own AI challenges.<br>We know how to tackle them.</h2>
      <p class="lead">We've seen projects run into trouble for reasons that have very little to do with the AI itself. The data isn't in good shape, people struggle to use the new tools, or the security team has questions nobody thought to ask early on.</p>
    <div ref="pin" class="pin">
    <div class="hold">
      <ol ref="track" class="cards" :style="{ transform: `translateX(${-shift}px)` }">
        <li v-for="([title, problem, fix], i) in challenges" :key="title" class="card" :class="{ on: active === i }">
          <b class="num">0{{ i + 1 }}</b><h3>{{ title }}</h3><p>{{ problem }}</p>
          <div class="fix"><p class="label">✓ How we handle it</p><p>{{ fix }}</p></div>
        </li>
      </ol>
    </div>
    </div>
  </section>
  <div class="wrap"><p class="banner" v-reveal>We work through these requirements from the start, so they’re part of the project rather than problems to deal with later.</p></div>
</template>
