<script setup>
import { reactive, ref } from 'vue';
const ENDPOINT = 'https://formsubmit.co/ajax/lavanyarpdl@gmail.com';
const empty = { name: '', email: '', company: '', country: '', message: '', _honey: '' };
const form = reactive({ ...empty });
const errors = reactive({});
const status = ref('idle');
const listOpen = ref(false);
const fields = [['name', 'Name', 'text', true], ['email', 'Work email', 'email', true], ['company', 'Company', 'text', false]];
const flags = {
  USA: 'linear-gradient(#3c3b6e,#3c3b6e) 0 0/45% 55% no-repeat, repeating-linear-gradient(#b22234 0 2px,#fff 2px 4px)',
  UAE: 'linear-gradient(red,red) 0 0/28% 100% no-repeat, linear-gradient(#00732f 33%,#fff 33% 66%,#000 66%)',
  'European Union': 'radial-gradient(circle,transparent 3px,#fc0 4px,#039 5px)',
  UK: 'linear-gradient(90deg,transparent 40%,#c8102e 40% 60%,transparent 60%), linear-gradient(transparent 38%,#c8102e 38% 62%,transparent 62%), #012169',
  Singapore: 'linear-gradient(#ef3340 50%,#fff 50%)',
  Switzerland: 'linear-gradient(#fff,#fff) center/50% 18% no-repeat, linear-gradient(#fff,#fff) center/18% 75% no-repeat, #da291c',
  India: 'linear-gradient(#f93 33%,#fff 33% 66%,#138808 66%)',
  Others: '#7c96ff',
};
const pick = (country) => { form.country = country; listOpen.value = false; };

function validate() {
  errors.name = form.name.trim() ? '' : 'Enter your name.';
  errors.email = /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Enter a valid work email.';
  errors.message = form.message.trim().length >= 20 ? '' : 'Tell us a little more (at least 20 characters).';
  return !errors.name && !errors.email && !errors.message;
}
async function submit() {
  if (!validate()) return;
  status.value = 'sending';
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...form, _subject: 'New AI project enquiry' }),
    });
    const data = await res.json();
    if (!res.ok || String(data.success) !== 'true') throw new Error(data.message);
    Object.assign(form, empty);
    status.value = 'sent';
  } catch {
    status.value = 'error';
  }
}
</script>
<template>
  <section id="contact" class="wrap section cta">
    <p class="giant" aria-hidden="true">Assess · Build · Run · Assess · Build · Run · Assess · Build · Run ·</p>
    <div class="panel-cta" v-reveal>
      <div>
        <p class="label kick">Get started</p>
        <h2 class="cf-title">Let's talk about your AI project</h2>
        <p class="cf-text">Book a free 30-minute consultation. We'll discuss your business, explore what AI could actually do for you, and give you a rough idea of the cost and time involved. No pitch deck, no pressure, just a useful conversation.</p>
        <dl class="cf-lines">
          <div><dt>Dubai</dt><dd>+971 [Phone number]</dd></div>
          <div><dt>USA</dt><dd><a href="tel:+18147884294">+1 (814) 788-4294</a></dd></div>
          <div><dt>Email</dt><dd>[email address]</dd></div>
        </dl>
      </div>
      <p v-if="status === 'sent'" class="done" role="status">✓ Thanks, we've got your details. We'll reply within one working day to book your consultation.</p>
      <form v-else class="cf" novalidate @submit.prevent="submit">
        <h3 class="cf-wide">Tell us about your project</h3>
        <label v-for="[key, label, type, required] in fields" :key="key">
          <span>{{ label }} <em v-if="required">*</em></span>
          <input v-model="form[key]" :type="type" :autocomplete="key === 'company' ? 'organization' : key" :aria-invalid="!!errors[key]">
          <small v-if="errors[key]">{{ errors[key] }}</small>
        </label>
        <div class="cf-select" @keydown.esc="listOpen = false" @focusout="!$event.currentTarget.contains($event.relatedTarget) && (listOpen = false)">
          <span>Country</span>
          <button type="button" class="cf-control" :aria-expanded="listOpen" @click="listOpen = !listOpen">
            <span v-if="form.country"><i :style="{ background: flags[form.country] }"></i>{{ form.country }}</span>
            <span v-else class="cf-placeholder">Select your country</span>
            <b aria-hidden="true"></b>
          </button>
          <Transition name="cf-drop">
            <ul v-if="listOpen">
              <li v-for="(flag, country) in flags" :key="country"><button type="button" @click="pick(country)"><i :style="{ background: flag }"></i>{{ country }}</button></li>
            </ul>
          </Transition>
        </div>
        <label class="cf-wide">
          <span>What would you like AI to do? <em>*</em></span>
          <textarea v-model="form.message" rows="4" :aria-invalid="!!errors.message"></textarea>
          <small v-if="errors.message">{{ errors.message }}</small>
        </label>
        <input v-model="form._honey" hidden tabindex="-1" autocomplete="off">
        <button class="solid cf-wide" :disabled="status === 'sending'">{{ status === 'sending' ? 'Sending…' : 'Book My Free Consultation' }}</button>
        <p v-if="status === 'error'" class="cf-wide" role="alert">Your request wasn’t sent. Please try again in a moment.</p>
        <p class="cf-wide cf-reassure">No spam. No sales pitch. Just a conversation about AI and your business.</p>
      </form>
    </div>
  </section>
