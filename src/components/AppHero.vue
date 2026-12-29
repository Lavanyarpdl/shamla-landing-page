<script setup>
import ScrubText from './ScrubText.vue';
const poster = '/images/home/core-poster.webp';
const blank = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const layers = [
  ['Business software', 'ERP, CRM, HR', '#6f9bff', 'M12 4 3 9l9 5 9-5-9-5ZM3 14l9 5 9-5'],
  ['Data & documents', 'Files, knowledge, databases', '#a78bfa', 'M5 6c0-4 14-4 14 0s-14 4-14 0v12c0 4 14 4 14 0V6M5 12c0 4 14 4 14 0'],
  ['Applications', 'Internal tools and apps', '#5ec8ff', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],
  ['Workflows', 'Operations and service', '#4ade80', 'M12 4v4L6 17M12 8l6 9M4 19h4M16 19h4'],
];
const trust = [
  ['Global Clients', 'Across the USA, UAE and beyond'],
  ['550+', 'AI Projects Delivered'],
  ['International Team', 'Serving clients across time zones'],
];
</script>
<template>
  <section class="wrap hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="label kick">AI development company · USA and Dubai</p>
      <h1 id="hero-title">
        <span class="line"><span>AI Development Company for</span></span>
        <span class="line"><span style="animation-delay:.06s">Intelligent Business Automation</span></span>
      </h1>
      <div class="fade">
        <ScrubText class="lead" from-top :dim="0.7" text="We build and integrate AI agents, AI assistants, and custom AI models into your existing business software, applications, and workflows. Our AI development services help automate operations, improve team productivity, and bring intelligent capabilities to your business, with initial deployments typically taking 8 to 12 weeks." />
        <div class="actions">
          <a class="solid" href="#contact">Book a free 30-minute consultation</a>
          <a class="label more-link" href="#story">Read our story <span aria-hidden="true">↗</span></a>
        </div>
        <ul class="trust">
          <li v-for="[a, b] in trust" :key="a">
            <strong>{{ a }}</strong>
            <span class="label">{{ b }}</span>
          </li>
        </ul>
      </div>
    </div>
    <figure class="stack fade">
      <figcaption class="label">What we add on top</figcaption>
      <div class="agent">
        <b>AI agent layer</b>
        <small>Agents, assistants and custom models working with your systems</small>
      </div>
      <ul class="layers">
        <li v-for="[name, text, color, path] in layers" :key="name">
          <svg viewBox="0 0 24 24" width="22" height="22" :style="{ '--c': color }" aria-hidden="true">
            <path :d="path" />
          </svg>
          <span>{{ name }}<small>{{ text }}</small></span>
        </li>
      </ul>
      <p class="label">Your existing systems</p>
      <p class="note">✓ Your current systems stay in place.</p>
    </figure>
  </section>
</template>
