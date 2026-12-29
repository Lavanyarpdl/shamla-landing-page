<script setup>
import { CONTACT_EMAIL, USA_PHONE, USA_PHONE_HREF } from '../data';
import { BASE } from '../menu';

const columns = [
  [
    'AI services',
    [
      ['AI agent development', `${BASE}ai-services/ai-agent-development/`],
      ['Generative AI development', `${BASE}ai-services/generative-ai-development/`],
      ['Machine learning development', `${BASE}ai-services/machine-learning-development/`],
      ['AI consulting', `${BASE}ai-services/ai-consulting/`],
      ['AI integration services', `${BASE}ai-services/enterprise-ai-integration/`],
    ],
  ],
  [
    'Explore',
    [
      ['The ShamlaTech Story', '#story'],
      ['Where AI Meets Business', '#industries'],
      ['AI Terms, Made Simple', '#terms'],
      ['FAQ', '#faq'],
    ],
  ],
  [
    'Company',
    [
      ['About Us', `${BASE}about/`],
      ['Our Process', `${BASE}about/process/`],
      ['Careers', `${BASE}careers/`],
      ['Contact Us', '#contact'],
    ],
  ],
  [
    'Locations',
    [
      ['AI development company in Dubai', '#contact'],
      ['AI development company USA', '#contact'],
    ],
  ],
];

const legal = [
  ['Privacy Policy ↗', `${BASE}privacy-policy/`],
  ['Terms & Conditions ↗', `${BASE}terms/`],
  ['llms.txt', '/llms.txt'],
];
const social = [
  ['LinkedIn', 'https://www.linkedin.com/'],
  ['X', 'https://x.com/'],
  ['GitHub', 'https://github.com/'],
  ['YouTube', 'https://www.youtube.com/'],
];
</script>
<template>
  <footer class="ft">
    <div class="wrap">
      <div class="ft-top">
        <div class="ft-brand">
          <p class="ft-tag">The AI arm of Shamlatech.</p>
          <address>
            <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>
            <a :href="USA_PHONE_HREF">{{ USA_PHONE }} (USA)</a>
            <span>Dubai, United Arab Emirates</span>
            <span>Elkridge, Maryland, USA</span>
          </address>
        </div>
        <nav v-for="[title, links] in columns" :key="title" :aria-label="title">
          <p class="label">{{ title }}</p>
          <ul>
            <li v-for="[text, href] in links" :key="text">
              <a :href="href">{{ text }}</a>
            </li>
          </ul>
        </nav>
      </div>
      <div class="ft-art">
        <p class="ft-mark" aria-hidden="true">Shamlatech AI</p>
      </div>
      <div class="ft-bottom label">
        <p>
          <a v-for="[t, href] in legal" :key="t" :href="href">{{ t }}</a>
        </p>
        <p>
          <a v-for="[t, href] in social" :key="t" :href="href" target="_blank" rel="noopener noreferrer">
            {{ t }}<span class="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <p>© 2026 Shamlatech</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </div>
  </footer>
</template>
<style>
.ft { position: relative; overflow: hidden; padding: clamp(2.5rem, 3vw, 4rem) 0 1.5rem; border-top: 1px solid var(--line); background: radial-gradient(60% 55% at 100% 100%, #174bff80, transparent 70%), linear-gradient(#000 0, #000000b3); }
.ft-top { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.5rem; }
.ft-brand { grid-column: 1 / -1; }
.ft-tag { max-width: 18rem; margin-bottom: 1.5rem; font-size: clamp(1.25rem, 1rem + .8vw, 1.75rem); line-height: 1.2; letter-spacing: -.03em; }
.ft address { display: grid; gap: .45rem; font-style: normal; font-size: .9375rem; color: var(--text2); }
.ft nav .label { margin-bottom: .65rem; font-weight: 700; color: var(--text); }
.ft li a { display: block; padding: .45rem 0; font-size: .9375rem; color: var(--text2); }
.ft a { transition: color .25s var(--ease); }
.ft a:hover { color: var(--accent); }
.ft-art { position: relative; margin: clamp(3rem, 2rem + 5vw, 7rem) 0 clamp(1.5rem, 1rem + 1.5vw, 2.5rem); }
.ft-mark { font-size: clamp(3rem, .2rem + 13.2vw, 17rem); line-height: .9; letter-spacing: -.06em; white-space: nowrap; color: #fafafa12; }
.ft-art img { position: absolute; right: 4%; top: 50%; width: 28%; height: auto; aspect-ratio: 1 / 1; translate: 0 -50%; pointer-events: none; animation: float 8s ease-in-out infinite; will-change: transform; }
.ft-bottom { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; padding-top: 2rem; border-top: 1px solid var(--line); font-weight: 700; color: var(--text2); }
.ft-bottom p { display: flex; flex-wrap: wrap; gap: 1.5rem; }
.ft-bottom a { padding-block: .25rem; }
@keyframes float { 50% { transform: translateY(-18px) rotate(6deg); } }
@media (min-width: 64rem) {
  .ft-top { grid-template-columns: 1.4fr repeat(4, 1fr); }
  .ft-brand { grid-column: auto; }
}
</style>