</template>
<style scoped>
.cf-title { font-size: clamp(2.25rem, 1.2rem + 3.6vw, 4.5rem); line-height: 1.02; }
.cf-text { max-width: 30rem; margin-top: 1.25rem; font-size: 1.125rem; line-height: 1.55; color: var(--text2); }
.cf-lines { display: grid; gap: .5rem; margin-top: 2rem; }
.cf-lines div { display: flex; align-items: baseline; gap: 1rem; }
.cf-lines dt { min-width: 4rem; font: 500 .75rem/1.8 var(--mono); text-transform: uppercase; color: var(--muted); }
.cf-lines a { border-bottom: 1px solid #ffffff40; transition: border-color .3s; }
.cf-lines a:hover { border-color: var(--accent); }
.cf { display: grid; gap: 1.25rem 1rem; align-content: start; }
.cf h3 { font-size: 1.375rem; font-weight: 500; }
.cf label, .cf-select { position: relative; display: grid; gap: .45rem; align-content: start; font-size: .875rem; color: var(--text2); }
.cf em { font-style: normal; color: var(--accent); }
.cf input, .cf textarea, .cf-control { width: 100%; min-height: 3.375rem; padding: .85rem 1rem; border: 1px solid var(--line); border-radius: .6rem; background: #00000080; font-size: 1rem; color: var(--text); transition: border-color .3s, box-shadow .3s; }
.cf textarea { resize: vertical; cursor: text; }
.cf input { cursor: text; }
.cf input:focus, .cf textarea:focus, .cf-control[aria-expanded=true] { outline: 0; border-color: var(--blue2); box-shadow: 0 0 0 3px #174bff4d; }
.cf [aria-invalid=true] { border-color: #f87171; }
.cf small { font-size: .8125rem; color: #fca5a5; }
.cf-control { display: flex; align-items: center; justify-content: space-between; }
.cf-placeholder { color: var(--muted); }
.cf-control b { width: .5rem; height: .5rem; border: solid var(--text2); border-width: 0 2px 2px 0; rotate: 45deg; transition: rotate .3s; }
.cf-control[aria-expanded=true] b { rotate: 225deg; }
.cf i { display: inline-block; width: 1.5rem; height: 1rem; margin-right: .7rem; vertical-align: -.15rem; border-radius: 2px; }
.cf ul { position: absolute; z-index: 20; top: calc(100% + .4rem); left: 0; right: 0; max-height: 18rem; overflow-y: auto; padding: .35rem; border: 1px solid #174bff73; border-radius: .75rem; background: #070a14; box-shadow: 0 20px 50px -20px #000; }
.cf li button { width: 100%; padding: .6rem .7rem; border-radius: .5rem; text-align: left; color: var(--text); }
.cf li button:hover, .cf li button:focus-visible { background: #174bff38; }
.cf-drop-enter-active { transition: opacity .18s, transform .18s; }
.cf-drop-enter-from { opacity: 0; transform: translateY(-6px) scale(.98); }
.cf-reassure { text-align: center; font-size: .8125rem; color: var(--muted); }
@media (min-width: 40rem) { .cf { grid-template-columns: 1fr 1fr; } .cf-wide { grid-column: 1 / -1; } }
</style>
