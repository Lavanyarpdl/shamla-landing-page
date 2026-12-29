<script setup>
import { terms } from '../data';
</script>
<template>
  <section id="terms" class="wrap section" aria-labelledby="terms-title">
    <p class="label kick">AI terms, made simple</p>
    <h2 id="terms-title" class="small">A quick guide to some common AI terms</h2>
    <p class="lead">You'll come across these terms when exploring AI solutions or planning a project with us. Here's what they mean in everyday language.</p>
    <dl class="gloss">
      <div v-for="([t, d], i) in terms" :key="t" v-reveal="i * 60">
        <dt>{{ t }}</dt>
        <dd>{{ d }}</dd>
      </div>
    </dl>
  </section>
</template>
