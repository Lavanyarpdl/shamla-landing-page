<script setup>
import { nextTick, onMounted, reactive, ref } from 'vue';
import { CONTACT_EMAIL, USA_PHONE, USA_PHONE_HREF } from '../data';

const ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const EMAILJS_SERVICE_ID = (import.meta.env.VITE_EMAILJS_SERVICE_ID || '').trim();
const EMAILJS_TEMPLATE_ID = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim();
const EMAILJS_PUBLIC_KEY = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '').trim();
const empty = {
  name: '',
  email: '',
  company: '',
  country: '',
  message: '',
  _honey: '',
};

const form = reactive({ ...empty });
const errors = reactive({});
const status = ref('idle'); // idle | sending | sent | error
const submitError = ref('');
const listOpen = ref(false);

const fields = [
  ['name', 'Name', 'text', true, 'name', 'Your full name'],
  ['email', 'Work email', 'email', true, 'email', 'you@company.com'],
  ['company', 'Company', 'text', false, 'organization', 'Company name'],
];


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

const pickCountry = (country) => {
  form.country = country;
  listOpen.value = false;
};

function clearError(key) {
  if (errors[key]) errors[key] = '';
}

function validateField(key) {
  if (key === 'name') {
    errors.name = form.name.trim() ? '' : 'Please enter your name.';
  } else if (key === 'email') {
    const email = form.email.trim();
    if (!email) errors.email = 'Please enter your work email.';
    else errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : 'Please enter a valid work email address.';
  } else if (key === 'message') {
    const message = form.message.trim();
    if (!message) errors.message = 'Tell us briefly what you would like AI to do.';
    else errors.message = message.length >= 20 ? '' : 'Please add a little more detail (at least 20 characters).';
  }
}

function validate() {
  ['name', 'email', 'message'].forEach(validateField);
  return !errors.name && !errors.email && !errors.message;
}

async function submit(event) {
  const formEl = event.currentTarget;
  if (!validate()) {
    await nextTick();
    formEl.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  status.value = 'sending';
  submitError.value = '';

  if (form._honey) {
    status.value = 'sent';
    return;
  }

  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    submitError.value = 'Missing EmailJS config. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env.local and restart the dev server.';
    status.value = 'error';
    return;
  }

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: {
          to_email: CONTACT_EMAIL,
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          company: form.company.trim() || '—',
          country: form.country || '—',
          message: form.message.trim(),
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      throw new Error(errText || `Form submission failed (${response.status})`);
    }

    status.value = 'sent';
    window.history.replaceState(null, '', `${window.location.pathname}?sent=1#contact`);
  } catch (error) {
    console.error(error);
    submitError.value = error instanceof Error ? error.message : '';
    status.value = 'error';
  }
}

onMounted(() => {
  if (new URLSearchParams(window.location.search).has('sent')) status.value = 'sent';
  // re-enable the button if the visitor comes back with the Back button
  window.addEventListener('pageshow', (e) => e.persisted && (status.value = 'idle'));
});

