<template>
  <NuxtLink :to="`/work/${project.slug}`" class="project-card">
    <ProjectCover :project="project" />
    <div class="project-meta">
      <span class="project-icon" aria-hidden="true">{{ project.type === 'video' ? '✳' : '⌘' }}</span>
      <div>
        <h3>{{ project.title }}</h3>
        <span>{{ project.typeLabel }}</span>
      </div>
      <span class="project-arrow" aria-hidden="true">↗</span>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">

import type { WorkProject } from '~/data/work'

defineProps<{ project: WorkProject & { slug: string } }>()
</script>

<style scoped>
.project-card { padding: .6rem; border-radius: 1rem; background: var(--blush); display: block; min-width: 0; }
.project-meta { display: flex; align-items: center; gap: .65rem; padding: .8rem .4rem .8rem 0; }
.project-icon, .project-arrow { display: grid; flex: none; place-items: center; border-radius: 50%; }
.project-icon { width: clamp(1.85rem, 3vw, 3.2rem); aspect-ratio: 1; background: var(--blush); color: var(--brand-text); font-size: 1.3rem; }
.project-media--code + .project-meta .project-icon { background: var(--desk-surface); color: var(--ink); }
.project-meta h3 { font: 800 clamp(.95rem, 1.25vw, 1.35rem)/1.15 var(--font-display); letter-spacing: -.02em; }
.project-meta div > span { display: block; margin-top: .25rem; color: var(--brand-text); font-size: clamp(.68rem, .95vw, .9rem); text-transform: uppercase; }
.project-arrow { width: clamp(1.6rem, 2.3vw, 2.4rem); aspect-ratio: 1; margin-left: auto; background: var(--desk-surface); color: var(--ink); }
.project-card:is(:hover, :focus-visible) .project-arrow { background: var(--signal); color: var(--ivory); }
</style>
