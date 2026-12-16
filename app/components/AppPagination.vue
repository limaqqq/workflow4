<script setup lang="ts">
const page = defineModel<number>({ required: true })
const props = defineProps<{ pages: number; total: number }>()
</script>

<template>
  <nav class="pagination" aria-label="Пагинация">
    <span class="muted">Всего заявок: {{ total }}</span>
    <div class="pagination__pages">
      <BaseButton variant="ghost" size="sm" :disabled="page <= 1" @click="page--">Назад</BaseButton>
      <BaseButton
        v-for="p in props.pages" :key="p" size="sm" :variant="p === page ? 'primary' : 'ghost'"
        :aria-current="p === page ? 'page' : undefined" @click="page = p"
      >{{ p }}</BaseButton>
      <BaseButton variant="ghost" size="sm" :disabled="page >= pages" @click="page++">Вперёд</BaseButton>
    </div>
  </nav>
</template>
