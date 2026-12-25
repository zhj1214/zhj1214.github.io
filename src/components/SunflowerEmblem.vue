<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number
  }>(),
  {
    size: 40,
  }
)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    class="shrink-0"
  >
    <rect width="64" height="64" rx="16" fill="#18181B" />
    <g transform="translate(32 32)">
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#F59E0B" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#FBBF24" transform="rotate(30)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#F59E0B" transform="rotate(60)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#FBBF24" transform="rotate(90)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#F59E0B" transform="rotate(120)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#FBBF24" transform="rotate(150)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#F59E0B" transform="rotate(180)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#FBBF24" transform="rotate(210)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#F59E0B" transform="rotate(240)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#FBBF24" transform="rotate(270)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#F59E0B" transform="rotate(300)" />
      <ellipse cx="0" cy="-16" rx="4.2" ry="8.5" fill="#FBBF24" transform="rotate(330)" />
      <circle r="10.5" fill="#27272A" stroke="#FDE68A" stroke-width="1.5" />
      <circle r="4" fill="#F59E0B" opacity="0.9" />
    </g>
  </svg>
</template>
