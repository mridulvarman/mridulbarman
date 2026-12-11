<template>
  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-main">
        <div class="footer-contact">
          <h2>Let&rsquo;s make something<br><em>worth remembering.</em></h2>
          <a class="email" href="mailto:mridulvarman@gmail.com">mridulvarman@gmail.com</a>
          <button type="button" @click="copyEmail">{{ copyLabel }}</button>
          <span role="status">{{ feedback }}</span>
          <button type="button" @click="contactOpen = true">Let’s talk <span aria-hidden="true">↗</span></button>
        </div>
        <nav aria-label="Footer navigation">
          <h3>Menu</h3>
          <NuxtLink to="/work">Work</NuxtLink>
          <NuxtLink to="/about">About me</NuxtLink>
        </nav>
        <nav aria-label="Social profiles">
          <h3>Profiles</h3>
          <a href="https://www.instagram.com/mridulvarman" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://github.com/mridulvarman" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/eembee/?skipRedirect=true" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://www.upwork.com/freelancers/~019986b6b5b840a20a" target="_blank" rel="noopener noreferrer">Upwork</a>
        </nav>
      </div>
      <div class="footer-bottom">
        <span>© {{ new Date().getFullYear() }} Mridul Barman</span>
        <span>West Bengal, India</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const copyLabel = 'Copy email'
const feedback = ref('')
async function copyEmail() {
  try { await navigator.clipboard.writeText('mridulvarman@gmail.com'); feedback.value = 'Email copied.' }
  catch { feedback.value = 'Select the email address to copy it.' }
}
const contactOpen = useState('contact-visible', () => false)
</script>

<style scoped>
.site-footer { background: var(--stock); color: var(--ink); padding: clamp(.4rem, 1vw, 1rem); }
.footer-shell { min-height: auto; display: flex; flex-direction: column; }
.footer-main { flex: 1; display: grid; width:var(--journal-width);margin:auto;grid-template-columns: minmax(0,3fr) repeat(2,minmax(0,1fr)); align-items:start;gap:2rem;padding-block:3rem;border-top:1px solid var(--rule); }
.footer-contact { grid-column: 1; display: grid; align-content: center; justify-items: start; gap:.55rem; min-height: auto; padding: 0; color: white; background: var(--stock); }
.footer-contact h2 { font: 400 clamp(2.5rem,4.2vw,4.5rem)/1 var(--font-editorial); letter-spacing: -.055em; }
.email { margin: .75rem 0 1.25rem; overflow-wrap: anywhere; }
.footer-contact button { background: var(--signal); color: var(--ink); padding: .7rem 1.3rem; border-radius: 2rem; cursor: pointer; }
nav { display: flex; flex-direction: column; align-items: flex-start; padding: 2rem 0; }
nav:first-of-type { justify-self: start; }
nav h3 { font-size: .95rem; margin-bottom: .5rem; }
nav a { padding-block: .25rem; }
a:hover { text-decoration: underline; text-underline-offset: .2em; }
.footer-bottom { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1.5rem; padding: 1rem 3vw; border-top: 1px solid var(--rule); font-size: .85rem; }
.footer-bottom a { margin-left: auto; }
@media(max-width:700px){.footer-main{grid-template-columns:1fr 1fr}.footer-contact{grid-column:1 / -1}nav{padding:0}}
</style>