function resetForm() {
  Object.assign(form, empty);
  submitError.value = '';
  status.value = 'idle';
  window.history.replaceState(null, '', '/#contact');
}
</script>
<template>
  <section id="contact" class="wrap section cta" aria-labelledby="contact-title">
    <p class="giant" aria-hidden="true">Assess · Build · Run · Assess · Build · Run · Assess · Build · Run ·</p>
    <div class="panel-cta cf-iris">
      <div>
        <p class="label kick">Get started</p>
        <h2 id="contact-title" class="cf-title"><span class="cf-mask"><span>Let's talk about</span></span> <span class="cf-mask"><span>your AI project</span></span></h2>
        <p class="cf-text">Book a free 30-minute consultation. We'll discuss your business, explore what AI could actually do for you, and give you a rough idea of the cost and time involved. No pitch deck, no pressure, just a useful conversation.</p>
        <dl class="cf-lines">
          <div>
            <dt>Dubai</dt>
            <dd>+971 [Phone number]</dd>
          </div>
          <div>
            <dt>USA</dt>
            <dd><a :href="USA_PHONE_HREF">{{ USA_PHONE }}</a></dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>[email address]</dd>
          </div>
        </dl>
      </div>

      <div v-if="status === 'sent'" class="done" role="status" aria-live="polite">
        <h3>✓ Enquiry received</h3>
        <p>Thank you. Your project enquiry has been sent.</p>
        <p class="done-meta">We'll reply within one working day to schedule your free 30-minute consultation.</p>
        <button type="button" class="cf-reset" @click="resetForm">Send another enquiry</button>
      </div>

      <div v-else-if="status === 'error'" class="cf-error-box" role="alert">
        <h3>We couldn't send your enquiry</h3>
        <p v-if="submitError">{{ submitError }}</p>
        <p>Please try again, or email us directly at <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>.</p>
        <button type="button" class="cf-reset" @click="status = 'idle'">Try again</button>
      </div>

      <form v-else class="cf" novalidate :action="ENDPOINT" method="POST" @submit.prevent="submit">
        <input type="hidden" name="country" :value="form.country">
        <h3 class="cf-wide">Tell us about your project</h3>

        <label v-for="[key, label, type, required, auto] in fields" :key="key" :for="`cf-${key}`">
          <span>{{ label }} <em v-if="required" aria-hidden="true">*</em></span>
          <input
            :id="`cf-${key}`"
            v-model="form[key]"
            :name="key"
            :type="type"
            :autocomplete="auto"
            :required="required"
            :aria-invalid="!!errors[key]"
            :aria-describedby="errors[key] ? `cf-err-${key}` : undefined"
            @input="clearError(key)"
            @blur="form[key] && validateField(key)"
          >
          <small v-if="errors[key]" :id="`cf-err-${key}`" role="alert">{{ errors[key] }}</small>
        </label>

        <div
          class="cf-select"
          @keydown.esc="listOpen = false"
          @focusout="!$event.currentTarget.contains($event.relatedTarget) && (listOpen = false)"
        >
          <span id="cf-country-label">Country</span>
          <button
            type="button"
            class="cf-control"
            aria-haspopup="listbox"
            aria-labelledby="cf-country-label"
            :aria-expanded="listOpen"
            @click="listOpen = !listOpen"
          >
            <span v-if="form.country"><i :style="{ background: flags[form.country] }" aria-hidden="true"></i>{{ form.country }}</span>
            <span v-else class="cf-placeholder">Select your country</span>
            <b aria-hidden="true"></b>
          </button>
          <Transition name="cf-drop">
            <ul v-if="listOpen" role="listbox" aria-labelledby="cf-country-label">
              <li v-for="(flag, country) in flags" :key="country" role="option" :aria-selected="form.country === country">
                <button type="button" @click="pickCountry(country)">
                  <i :style="{ background: flag }" aria-hidden="true"></i>{{ country }}
                </button>
              </li>
            </ul>
          </Transition>
        </div>

        <label class="cf-wide" for="cf-message">
          <span class="cf-label-row">
            <span>What would you like AI to do? <em aria-hidden="true">*</em></span>
            </span>
          <textarea
            id="cf-message"
            v-model="form.message"
            name="message"
            rows="4"
            required
            :aria-invalid="!!errors.message"
            :aria-describedby="errors.message ? 'cf-err-message' : undefined"
            @input="clearError('message')"
          ></textarea>
          <small v-if="errors.message" id="cf-err-message" role="alert">{{ errors.message }}</small>
        </label>

        <!-- Honeypot anti-spam field -->
        <input v-model="form._honey" type="text" name="_honey" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true">

        <button type="submit" class="solid cf-wide" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Sending enquiry…' : 'Book My Free Consultation' }}
        </button>

        <p class="cf-wide cf-reassure">
          No spam. No sales pitch. Just a conversation about AI and your business.
        </p>
      </form>
    </div>
  </section>
