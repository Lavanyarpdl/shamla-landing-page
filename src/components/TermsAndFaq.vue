<script setup>
import { ref } from 'vue';
import { terms, faqs } from '../data';
const open = ref(0);
</script>
<template>
  <section id="terms" class="wrap section">
    <p class="label kick">AI terms, made simple</p>
    <h2 class="small" v-reveal>A quick guide to some common AI terms</h2>
    <p class="lead">You'll come across these terms when exploring AI solutions or planning a project with us. Here's what they mean in everyday language.</p>
    <dl class="gloss"><div v-for="([t, d], i) in terms" :key="t" v-reveal="i * 70"><dt>{{ t }}</dt><dd>{{ d }}</dd></div></dl>
  </section>
  <section id="faq" class="wrap section faq-grid">
    <div class="faq-head"><p class="label kick">FAQ</p><h2 v-reveal>Questions people ask</h2></div>
    <ol>
      <li v-for="([q, a], i) in faqs" :key="q" class="faq" :class="{ open: open === i }">
        <h3><button :aria-expanded="open === i" @click="open = open === i ? -1 : i"><span class="label">0{{ i + 1 }}</span><span>{{ q }}</span><i aria-hidden="true">+</i></button></h3>
        <div class="answer"><div><p>{{ a }}</p></div></div>
      </li>
    </ol>
  </section>
</template>
