<template>
  <main id="top" class="project-page">
    <NuxtLink class="back" to="/work">← All work</NuxtLink>
    <article>
      <header>
        <p class="byline">{{ project.typeLabel }} · {{ project.details.year }}</p>
        <h1>{{ project.title }}</h1>
        <p class="lead">{{ project.description }}</p>
      </header>

      <figure v-if="project.embedUrl || (preview && !imageFailed)" class="preview">
        <iframe v-if="playing" ref="player" :src="playbackUrl" :title="project.title" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen />
        <button v-else-if="project.embedUrl" class="play" :aria-label="'Play ' + project.title" @click="playFilm">
          <img v-if="preview && !imageFailed" :src="preview" alt="" @error="useFallback">
          <span>▶ Play film</span>
        </button>
        <a v-else-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer" :aria-label="'Open ' + project.title">
          <img :src="preview" alt="" @error="useFallback">
        </a>
        <img v-else :src="preview" :alt="project.title" @error="useFallback">
      </figure>

      <h2>Project notes</h2>
      <p class="prose">{{ project.details.overview }}</p>
      <dl>
        <div><dt>Role</dt><dd>{{ project.details.role }}</dd></div>
        <div><dt>Tools</dt><dd>{{ project.details.tools.join(', ') }}</dd></div>
        <div><dt>Deliverables</dt><dd>{{ project.details.deliverables.join(', ') }}</dd></div>
      </dl>
      <a v-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer">{{ project.type === 'video' ? 'Watch film' : 'Open project' }} ↗</a>
    </article>
    <nav v-if="related.length" aria-label="More projects">
      <h2>Continue exploring</h2>
      <NuxtLink v-for="item in related" :key="item.id" :to="'/work/' + item.slug">{{ item.title }} →</NuxtLink>
    </nav>
  </main>
</template>

<script setup lang="ts">
import { publishedProjects, linkedThumbnail } from '~/data/work'

definePageMeta({ key: route => route.path })
const slug = useRoute().params.slug
const project = publishedProjects.find(item => item.slug === slug)
if (!project) throw createError({ statusCode: 404, statusMessage: 'Project not found' })

const preview = ref(linkedThumbnail(project) ?? project.poster)
const fallback = project.poster
const imageFailed = ref(false)
function useFallback() {
  if (fallback && preview.value !== fallback) preview.value = fallback
  else imageFailed.value = true
}
const playing = ref(false)
const player = ref<HTMLIFrameElement | null>(null)
const playbackUrl = project.embedUrl && project.embedUrl + (project.embedUrl.includes('?') ? '&' : '?') + 'autoplay=1'
async function playFilm() {
  playing.value = true
  await nextTick()
  player.value?.focus()
}
const related = publishedProjects.filter(item => item.id !== project.id).slice(0, 3)
useSeoMeta({ title: project.title + ' | Mridul Barman', description: project.description, ogImage: preview.value })
</script>

<style scoped>
.project-page { width: min(90%, 43rem); margin-inline: auto; padding-block: clamp(6rem, 9vw, 8rem) 4rem; }
.project-page a { text-decoration: underline; text-underline-offset: .22em; }
.back, .byline { font-size: .9rem; color: var(--quiet); }
header { margin: 2rem 0 1.35rem; }
h1 { margin: .45rem 0 .75rem; font: 400 clamp(2.25rem, 4.2vw, 3.65rem)/1.05 var(--font-editorial); letter-spacing: -.035em; }
.lead, .prose { font: 400 clamp(1.12rem, 1.6vw, 1.3rem)/1.6 var(--font-editorial); }
.preview { width: min(100%, 40rem); aspect-ratio: 16 / 9; position: relative; margin-block: 1.5rem; border-radius: .45rem; overflow: hidden; background: #191919; }
.preview :is(img, iframe, button, a) { width: 100%; height: 100%; display: block; border: 0; }
.preview img { object-fit: cover; }
.preview :focus-visible { outline-offset: -3px; }
.play { cursor: pointer; }
.play span { position: absolute; bottom: .5rem; left: .5rem; padding: .35rem .65rem; border-radius: .3rem; background: #111; color: white; font-size: .85rem; }
h2 { margin-block: 1.6rem .65rem; font-size: 1.25rem; letter-spacing: -.025em; }
dl { margin: 1.4rem 0; border-top: 1px solid var(--rule); }
dl div { display: grid; grid-template-columns: 6rem 1fr; gap: 1rem; border-bottom: 1px solid var(--rule); padding-block: .65rem; }
dt { font-weight: 700; } dd { margin: 0; }
nav { margin-top: 2.5rem; }
nav a { display: block; width: fit-content; padding: .45rem 0; font-size: .92rem; }
</style>
