<script setup>
const poster = '/images/home/core-poster.webp';
const blank = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
</script>
<template>
  <div class="stage" aria-hidden="true">
    <div class="ground"></div>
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
.stage { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
.stage .ground {
  position: absolute;
  inset: -10%;
  background: radial-gradient(34% 38% at 72% 46%, #174bff3d, transparent 70%);
  will-change: transform, opacity;
  animation: glowDrift 14s ease-in-out infinite alternate;
}
.stage .poster-pic {
  position: absolute;
  z-index: 1;
  right: clamp(2rem, 16vw, 20rem);
  top: 42%;
  width: min(22vw, 310px);
  pointer-events: none;
  will-change: transform;
  animation: floatCore 9s ease-in-out infinite;
}
.stage .poster {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  opacity: .88;
  will-change: transform;
  transform-origin: center;
}
/* Smooth scroll-driven 3D rotation with zero JS */
@supports (animation-timeline: scroll()) {
  .stage .poster {
    animation: turnCore linear both;
    animation-timeline: scroll(root);
  }
}
@keyframes glowDrift {
  from { transform: translate3d(-2%, -2%, 0) scale(1); opacity: .75; }
  to { transform: translate3d(3%, 4%, 0) scale(1.08); opacity: 1; }
}
@keyframes floatCore {
  0%, 100% { transform: perspective(1200px) translate3d(0, -50%, 0) rotateX(0deg) rotateY(0deg); }
  50% { transform: perspective(1200px) translate3d(0, calc(-50% - 20px), 0) rotateX(10deg) rotateY(-12deg); }
}
@keyframes turnCore {
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(-35deg) scale(.86); }
  100% { transform: rotate(25deg) scale(.96); }
}
@media (max-width: 40rem) {
  .stage { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .stage .ground,
  .stage .poster-pic,
  .stage .poster { animation: none !important; }
  .stage .poster-pic { transform: translateY(-50%); }
}
</style>
