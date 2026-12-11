<script setup lang="ts">
import { Primitive, type PrimitiveProps } from 'reka-ui'

withDefaults(defineProps<PrimitiveProps & {
  variant?: 'default' | 'outline' | 'ghost'
  type?: 'button' | 'submit' | 'reset'
}>(), {
  as: 'button',
  variant: 'default',
  type: 'button',
})
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :type="as === 'button' && !asChild ? type : undefined"
    data-slot="button"
    :data-variant="variant"
    class="ui-button"
  >
    <slot />
  </Primitive>
</template>

<style scoped>
.ui-button {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: .6rem;
  padding: .55rem .9rem;
  border: 1px solid transparent;
  border-radius: var(--control-radius);
  background: var(--signal);
  color: var(--on-signal);
  font-size: .875rem;
  font-weight: 800;
  cursor: pointer;
  transition: background-color .2s ease, border-color .2s ease;
}
.ui-button[data-variant="outline"] { border-color: var(--rule); background: transparent; }
.ui-button[data-variant="ghost"] { background: transparent; }
.ui-button:is([data-variant="outline"], [data-variant="ghost"]) { color: var(--ink); }
.ui-button:hover:not(:disabled) { background: var(--signal-hover); }
.ui-button[data-variant="outline"]:hover, .ui-button[data-variant="ghost"]:hover { background: var(--control-hover); }
.ui-button:disabled { opacity: .65; cursor: wait; }
@media (prefers-reduced-motion: reduce) {
  .ui-button { transition: none; }
}
</style>
