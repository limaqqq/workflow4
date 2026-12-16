<script setup lang="ts">
withDefaults(defineProps<{ size?: number; showText?: boolean }>(), { size: 28, showText: true })
</script>

<template>
  <NuxtLink to="/" class="logo" aria-label="WorkFlow — на главную" style="display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:16px">
    <svg :width="size" :height="size" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#4fd1a5" />
          <stop offset="0.5" stop-color="#7c5cff" />
          <stop offset="1" stop-color="#b25cf0" />
        </linearGradient>
      </defs>
      <path d="M32 4 56 18v28L32 60 8 46V18z" fill="none" stroke="url(#lg)" stroke-width="9" stroke-linejoin="round" />
    </svg>
    <span v-if="showText">WorkFlow</span>
  </NuxtLink>
</template>
