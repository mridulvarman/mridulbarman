<template>
  <header class="site-header">
    <nav aria-label="Main navigation">
      <div class="nav-links">
        <NuxtLink v-for="link in links" :key="link.href" class="nav-chip" :to="link.href">{{ link.label }}</NuxtLink>
      </div>
      <NuxtLink class="wordmark" to="/" aria-label="Mridul Barman home">
        <img src="/images/signature-mark.webp" alt="" width="178" height="96">
      </NuxtLink>
      <div class="nav-action">
        <p class="location">West Bengal<br>India · IST</p>
        <button class="talk-pill" type="button" @click="contactOpen = true"><span>Let’s talk</span><i aria-hidden="true">↗</i></button>
      </div>
      <button ref="menuButton" class="menu-toggle" type="button" aria-label="Open menu" aria-controls="mobile-navigation" :aria-expanded="menuOpen" @click="menu?.showModal()">
        <svg aria-hidden="true" viewBox="0 0 32 32"><path d="M6 24h12c10 0 10-16 0-16H7M6 16h11" /></svg>
      </button>
    </nav>
    <dialog id="mobile-navigation" ref="menu" class="mobile-menu" aria-label="Navigation menu" @close="menuOpen = false" @toggle="menuOpen = !!menu?.open">
      <div class="menu-header">
        <NuxtLink class="wordmark" to="/" aria-label="Mridul Barman home" @click="menu?.close()">
          <img src="/images/signature-mark.webp" alt="" width="178" height="96">
        </NuxtLink>
        <button class="menu-toggle" type="button" aria-label="Close menu" @click="menu?.close()">×</button>
      </div>
      <div class="menu-links">
        <NuxtLink v-for="link in links" :key="link.href" class="nav-chip" :to="link.href" @click="menu?.close()">{{ link.label }}</NuxtLink>
        <button class="talk-pill" type="button" @click="openContactFromMenu"><span>Let’s talk</span><i aria-hidden="true">↗</i></button>
      </div>
    </dialog>
  </header>
  <ContactOverlay />
</template>

<script setup lang="ts">
const contactOpen = useState('contact-visible', () => false)
const menu = ref<HTMLDialogElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const menuOpen = ref(false)
const links = [{ label: 'Work', href: '/work' }, { label: 'About', href: '/about' }, { label: 'Lab', href: '/#lab' }]

function openContactFromMenu() {
  menu.value?.close()
  menuButton.value?.focus()
  contactOpen.value = true
}

function closeDesktopMenu() {
  if (window.matchMedia('(min-width: 769px)').matches) menu.value?.close()
}
onMounted(() => window.addEventListener('resize', closeDesktopMenu))
onBeforeUnmount(() => window.removeEventListener('resize', closeDesktopMenu))
</script>

