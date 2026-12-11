<template>
  <div class="studies">
    <article v-for="(study,i) in studies" :key="study.title">
      <button type="button" class="art" :class="{ running: active === i }" :aria-label="(active === i ? 'Pause ' : 'Play ') + study.title" :aria-pressed="active === i" @click="active = active === i ? null : i">
        <span v-if="i === 1" class="type">Motion</span>
        <svg v-else viewBox="0 0 320 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g><path v-for="n in 22" :key="n" :d="curve(i,n)" :opacity=".28 + n / 32"/></g>
          <rect v-if="i === 2" class="grain" width="320" height="110" fill="url(#grain-texture)"/>
          <defs v-if="i === 2"><pattern id="grain-texture" patternUnits="userSpaceOnUse" width="160" height="160"><image href="/images/hero-grain.svg" width="160" height="160"/></pattern></defs>
        </svg>
        <span class="control" aria-hidden="true">{{ active === i ? 'Ⅱ' : '▶' }}</span>
      </button>
      <h3>{{ study.title }}</h3><p>{{ study.medium }}</p>
    </article>
  </div>
</template>
<script setup lang="ts">
const active = ref<number | null>(null)
const studies = [
  { title: 'Generative form', medium: 'SVG · Interaction' },
  { title: 'Type study', medium: 'Kinetic · Typography' },
  { title: 'Grain play', medium: 'Texture · Visual study' },
]
function curve(index:number,n:number) {
  return index === 0
    ? `M -15 ${112+n*2} C 85 ${-125+n*6}, 160 ${115-n*3}, 176 55 S 240 ${128-n*3}, 336 ${28+n*2}`
    : `M ${-48+n*3} 135 C 60 ${-10+n*2}, 190 ${68+n*3}, ${238+n*5} -18`
}
</script>
<style scoped>
.studies{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(1rem,3vw,3rem)}
.art{display:grid;position:relative;place-items:center;width:100%;aspect-ratio:3/1;overflow:hidden;border:1px solid var(--rule);border-radius:.5rem;background:#10130e;color:var(--accent);cursor:pointer}
svg{width:100%;height:100%;position:absolute;inset:0}path{fill:none;stroke:currentColor;stroke-width:1.2}.grain{opacity:.22}
.type{font:italic clamp(3rem,6vw,7rem)/1 var(--font-editorial);color:#e8e5db;text-shadow:6px 0 7px #e8e5db55}
.control{position:absolute;right:.65rem;bottom:.55rem;display:grid;place-items:center;border:1px solid #839072;border-radius:50%;width:1.65rem;height:1.65rem;background:#10130e;color:white;font-size:.7rem}
h3{font:600 .9rem var(--font-body);margin:.6rem 0 .25rem;text-transform:uppercase}p{font:.75rem var(--mono);color:var(--quiet)}
svg g,.type,.grain{transform-origin:center;animation:wave 3s ease-in-out infinite alternate paused}.type{animation-name:tracking}.grain{animation:grain .4s steps(3) infinite alternate paused}
.running :is(g,.type,.grain){animation-play-state:running}
@keyframes wave{to{transform:scale(1.13,.68) rotate(-5deg)}}@keyframes tracking{to{letter-spacing:.12em;transform:skew(-10deg)}}@keyframes grain{to{transform:translate(2px,-1px);opacity:.4}}
@media(prefers-reduced-motion:reduce){svg g,.type,.grain{animation:none}.running g{transform:scaleY(.8)}.running .type{letter-spacing:.12em}.running .grain{opacity:.45}}
@media(max-width:700px){.studies{grid-template-columns:1fr}}
</style>
