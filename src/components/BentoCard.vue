<script setup lang="ts">
defineProps<{
  class?: string
}>()
</script>

<template>
  <section :class="['bento-card overflow-hidden', $props.class]">
    <slot />
  </section>
</template>
