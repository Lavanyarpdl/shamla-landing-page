<script setup>
import { ref } from 'vue';
import { faqs } from '../data';

const open = ref(0);
const toggle = (i) => (open.value = open.value === i ? -1 : i);
</script>
<template>
  <section id="faq" class="wrap section fq" aria-labelledby="faq-title">
    <div class="fq-head">
      <p class="label kick">FAQ</p>
      <h2 id="faq-title" v-reveal>
        <span class="fq-mask"><span>Questions</span></span>{{ ' ' }}<span class="fq-mask"><span>people ask</span></span>
      </h2>
    </div>
    <ol class="fq-list">
      <li v-for="([q, a], i) in faqs" :key="q" v-reveal="(i % 4) * 70" class="fq-item" :data-open="open === i">
        <h3>
          <button :id="`faq-btn-${i}`" type="button" :aria-expanded="open === i" :aria-controls="`faq-panel-${i}`" @click="toggle(i)">
            <span class="label fq-n">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="fq-q">{{ q }}</span>
            <span class="fq-icon" aria-hidden="true"></span>
          </button>
        </h3>
        <div :id="`faq-panel-${i}`" class="fq-a" role="region" :aria-labelledby="`faq-btn-${i}`">
          <div><p>{{ a }}</p></div>
        </div>
      </li>
    </ol>
  </section>
</template>
<style scoped>
.fq { display: grid; align-items: start; gap: clamp(2.5rem, 2rem + 3vw, 5rem); }
.fq-head { display: grid; gap: clamp(1rem, .8rem + 1vw, 1.75rem); }
.fq-head .kick { margin: 0; }
h2 { line-height: 1.03; }
h2.reveal { opacity: 1; translate: none; }
.fq-mask { display: block; overflow: clip; padding-bottom: .08em; margin-bottom: -.08em; }
.fq-mask > span { display: block; transition: transform 1.1s var(--ease); }
.fq-mask + .fq-mask > span { transition-delay: .1s; }
h2.reveal:not(.in) .fq-mask > span { transform: translateY(105%); }
.fq-list { border-top: 1px solid var(--line); }
.fq-item { position: relative; border-bottom: 1px solid var(--line); }
.fq-item::after { content: ''; position: absolute; left: 0; right: 0; top: -1px; height: 2px; background: linear-gradient(90deg, var(--blue), var(--accent)); box-shadow: 0 0 12px #174bff99; transform: scaleX(0); transform-origin: left; transition: transform .6s var(--ease); }
.fq-item[data-open=true] { background: linear-gradient(180deg, #174bff2e, #174bff0f), #05070f; }
.fq-item[data-open=true]::after { transform: none; }
button { width: 100%; display: grid; grid-template-columns: 2.5rem 1fr 2.5rem; align-items: baseline; gap: .75rem; padding: clamp(1.25rem, 1rem + .8vw, 1.75rem) .75rem; text-align: left; }
.fq-n { color: var(--text2); transition: color .4s; }
.fq-q { font-size: clamp(1.25rem, 1rem + .9vw, 2rem); font-weight: 400; line-height: 1.15; letter-spacing: -.03em; transition: transform .4s var(--ease), color .4s; }
button:hover .fq-q { transform: translateX(.35rem); }
.fq-icon { position: relative; justify-self: end; align-self: center; width: 1rem; height: 1rem; transition: color .4s; }
.fq-icon::before, .fq-icon::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1.5px; background: currentColor; transition: transform .45s var(--ease); }
.fq-icon::after { transform: rotate(90deg); }
[data-open=true] .fq-icon::after { transform: none; }
[data-open=true] :is(.fq-n, .fq-icon) { color: var(--accent); }
[data-open=true] .fq-q { color: #e1e8ff; }
.fq-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .55s var(--ease); }
.fq-a > div { overflow: hidden; visibility: hidden; transition: visibility 0s .55s; }
[data-open=true] .fq-a { grid-template-rows: 1fr; }
[data-open=true] .fq-a > div { visibility: visible; transition-delay: 0s; }
.fq-a p { max-width: 40rem; padding: 0 2.5rem 1.75rem 4rem; line-height: 1.6; color: #c4d2ff; }
@media (min-width: 64rem) {
  .fq { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); }
  .fq-head { position: sticky; top: 7rem; }
}
</style>
