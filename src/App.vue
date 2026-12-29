<script setup>
import FaqSection from './components/FaqSection.vue';
import BackgroundStage from './components/BackgroundStage.vue';
import AppFooter from './components/AppFooter.vue';
import AppHeader from './components/AppHeader.vue';
import AppHero from './components/AppHero.vue';
import StoryAndChallenges from './components/StoryAndChallenges.vue';
import TermsAndFaq from './components/TermsAndFaq.vue';
import ContactForm from './components/ContactForm.vue';
</script>
<template>
  <BackgroundStage />
  <AppHeader />
  <main id="main-content" tabindex="-1">
    <AppHero />
    <StoryAndChallenges />
    <TermsAndFaq />
    <FaqSection />
    <ContactForm />
  </main>
  <AppFooter />
</template>
