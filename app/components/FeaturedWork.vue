<template>
  <Tabs v-if="projects[0]" :default-value="projects[0].id">
    <TabsList class="project-tabs" aria-label="Choose a project">
      <TabsTrigger v-for="project in projects" :key="project.id" :value="project.id">
        {{ project.title }}
      </TabsTrigger>
    </TabsList>
    <TabsContent v-for="project in projects" :key="project.id" :value="project.id" class="project-view">
      <ProjectCover :project="project" />
      <div class="project-copy">
        <p class="project-meta">{{ project.typeLabel }} · {{ project.details.year }}</p>
        <h3>{{ project.title }}</h3>
        <p>{{ project.description }}</p>
        <a v-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer">
          {{ project.type === 'video' ? 'Watch film' : 'Open GitHub repository' }} <span aria-hidden="true">↗</span>
        </a>
        <details>
          <summary>Project notes</summary>
          <p>{{ project.details.role }}</p>
          <p>{{ project.details.overview }}</p>
        </details>
        <details>
          <summary>Tools</summary>
          <p>{{ project.details.tools.join(', ') }}</p>
        </details>
      </div>
    </TabsContent>
  </Tabs>
</template>

<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs'
import type { WorkProject } from '~/data/work'

defineProps<{ projects: WorkProject[] }>()
</script>

<style scoped>
.project-tabs { display: flex; flex-wrap: wrap; gap: .4rem 1.5rem; border-bottom: 1px solid var(--rule); }
.project-tabs button { min-height: 44px; padding: .55rem 0; border-bottom: 2px solid transparent; color: #bdbdbd; font-size: .82rem; cursor: pointer; }
.project-tabs button[data-state=active] { color: white; border-bottom-color: currentColor; }
.project-tabs button:hover { color: white; }
.project-view[data-state=active] { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: clamp(1.25rem, 4vw, 3.5rem); align-items: start; padding-top: 1.5rem; }
.project-copy { line-height: 1.55; }
.project-meta { color: var(--quiet); font-size: .85rem; }
.project-copy h3 { margin: .4rem 0 .65rem; font-size: clamp(1.4rem, 2.5vw, 2.25rem); letter-spacing: -.035em; line-height: 1.1; }
.project-copy a { display: inline-flex; align-items: center; min-height: 44px; gap: .4rem; margin: .5rem 0 .85rem; text-decoration: underline; text-underline-offset: .22em; }
details { border-top: 1px solid var(--rule); }
summary { padding: .75rem 0; cursor: pointer; }
details p { margin-bottom: .7rem; color: var(--quiet); }
@media (max-width: 700px) {
  .project-view[data-state=active] { grid-template-columns: 1fr; }
  .project-tabs { gap: 0 .85rem; }
}
</style>