</template>
<style scoped>
.cf-title { font-size: clamp(2.25rem, 1.2rem + 3.6vw, 4.5rem); line-height: 1.02; }
.cf-text { max-width: 30rem; margin-top: 1.25rem; font-size: 1.125rem; line-height: 1.55; color: var(--text2); }
.cf-lines { display: grid; gap: .6rem; margin-top: 2rem; }
.cf-lines div { display: flex; align-items: baseline; gap: 1rem; }
.cf-lines dt { min-width: 4rem; font: 500 .75rem/1.8 var(--mono); text-transform: uppercase; color: var(--muted); }
.cf-lines a { border-bottom: 1px solid #ffffff40; transition: border-color .3s, color .3s; }
.cf-lines a:hover { border-color: var(--accent); color: var(--accent); }
.cf { display: grid; gap: 1.15rem 1rem; align-content: start; }
.cf h3 { font-size: 1.375rem; font-weight: 500; }
.cf label, .cf-select { position: relative; display: grid; gap: .45rem; align-content: start; font-size: .875rem; color: var(--text2); }
.cf-label-row { display: flex; justify-content: space-between; align-items: center; gap: .5rem; }
.cf-count { font: 500 .75rem/1 var(--mono); color: var(--muted); }
.cf em { font-style: normal; color: var(--accent); }
.cf input, .cf select, .cf textarea, .cf-control { width: 100%; min-height: 3.25rem; padding: .8rem 1rem; border: 1px solid var(--line); border-radius: .6rem; background: #00000080; font-size: 1rem; color: var(--text); transition: border-color .3s, box-shadow .3s; }
.cf input::placeholder, .cf textarea::placeholder { color: #8c92a4; }
.cf select option { background: #070a14; color: var(--text); }
.cf textarea { resize: vertical; cursor: text; }
.cf input { cursor: text; }
.cf input:focus, .cf select:focus, .cf textarea:focus, .cf-control[aria-expanded=true] { outline: 0; border-color: var(--blue2); box-shadow: 0 0 0 3px #174bff4d; }
.cf [aria-invalid=true] { border-color: #f87171d9; box-shadow: 0 0 0 3px #f871712e; }
.cf [aria-invalid=true]:focus { border-color: var(--blue2); box-shadow: 0 0 0 3px #174bff4d; }
.cf small { font-size: .8125rem; color: #fca5a5; }
.cf-control { display: flex; align-items: center; justify-content: space-between; }
.cf-placeholder { color: #8c92a4; }
.cf-control b { width: .5rem; height: .5rem; border: solid var(--text2); border-width: 0 2px 2px 0; rotate: 45deg; transition: rotate .3s; }
.cf-control[aria-expanded=true] b { rotate: 225deg; }
.cf i { display: inline-block; width: 1.5rem; height: 1rem; margin-right: .7rem; vertical-align: -.15rem; border-radius: 2px; }
.cf ul { position: absolute; z-index: 20; top: calc(100% + .4rem); left: 0; right: 0; max-height: 18rem; overflow-y: auto; padding: .35rem; border: 1px solid #174bff73; border-radius: .75rem; background: #070a14; box-shadow: 0 20px 50px -20px #000; }
.cf li button { width: 100%; min-height: 2.5rem; padding: .55rem .7rem; border-radius: .5rem; text-align: left; color: var(--text); }
.cf li button:hover, .cf li button:focus-visible { background: #174bff38; }
.cf-drop-enter-active { transition: opacity .18s, transform .18s; }
.cf-drop-enter-from { opacity: 0; transform: translateY(-6px) scale(.98); }
.cf-error-box { padding: .85rem 1rem; border: 1px solid #f8717166; border-radius: .6rem; background: #f871711a; color: #fecaca; font-size: .875rem; }
.cf-error-box a, .cf-reassure a, .done a { color: var(--accent); text-decoration: underline; }
.cf-reassure { text-align: center; font-size: .8125rem; color: var(--muted); }
.done-meta { font-size: .9375rem; color: var(--text2); }
.cf-reset { display: inline-flex; align-items: center; justify-content: center; min-height: 2.75rem; margin-top: .75rem; padding: .6rem 1.25rem; border: 1px solid #4ade8066; border-radius: 99px; color: #bbf7d0; font-size: .875rem; font-weight: 500; transition: background-color .2s; }
.cf-reset:hover { background: #4ade8026; }
@media (min-width: 40rem) { .cf { grid-template-columns: 1fr 1fr; } .cf-wide { grid-column: 1 / -1; } }
</style>
<style scoped>
.cf-mask { display: block; overflow: clip; padding-bottom: .08em; margin-bottom: -.08em; }
.cf-mask > span { display: block; }
.cf-select { z-index: 5; }
/* browsers without scroll timelines simply show the finished state */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .cf-iris { animation: iris linear both; animation-timeline: view(); animation-range: entry 5% entry 50%; }
    .cf-mask > span { animation: line-up linear both; animation-timeline: view(); animation-range: entry 0% entry 260%; }
    .cf > *, .cf-text, .cf-lines { animation: field-up linear both; animation-timeline: view(); animation-range: entry 0% entry 100%; }
  }
}
@keyframes iris { from { clip-path: circle(12% at 50% 45%); } to { clip-path: circle(80% at 50% 45%); } }
@keyframes line-up { from { transform: translateY(105%); } }
@keyframes field-up { from { opacity: 0; translate: 0 36px; } }
</style>
