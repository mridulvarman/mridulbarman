<template>
  <div class="journal">
    <section id="work" aria-labelledby="work-title">
      <header><h2 id="work-title">Selected works.</h2><NuxtLink to="/work">All projects &nearr;</NuxtLink></header>
      <div class="works">
        <NuxtLink v-for="(project, index) in featuredProjects" :key="project.id" :to="'/work/' + project.slug" class="entry">
          <ProjectCover :project="project" />
          <div class="entry-copy">
            <small>{{ String(index + 1).padStart(2, '0') }} / {{ project.typeLabel }} / {{ project.details.year }}</small>
            <h3>{{ project.title }} <span aria-hidden="true">&nearr;</span></h3>
            <p>{{ project.description }}</p>
            <small>{{ project.details.role }}</small>
          </div>
        </NuxtLink>
      </div>
    </section>
    <section class="paper"><img src="/images/hero-portrait.webp" alt="Mridul Barman" loading="lazy"><div><h2>Different mediums.<br><em>One creative instinct.</em></h2><p>I work across moving images, visual systems and digital experiences, bringing together storytelling, design and technology.</p><NuxtLink to="/about">About Mridul ↗</NuxtLink></div></section>
    <section class="capabilities" aria-labelledby="cap-title">
      <small>05 / CAPABILITIES</small>
      <header><h2 id="cap-title">What I do.</h2><p>Three disciplines, one creative approach.</p></header>
      <div class="disciplines">
        <article v-for="(item,i) in capabilities" :key="item[0]">
          <div class="discipline-art" aria-hidden="true">
            <template v-if="i === 0">
              <div class="filmstrip"><img v-for="n in 3" :key="n" src="/images/hero-twilight.webp" alt="" loading="lazy"></div>
              <svg viewBox="0 0 320 20" preserveAspectRatio="none"><path v-for="n in 80" :key="n" :d="'M'+n*4+' 10v'+Math.sin(n*3)*8" stroke="currentColor" stroke-width="2"/></svg>
            </template>
            <span v-else-if="i === 1" class="letterform">Aa</span>
            <code v-else>const motion = () =&gt; &#123;<br>&nbsp; return frame<br>&#125;</code>
          </div>
          <h3>0{{i+1}} / {{item[0]}}</h3><p>{{item[1]}}</p>
        </article>
      </div>
    </section>
    <section id="lab">
      <small>06 / LAB</small>
      <header><h2>Things in progress.</h2><p>Small experiments, motion studies and creative explorations.</p></header>
      <FrameLab/>
      <details class="reel-details"><summary>Studio motion clip</summary><video ref="reel" controls muted playsinline preload="none" poster="/images/studio-still.jpg" src="/images/studio-loop.mp4" aria-label="Illustrated studio motion study"/></details>
    </section>
    <section class="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Frequently asked questions</h2>
      <div><details v-for="item in questions" :key="item.question"><summary>{{ item.question }}</summary><p>{{ item.answer }}</p></details></div>
    </section>
  </div>
