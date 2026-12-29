<script setup>
const poster = '/images/home/core-poster.webp';
const blank = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
</script>
<template>
  <div class="stage" aria-hidden="true">
    <picture class="poster-pic">
      <source media="(min-width: 641px)" :srcset="poster" type="image/webp">
      <img
        class="poster"
        :src="blank"
        alt=""
        width="1200"
        height="1200"
        decoding="async"
        fetchpriority="high"
        aria-hidden="true"
      >
    </picture>
  </div>
</template>
<style>
.stage { position: fixed; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; }
.stage .poster { position: absolute; z-index: 0; width: 41.7vw; height: auto; right: 2.8vw; top: 48%; translate: 0 -50%; opacity: .6; }
/* turns as the page scrolls, with no JavaScript */
@supports (animation-timeline: scroll()) {
  .stage .poster { animation: turn linear both; animation-timeline: scroll(root); }
}
@keyframes turn { 50% { transform: rotate(-35deg) scale(.85); } 100% { transform: rotate(25deg); } }
@media (max-width: 40rem) { .stage { display: none; } }
</style>
