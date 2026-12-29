<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import MobileDrawer from './MobileDrawer.vue';
import { menu, BASE } from '../menu';

const open = ref(null);
const mobile = ref(false);
const wide = () => window.innerWidth > 1100;
const hover = (e, label) => {
  if (e.pointerType === 'mouse' && wide()) open.value = label;
};
// on desktop a mouse click keeps the hovered menu open; touch and keyboard toggle it
const toggle = (e, label) => {
  open.value = open.value === label && !(e.pointerType === 'mouse' && wide()) ? null : label;
};
const close = () => {
  open.value = null;
  mobile.value = false;
};
// leaving the mobile layout closes the drawer and unlocks scrolling
const onResize = () => wide() && (mobile.value = false);
onMounted(() => window.addEventListener('resize', onResize));
onUnmounted(() => window.removeEventListener('resize', onResize));
</script>
<template>
  <header class="site" @keydown.esc="close" @pointerleave="hover($event, null)">
    <a href="#top" class="brand" aria-label="Shamlatech AI home">
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
        <circle cx="14" cy="14" r="13" fill="none" stroke="#333a55" />
        <circle cx="14" cy="14" r="6.5" fill="#5b5cff" />
        <g fill="#fff">
          <circle cx="14" cy="2" r="2" />
          <circle cx="4" cy="21" r="2" />
          <circle cx="24" cy="21" r="2" />
        </g>
      </svg>
      Shamlatech <b>AI</b>
    </a>
    <button
      type="button"
      class="burger"
      :aria-label="mobile ? 'Close menu' : 'Open menu'"
      :aria-expanded="mobile"
      aria-controls="mobile-menu"
      @click="mobile = !mobile"
    >
      <span></span><span></span>
    </button>
    <div class="menu">
      <nav class="pill" aria-label="Primary navigation">
        <template v-for="item in menu" :key="item.label">
          <a
            v-if="item.href"
            class="top"
            :href="item.href"
            @pointerenter="hover($event, null)"
            @click="item.href.startsWith('#') && close()"
          >
            <span>{{ item.label }}</span>
          </a>
          <div v-else>
            <button
              type="button"
              class="top"
              :class="{ active: open === item.label }"
              :aria-expanded="open === item.label"
              @pointerenter="hover($event, item.label)"
              @click="toggle($event, item.label)"
            >
              <span>{{ item.label }}</span>
              <svg viewBox="0 0 12 8" width="11" height="8" aria-hidden="true">
                <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6" />
              </svg>
            </button>
            <Transition name="drop">
              <div v-if="open === item.label" class="panel">
                <div class="side">
                  <p class="kicker">{{ item.label }}</p>
                  <a class="more" :href="item.all" @click="item.all.startsWith('#') && close()">
                    View all {{ item.label.toLowerCase() }} →
                  </a>
                </div>
                <div class="links" :style="{ '--n': item.groups.length }">
                  <div v-for="(g, i) in item.groups" :key="i">
                    <p v-if="g.title" class="kicker">{{ g.title }}</p>
                    <a
                      v-for="l in g.links"
                      :key="l.label"
                      class="link"
                      :href="l.href"
                      @click="l.href.startsWith('#') && close()"
                    >
                      <b>{{ l.label }}</b>
                      <small v-if="l.text">{{ l.text }}</small>
                    </a>
                  </div>
                </div>
                <a v-if="item.feature" class="feature" :href="BASE + item.feature.path">
                  <span class="kicker">{{ item.feature.kicker }}</span>
                  <strong>{{ item.feature.title }}</strong>
                  <span>{{ item.feature.text }}</span>
                  <em>{{ item.feature.cta }} →</em>
                </a>
              </div>
            </Transition>
          </div>
        </template>
      </nav>
      <a href="#contact" class="talk" @click="close">Let's Talk <span aria-hidden="true">→</span></a>
    </div>
    <MobileDrawer :open="mobile" @close="close" />
  </header>
