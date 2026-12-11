<template>
  <div class="project-media" :class="{ 'project-media--code': !poster }">
    <img v-if="poster && !imageFailed" :src="poster" alt="" loading="lazy" @error="imageFailed = true">
    <div v-else class="project-art" aria-hidden="true">
      <strong>{{ project.title }}</strong>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { filmPoster, type WorkProject } from '~/data/work'

const props = defineProps<{ project: WorkProject }>()
const poster = computed(() => filmPoster(props.project))
const imageFailed = ref(false)
</script>

<style scoped>
.project-media {
  position: relative;
  container-type: inline-size;
  min-height: 0;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: .65rem;
  background: var(--signal);
  color: var(--ink);
}
.project-media img, .project-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.project-media img { object-fit: cover; }
.project-media--code {
  background: #102f50;
  color: #fff6da;
}
.project-art {
  display: grid;
  align-content: center;
  isolation: isolate;
  padding-inline: 8%;
}
.project-art strong { max-width: 8ch; font: 800 11cqw/.98 var(--font-display); letter-spacing: -.035em; }
.project-media--code .project-art::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: -24%;
  left: 74%;
  width: 56%;
  aspect-ratio: 1 / 1.6;
  border-radius: 50%;
  transform: rotate(28deg);
  background: #c4dff0;
  box-shadow: -2cqw 1cqw #648fb1, -4cqw 2cqw #254969, -6cqw 3cqw #91b7d0;
}
</style>
