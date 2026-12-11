<template>
  <input v-model="model" data-slot="input" class="ui-field">
</template>

<script setup lang="ts">
const model = defineModel<string>()
</script>
