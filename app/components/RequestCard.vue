<script setup lang="ts">
import type { SupportRequest } from '~/types'
defineProps<{ request: SupportRequest }>()
</script>

<template>
  <NuxtLink :to="`/requests/${request.id}`" class="req-card">
    <div class="req-card__top">
      <span>{{ request.number }}</span>
      <span>{{ formatDateTime(request.updatedAt) }}</span>
    </div>
    <h3>{{ request.title }}</h3>
    <p class="muted">{{ request.client }} · {{ request.assignee }}</p>
    <div class="req-card__badges">
      <StatusBadge :status="request.status" />
      <PriorityBadge :priority="request.priority" />
    </div>
  </NuxtLink>
</template>
