<template>
  <header class="inner-intro">
    <div class="intro-canvas">
      <svg class="intro-stroke" viewBox="0 0 230 575" fill="none" aria-hidden="true">
        <path pathLength="1" d="M171.769 562.464C171.769 562.464 -1.40879 424.611 16.2688 279.464C25.7685 201.464 68.7349 148.19 136.269 152.464C206.346 156.9 248.62 311.964 179.269 311.964C138.269 311.964 85.2685 223.964 101.269 138.964C114.373 69.3474 171.769 10.4645 171.769 10.4645" stroke="currentColor" stroke-width="30" />
      </svg>
      <div class="intro-type">
        <h1><span>{{ firstLine }}</span> <span>{{ secondLine }}</span></h1>
        <span class="sticker sticker-one">{{ firstTag }}</span>
        <span class="sticker sticker-two">{{ secondTag }}</span>
      </div>
      <div class="intro-base">
        <img :src="illustration" alt="" :width="imageWidth" :height="imageHeight">
        <p><slot /></p>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  firstLine: string
  secondLine: string
  firstTag: string
  secondTag: string
  illustration: string
  imageWidth: number
  imageHeight: number
}>()
</script>

<style scoped>
.inner-intro { overflow: clip; background: var(--stock); color: var(--brand); }
.intro-canvas { width: min(100%, 1680px); margin-inline: auto; position: relative; padding: clamp(5.3rem, 7vw, 8rem) 1.4vw clamp(2rem, 5vw, 6rem); }
.intro-type { position: relative; z-index: 1; margin-right: 4.5vw; }
h1 { font: 700 clamp(3rem, 10.65vw, 11.4rem)/.81 var(--font-display); text-transform: uppercase; letter-spacing: -.035em; }
h1 span { display: block; }
h1 span:first-child { text-align: right; }
.sticker { position: absolute; border-radius: 100vw; background: var(--signal); color: var(--ivory); padding: .47em 1.25em; font-size: clamp(.72rem, 1.14vw, 1.15rem); line-height: 1; }
.sticker-one { right: 22%; top: 38%; rotate: 3deg; }
.sticker-two { left: 5%; bottom: -4%; rotate: -7deg; }
.intro-stroke { position: absolute; right: -4.8%; top: 21%; height: 48%; pointer-events: none; }
.intro-base { display: grid; align-items: center; grid-template-columns: minmax(0, 1.16fr) minmax(0, 1fr); gap: 6%; width: 85%; margin: clamp(2rem, 5vw, 5rem) auto 0; position: relative; }
.intro-base img { width: 100%; height: auto; }
.intro-base p { max-width: 30ch; font-size: clamp(1.1rem, 1.7vw, 1.7rem); line-height: 1.24; }
@media (max-width: 650px) {
  .intro-canvas { padding-inline: 3vw; }
  .intro-type { margin-right: 0; }
  h1 { font-size: clamp(2rem, 10.5vw, 4.3rem); }
  .intro-base { width: 90%; grid-template-columns: 1fr; gap: 1.35rem; }
  .intro-base img { width: min(83%, 23rem); margin-inline: auto; }
  .intro-base p { max-width: 34ch; }
  .intro-stroke { height: 38%; right: -11%; top: 24%; }
  .sticker { font-size: .65rem; }
}
@media (prefers-reduced-motion: no-preference) {
  h1 span { animation: intro-type .9s cubic-bezier(.2,.7,.22,1) backwards; }
  h1 span + span { animation-delay: .1s; }
  .sticker { animation: sticker-in .65s .26s cubic-bezier(.18,.8,.31,1.2) backwards; }
  .intro-base img { animation: art-in 1.1s .3s cubic-bezier(.2,.7,.2,1) backwards; }
  .intro-base p { animation: copy-in .7s .52s cubic-bezier(.2,.7,.2,1) backwards; }
  .intro-stroke path { stroke-dasharray: 1; animation: draw 1.3s .15s ease-out backwards; }
  @keyframes intro-type { from { opacity: 0; clip-path: inset(0 0 100% 0); transform: translateY(.28em); } }
  @keyframes sticker-in { from { opacity: 0; transform: scale(.55) rotate(-8deg); } }
  @keyframes art-in { from { opacity: 0; clip-path: inset(0 0 100% 0); transform: scale(1.04); } }
  @keyframes copy-in { from { opacity: 0; transform: translateY(14px); } }
  @keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
}
</style>
