<template>
  <section class="opening">
    <div class="opening-copy">
      <p class="annotation">Mridul Barman / West Bengal, India</p>
      <h1>I make things<br><em>move.</em></h1>
      <p class="intro">Independent multidisciplinary creative working across motion, visual design and digital experiences.</p>
      <a href="#work">Selected works ↓</a>
    </div>
    <figure>
      <div class="viewfinder" :data-mode="mode"><img src="/images/cloud-landscape.webp" alt="Clouds rising above the treetops against a blue sky"><div class="guides"></div></div>
      <figcaption><span>The space between frames</span><button @click="mode = (mode + 1) % 3" :aria-label="'Change framing, currently ' + modes[mode]">{{ modes[mode] }} ↻</button></figcaption>
    </figure>
  </section>
</template>
<script setup lang="ts">
const mode = ref(0)
const modes = ['Full frame', 'Widescreen', 'Contact sheet']
</script>
<style scoped>
.opening { width:var(--journal-width); margin:auto; padding:clamp(7rem,14vh,11rem) 0 4rem; display:grid;grid-template-columns:7fr 5fr;align-items:center;gap:3vw }
.annotation,figcaption {font: .78rem/1.5 var(--mono);letter-spacing:.03em}
.annotation {color:var(--accent)}
h1 {font:400 clamp(4rem,9.2vw,10.5rem)/.91 var(--font-editorial);letter-spacing:-.035em;margin:.25em 0}
h1 em {color:var(--accent)}
.intro {max-width:34ch;font-size:clamp(1.05rem,1.55vw,1.45rem);line-height:1.42}
.opening-copy a {display:inline-block;margin-top:1.5rem;padding:.55rem 0;border-bottom:1px solid currentColor}
.viewfinder {position:relative;aspect-ratio:5/4;background:#151713;overflow:hidden}
.viewfinder img,.guides {width:100%;height:100%;object-fit:cover}
.guides {position:absolute;inset:0;border:1px solid #ffffff55;pointer-events:none}
.viewfinder[data-mode="1"] img {clip-path:inset(18% 0);transform:scale(1.12)}
.viewfinder[data-mode="2"] .guides {background:repeating-linear-gradient(90deg,transparent 0 calc(33.333% - 3px),#0c0d0b 0 33.333%),linear-gradient(0deg,transparent 49.5%,#0c0d0b 49.5% 50.5%,transparent 50.5%)}
figcaption {display:flex;align-items:center;justify-content:space-between;gap:.5rem;color:var(--quiet)}
button {min-height:44px;cursor:pointer;color:var(--ink)}
@media(prefers-reduced-motion:no-preference){.viewfinder img{transition:clip-path .6s,transform .6s}}
@media(max-width:720px){.opening{grid-template-columns:1fr;gap:2rem;padding:6rem 0 2rem}.viewfinder{aspect-ratio:16/9}}
</style>
