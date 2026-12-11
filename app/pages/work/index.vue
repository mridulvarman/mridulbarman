<template>
  <main id="top" class="work-page">
    <h1>All work</h1>
    <ul class="work-gallery">
      <li v-for="project in publishedProjects" :key="project.id">
        <NuxtLink :to="`/work/${project.slug}`" class="work-link">
          <ProjectCover :project="project" />
          <div class="work-caption">
            <span class="work-type">{{ project.typeLabel }}</span>
            <h2>{{ project.title }}</h2>
            <span class="work-arrow" aria-hidden="true">→</span>
          </div>
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>

<script setup lang="ts">
import { publishedProjects } from '~/data/work'

useSeoMeta({ title: 'All work | Mridul Barman', description: 'Films and full-stack development projects by Mridul Barman.' })
</script>

<style scoped>
.work-page { width: var(--page-width); margin-inline: auto; padding-block: clamp(7rem, 10vw, 10rem) clamp(4rem, 8vw, 8rem); }
h1 { font-size: clamp(2.75rem, 5vw, 4.75rem); line-height: 1.04; letter-spacing: -.05em; }
.work-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr)); gap: 2rem clamp(1rem, 2vw, 2rem); list-style: none; margin: clamp(1.5rem, 3vw, 3rem) 0 0; padding: 0; }
.work-link { display: block; border-radius: .65rem; }
.work-caption { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: .3rem .75rem; padding-block: 1rem; border-bottom: 1px solid var(--rule); }
.work-type { grid-column: 1 / -1; font-size: .85rem; color: var(--quiet); }
h2 { font-size: clamp(1.05rem, 1.4vw, 1.35rem); line-height: 1.2; letter-spacing: -.025em; }
.work-arrow { color: var(--brand-text); font-size: 1.25rem; line-height: 1; }
.work-link:is(:hover, :focus-visible) h2 { text-decoration: underline; text-underline-offset: .18em; }
@media (max-width: 42rem) {
  .work-gallery { grid-template-columns: 1fr; }
}
</style>
