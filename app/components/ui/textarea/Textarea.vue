<template>
  <textarea v-model="model" data-slot="textarea" class="ui-field" />
</template>

<script setup lang="ts">
const model = defineModel<string>()
</script>
