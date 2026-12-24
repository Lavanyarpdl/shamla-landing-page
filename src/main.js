import '@fontsource-variable/inter';
import '@fontsource-variable/geist-mono';
import { createApp } from 'vue';
import './styles.css';
import App from './App.vue';

const reveal = {
  mounted(el, { value = 0 }) {
    el.classList.add('reveal');
    el.style.transitionDelay = `${value}ms`;
    el._io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); el._io.disconnect(); }
    }, { threshold: 0.12 });
    el._io.observe(el);
  },
  unmounted: (el) => el._io.disconnect(),
};
createApp(App).directive('reveal', reveal).mount('#root');