<style scoped>
.site-header { --focus: white; background: var(--stock); position: fixed; inset: 0 0 auto; z-index: 30; pointer-events: none; }
.site-header nav { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; width: var(--journal-width); margin-inline: auto; padding: .65rem 0; border-bottom: 1px solid var(--rule); background: var(--stock); }
.site-header :is(a, button, dialog) { pointer-events: auto; }
.nav-links, .nav-action { display: flex; align-items: center; gap: .4em; }
.nav-action { justify-self: end; gap: clamp(1rem, 3.9vw, 4rem); }
.nav-chip { position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; min-height: 2.55em; padding: .25em 1.45em; border-radius: 4em; background: var(--blush); color: var(--ink); font-size: clamp(.8rem, 1vw, 1rem); line-height: 1; font-weight: 600; }
.nav-chip::before { content: ''; z-index: -1; position: absolute; inset: -85% -8%; background: var(--desk-surface); transform: rotate(-12deg) translateX(-115%); border-radius: 40%; transition: transform .38s cubic-bezier(.22,.75,.25,1); }
.nav-chip:is(:hover,:focus-visible)::before { transform: rotate(-12deg); }
.wordmark { display: inline-flex; align-items: center; min-height: 44px; }
.wordmark img { width: auto; height: 44px; }
.location { color: var(--ivory); font-size: clamp(.68rem, .93vw, .95rem); line-height: 1.05; font-weight: 600; }
.menu-toggle, .mobile-menu { display: none; }
@media (min-width: 769px) {
  .site-header nav > .wordmark { grid-area: 1 / 1; justify-self: start; }
  .site-header .nav-links { grid-area: 1 / 2; gap: 0; padding: .15rem; border-radius: 3rem; background: transparent; }
  .site-header .nav-chip { background: transparent; color: var(--ink); }
  .site-header .nav-chip::before { background: var(--control-hover); }
  .site-header .nav-action { grid-area: 1 / 3; }
  .site-header .location { display: none; }
}
@media (max-width: 768px) {
  .site-header nav, .menu-header { display: flex; align-items: center; justify-content: space-between; }
  .nav-links, .nav-action { display: none; }
  .menu-toggle { display: inline-grid; width: 42px; height: 42px; place-items: center; border: 2px solid currentColor; border-radius: 4px; cursor: pointer; color: var(--brand); font-size: 32px; line-height: 1; background: var(--blush); }
  .menu-toggle svg { width: 64%; height: 64%; fill: none; stroke: currentColor; stroke-width: 3.5; stroke-linecap: round; }
  .mobile-menu { position: fixed; inset: 0; padding: 12px 14px; border: 0; width: 100%; max-width: none; height: 100dvh; max-height: none; --focus: var(--brand-text); background: var(--stock); color: var(--ink); }
  .mobile-menu[open] { display: block; animation: menu-in .36s cubic-bezier(.2,.7,.2,1); }
  .mobile-menu::backdrop { background: transparent; }
  .menu-links { display: flex; flex-direction: column; align-items: flex-end; gap: .55rem; padding-block: 1.5rem; }
  .menu-links :is(.nav-chip,.talk-pill) { font-size: 1.35rem; }
  .mobile-menu[open] .menu-header { animation: menu-head .42s cubic-bezier(.2,.7,.2,1) backwards; }
  .mobile-menu[open] .menu-links > * { animation: menu-chip .48s cubic-bezier(.2,.75,.2,1) backwards; }
  .mobile-menu[open] .menu-links > *:nth-child(1) { animation-delay: .07s; }
  .mobile-menu[open] .menu-links > *:nth-child(2) { animation-delay: .12s; }
  .mobile-menu[open] .menu-links > *:nth-child(3) { animation-delay: .17s; }
}
@keyframes menu-in { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
@keyframes menu-head { from { opacity: 0; transform: translateY(-10px); } }
@keyframes menu-chip { from { opacity: 0; transform: translateY(16px); } }
@media (prefers-reduced-motion: reduce) {
  .nav-chip::before { transition: none; }
  .mobile-menu[open],
  .mobile-menu[open] .menu-header,
  .mobile-menu[open] .menu-links > * { animation: none; }
}
</style>

<style>
.talk-pill { position: relative; isolation: isolate; display: inline-flex; align-items: center; gap: .8em; overflow: hidden; background: var(--ocean); color: var(--ivory); padding: .18em .18em .18em 1.25em; border-radius: 4em; cursor: pointer; font: 500 clamp(.8rem, 1vw, 1rem)/1 var(--font-body); }
.talk-pill i { display: grid; place-items: center; width: 2.15em; aspect-ratio: 1; border-radius: 50%; background: var(--desk-surface); color: var(--ink); font-style: normal; transition: transform .42s; }
.talk-pill::before { content: ''; position: absolute; z-index: -1; right: .15em; width: 2em; aspect-ratio: 1; border-radius: 50%; background: var(--desk-surface); transition: transform .5s ease; }
.talk-pill:is(:hover,:focus-visible)::before { transform: scale(8); }
.talk-pill:is(:hover,:focus-visible) { color: var(--ink); }
.talk-pill:is(:hover,:focus-visible) i { transform: rotate(45deg); }
body:has(dialog[open]) { overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .talk-pill::before,.talk-pill i { transition: none; } }
</style>
