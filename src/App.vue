<script setup>
import AppFooter from './components/AppFooter.vue';
import AppHeader from './components/AppHeader.vue';
import AppHero from './components/AppHero.vue';
import StoryAndChallenges from './components/StoryAndChallenges.vue';
import TermsAndFaq from './components/TermsAndFaq.vue';
import ContactForm from './components/ContactForm.vue';
</script>
<template>
  <AppHeader />
  <main id="top"><AppHero /><StoryAndChallenges /><TermsAndFaq /><ContactForm /></main>
  <AppFooter />
</template>