</template>
<script setup lang="ts">
import { featuredProjects } from '~/data/work'
const capabilities = [
  ['Motion & visual storytelling','Video editing, motion graphics, cinematic composition and visual narratives.'],
  ['Design & direction','Visual design, graphic systems, typography, creative concepts and art direction.'],
  ['Creative development','Interactive websites, frontend development, digital experiences and creative coding.'],
]
const reel = ref<HTMLVideoElement>()
let observer: IntersectionObserver | undefined
onMounted(()=>{observer=new IntersectionObserver(([entry])=>{if(!entry?.isIntersecting) reel.value?.pause()});if(reel.value) observer.observe(reel.value)})
onBeforeUnmount(()=>observer?.disconnect())
const questions = [
  { question: 'What kind of projects do you work on?', answer: 'I build websites and applications, edit documentary and culture-led films, and develop motion and interface concepts.' },
  { question: 'Which tools do you edit with?', answer: 'Premiere Pro for the cut, After Effects for motion and titles, and DaVinci Resolve for the finishing touches.' },
  { question: 'Where are you based?', answer: 'I’m in West Bengal, India, where I study computer science at the University of North Bengal.' },
  { question: 'How can I get in touch?', answer: 'Email mridulvarman@gmail.com or choose “Let’s talk” to tell me about your project.' },
]
</script>
<style scoped>
.journal {width:var(--journal-width);margin:auto}
section,.faq {margin:0 0 clamp(3rem,8vw,7rem);scroll-margin-top:5rem}
h2 {font:400 clamp(2.6rem,5vw,5.6rem)/1 var(--font-editorial);letter-spacing:-.025em;margin-bottom:1rem}
h3 {font-size:clamp(1.3rem,2.4vw,2rem);line-height:1.14;letter-spacing:-.035em}
header {display:flex;align-items:baseline;justify-content:space-between;gap:1rem}
header a,.paper a {text-decoration:underline;text-underline-offset:.3em}
.motion-study {padding:1.25rem;background:var(--blush);min-width:0;display:grid;align-content:start;gap:1.2rem}
.motion-study figcaption {font:1rem var(--mono)}
video {width:100%;aspect-ratio:16/9;display:block;object-fit:contain}
#work {border-top:1px solid var(--rule);padding-top:1.5rem}
.works {margin-top:1rem;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:1.4rem clamp(1.5rem,3vw,3.5rem);align-items:start}
.entry:first-child {grid-row:span 2}
.entry:not(:first-child) {display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1fr);gap:1rem;align-items:start;border-top:1px solid var(--rule);padding-top:1rem}
.entry:not(:first-child) h3 {font-size:clamp(1.15rem,1.65vw,1.7rem)}
.entry:not(:first-child) small:first-child {margin-top:0}
.entry:hover h3 {text-decoration:underline}.entry p,.paper p {max-width:48ch;margin:.6rem 0}
small {display:block;margin:.8rem 0;font: .78rem/1.5 var(--mono);color:var(--quiet)}
.paper {display:grid;grid-template-columns:1fr 2fr;align-items:center;gap:6%;padding:clamp(1.5rem,5vw,5rem);background:#e8e5db;color:#151713}
.paper img {width:100%;max-height:21rem;object-fit:contain}.paper a {display:inline-block;margin-top:1rem}
.capabilities {margin-bottom:2rem}
.capabilities header,#lab header {align-items:center;flex-wrap:wrap;margin-bottom:1rem}
.capabilities header p,#lab header p {font-size:.95rem;max-width:34ch;color:var(--quiet)}
.capabilities h2,#lab h2 {margin:0}
.disciplines {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(1rem,3vw,3rem)}
.disciplines article {min-width:0;position:relative}
.disciplines article + article::before {content:'';position:absolute;left:clamp(-1.5rem,-1.5vw,-.5rem);inset-block:0;border-left:1px solid var(--rule)}
.disciplines h3 {font-size:clamp(1.2rem,1.75vw,1.8rem);max-width:20ch;margin:.8rem 0 .5rem}
.disciplines p {max-width:37ch;color:var(--quiet)}
.discipline-art {position:relative;overflow:hidden;display:grid;align-content:center;justify-items:center;aspect-ratio:3/1;border:1px solid var(--rule);border-radius:.5rem;color:var(--accent);background:repeating-linear-gradient(90deg,transparent 0 12%,#cedda418 12% 12.3%),#11140f}
.filmstrip {display:flex;width:95%;gap:1%;height:60%;min-height:3rem}.filmstrip img{width:33%;object-fit:cover;object-position:center 70%}
.discipline-art svg{width:92%;height:1rem}.letterform{font:italic clamp(4rem,8vw,8rem)/.9 var(--font-editorial);color:#e8e5db}.discipline-art code{justify-self:start;margin-left:10%;font:clamp(.8rem,1.2vw,1.25rem)/1.4 var(--mono)}
#lab {border-top:1px solid var(--rule);padding-top:1rem}
.reel-details {margin-top:1.4rem}.reel-details summary{cursor:pointer;padding:.5rem 0}.reel-details video{max-width:28rem}
@media(max-width:700px){.disciplines{grid-template-columns:1fr}.disciplines article+article::before{display:none}.discipline-art{max-height:10rem}.capabilities header,#lab header{display:grid}}
.faq {display:grid;grid-template-columns:1fr 1.4fr;gap:2rem;border-top:1px solid var(--rule);padding-top:1.5rem}
.faq h2 {font-size:clamp(2rem,3.5vw,3.8rem);max-width:14ch}
.faq details{border-bottom:1px solid var(--rule)}.faq summary{cursor:pointer;padding:1rem 0}.faq details p{padding-bottom:1rem;max-width:60ch;color:var(--quiet)}
@media(max-width:900px){.works{grid-template-columns:repeat(2,minmax(0,1fr))}.entry:first-child{grid-column:1/-1;grid-row:auto;display:grid;grid-template-columns:1fr 1fr;gap:1rem}.entry:not(:first-child){display:block}}
@media(max-width:640px){.works,.paper,.faq{grid-template-columns:1fr}.entry:first-child{display:block}.paper img{width:8rem}.paper{gap:1.5rem}.discipline{gap:.8rem;grid-template-columns:auto 1fr}.specimen{grid-column:2;justify-content:start;height:2.5rem}}
</style>
