<template>
  <dialog ref="dialog" class="contact-panel" aria-labelledby="contact-title" @close="onClose">
    <div class="contact-shell">
      <div class="contact-bar">
        <span class="contact-mark">Mridul Barman</span>
        <button class="close" type="button" autofocus @click="dialog?.close()"><span aria-hidden="true">←</span> Close</button>
      </div>
      <div class="contact-columns">
        <div class="contact-intro">
          <h2 id="contact-title">Start a <em>project.</em></h2>
        </div>
        <div class="contact-details">
          <p class="contact-label">Inquiries &amp; commissions</p>
          <a class="email" href="mailto:mridulvarman@gmail.com">mridulvarman@gmail.com</a>
          <button class="form-toggle" type="button" :aria-expanded="formOpen" aria-controls="contact-form-area" @click="formOpen = !formOpen">{{ formOpen ? 'Hide message form' : 'Send a project brief' }} <span aria-hidden="true">{{ formOpen ? '−' : '+' }}</span></button>
          <div v-show="formOpen" id="contact-form-area">
            <form v-if="!sent" class="contact-form" name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" @submit.prevent="submitForm">
              <input type="hidden" name="form-name" value="contact">
              <input type="text" hidden name="bot-field" tabindex="-1" autocomplete="off" aria-hidden="true">
              <label>Your name<Input name="name" autocomplete="name" required :disabled="sending" /></label>
              <label>Email address<Input type="email" name="email" autocomplete="email" required :disabled="sending" /></label>
              <label>Project details<Textarea name="message" rows="3" required :disabled="sending" /></label>
              <p v-if="formError" role="alert">{{ formError }}</p>
              <Button type="submit" :disabled="sending">{{ sending ? 'Sending…' : 'Send message' }}</Button>
            </form>
            <div v-else class="sent">
              <p role="status">Message received. Thanks for reaching out.</p>
              <button class="form-toggle" type="button" @click="sent = false">Send another ↗</button>
            </div>
          </div>
        </div>
      </div>
      <div class="contact-social">
        <a href="https://www.instagram.com/mridulvarman" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
        <a href="https://linkedin.com/in/eembee/?skipRedirect=true" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import Button from '~/components/ui/button/Button.vue'
import Input from '~/components/ui/input/Input.vue'
import Textarea from '~/components/ui/textarea/Textarea.vue'

const dialog = ref<HTMLDialogElement | null>(null)
const open = useState('contact-visible', () => false)
const route = useRoute()
const router = useRouter()
const formOpen = ref(false)
const sending = ref(false)
const sent = ref(false)
const formError = ref('')

onMounted(() => { if (window.location.hash === '#contact') open.value = true })
watch(() => route.fullPath, () => { open.value = route.hash === '#contact' })
watch(open, (value) => {
  if (value) {
    if (!dialog.value?.open) dialog.value?.showModal()
  } else {
    dialog.value?.close()
  }
})

function onClose() {
  open.value = false
  formOpen.value = false
  if (route.hash === '#contact') router.replace({ path: route.path, query: route.query })
}

async function submitForm(event: Event) {
  if (sending.value) return
  const form = event.currentTarget as HTMLFormElement
  const fields = new URLSearchParams()
  new FormData(form).forEach((value, name) => fields.set(name, String(value)))
  sending.value = true
  formError.value = ''
  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: fields,
    })
    if (!response.ok) throw new Error('Contact request failed')
    sent.value = true
  } catch {
    formError.value = 'Your message couldn’t be sent. Try again or email Mridul directly.'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.contact-panel {
  width: min(calc(100% - 2rem), 38rem);
  max-height: calc(100dvh - 2rem);
  margin: auto;
  padding: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--rule);
  background: var(--stock);
  color: var(--ink);
}
.contact-panel::backdrop { background: rgb(0 0 0 / .78); }
.contact-shell { padding: clamp(1.25rem, 4vw, 2.5rem); }
.contact-bar, .contact-social { display: flex; align-items: center; gap: 1rem; }
.contact-bar { justify-content: space-between; border-bottom: 1px solid var(--rule); padding-bottom: .65rem; }
.contact-mark, .contact-label { font: .8rem/1.5 var(--mono); }
.close, .form-toggle, .contact-social a { min-height: 44px; display: inline-flex; align-items: center; gap: .5rem; cursor: pointer; }
.contact-intro h2 { margin: 1.75rem 0 1.25rem; font: 400 clamp(2.7rem, 6vw, 4.4rem)/1 var(--font-editorial); letter-spacing: -.055em; }
.contact-intro em { color: var(--accent); }
.contact-label { color: var(--quiet); }
.email { display: block; width: fit-content; overflow-wrap: anywhere; margin: .25rem 0 1.25rem; font-size: clamp(1.12rem, 2.5vw, 1.5rem); }
.form-toggle { border: 1px solid var(--rule); padding: .45rem .85rem; }
.contact-form, .contact-form label { display: grid; gap: .35rem; }
.contact-form, .sent { margin-top: 1rem; }
.contact-form { gap: .85rem; }
.contact-form :deep(button) { justify-self: start; }
.contact-social { margin-top: 1.5rem; border-top: 1px solid var(--rule); font-size: .9rem; }
a:hover, .close:hover { text-decoration: underline; text-underline-offset: .2em; }
</style>