</template>
<style>
header.site { position: sticky; top: 0; z-index: 20; height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 0 35px; background: #03050df2; border-bottom: 1px solid #ffffff12; font-family: 'Inter Variable', ui-sans-serif, system-ui, sans-serif; }
.site p { margin: 0; }
.brand { display: flex; align-items: center; gap: 9px; font-size: 17px; font-weight: 700; white-space: nowrap; min-height: 44px; }
.brand b { color: #8b93ff; margin-left: -4px; }
.menu { flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.site nav.pill { display: flex; gap: 2px; margin-inline: auto; padding: 5px; border: 1px solid #1c2030; border-radius: 99px; background: #0a0c16; }
.site .top { display: flex; align-items: center; justify-content: center; gap: 10px; height: 40px; min-width: 108px; padding: 0 14px; border: 1px solid transparent; border-radius: 99px; font: 500 14px/1.05 'Inter Variable', ui-sans-serif, system-ui, sans-serif; color: #c0c4d1; transition: background .25s, border-color .25s, box-shadow .25s, color .25s; }
.top:hover { color: #fff; }
.site .top.active { color: #fff; background: #0e1539; border-color: #1c3092; box-shadow: 0 0 14px #1b35c066; }
.top svg { transition: transform .25s; }
.top.active svg { transform: rotate(180deg); }
.talk { display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 20px; border-radius: 99px; background: #1238df; color: #fff; font-size: 14px; font-weight: 600; white-space: nowrap; box-shadow: 0 6px 22px #1238df55; transition: background-color .2s; }
.talk:hover { background: #174bff; }
.talk span { transition: transform .2s; }
.talk:hover span { transform: translateX(3px); }
.panel { position: absolute; top: 72px; left: 0; right: 0; display: grid; grid-template-columns: 169px minmax(0, 1fr) 271px; gap: 0 24px; padding: 40px 35px 46px; max-height: calc(100vh - 72px); overflow-y: auto; background: radial-gradient(ellipse at 78% 0, #0b1450 0, transparent 45%), #04060e; border-bottom: 1px solid #141c45; }
.site .kicker { display: block; font: 12px/1.4 'Geist Mono Variable', monospace; letter-spacing: .12em; text-transform: uppercase; color: #9096ab; }
.more { display: inline-block; margin-top: 24px; font-size: 14px; color: #8da2ff; }
.more:hover { text-decoration: underline; }
.links { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); align-content: start; margin-left: -1px; }
.links .kicker { margin-bottom: 25px; }
.link { display: block; padding-right: 24px; margin-bottom: 21px; }
.link b { display: block; font-size: 14px; font-weight: 600; line-height: 22px; color: #eef0f7; transition: color .2s; }
.link small { display: block; margin-top: 3px; font-size: 13px; line-height: 20px; color: #9499ad; }
.link:hover b { color: #8b9cff; }
.feature { display: flex; flex-direction: column; justify-content: flex-end; gap: 12px; min-height: 271px; padding: 24px; border: 1px solid #101f6b; border-radius: 10px; font-size: 14px; line-height: 22px; color: #b4b9cb; background: radial-gradient(circle at 28% 12%, #4a2f8f99, transparent 45%), radial-gradient(circle at 76% 30%, #1d37b399, transparent 45%), #04060f; }
.feature strong { font-size: 22px; line-height: 25px; font-weight: 600; color: #fff; }
.feature em { font-style: normal; font-weight: 500; color: #8da2ff; }
.drop-enter-active, .drop-leave-active { transition: clip-path .45s var(--ease), opacity .25s; }
.drop-enter-from, .drop-leave-to { opacity: 0; clip-path: inset(0 0 100% 0); }
@media (max-width: 1360px) { .pill .top span { width: min-content; text-align: center; } .pill a.top span { text-align: left; } }
@media (max-width: 1100px) {
  header.site { padding: 0 20px; gap: 12px; }
  .site nav.pill { display: none; }
  .menu { justify-content: flex-end; }
  .site .burger { order: 3; flex: none; position: relative; display: block; width: 44px; height: 44px; border: 1px solid #ffffff24; border-radius: 50%; background: #ffffff08; }
  .burger span { position: absolute; left: 13px; right: 13px; top: 50%; height: 1.5px; background: currentColor; transition: transform .32s cubic-bezier(.22, 1, .36, 1); }
  .burger span:first-child { transform: translateY(-3px); }
  .burger span:last-child { transform: translateY(3px); }
  .burger[aria-expanded=true] span:first-child { transform: rotate(45deg); }
  .burger[aria-expanded=true] span:last-child { transform: rotate(-45deg); }
}
@media (max-width: 479px) { .site .talk { display: none; } }
</style>
