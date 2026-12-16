<script setup lang="ts">
import type { SupportRequest } from '~/types'
defineProps<{ items: SupportRequest[] }>()
</script>

<template>
  <div>
    <!-- Планшет / desktop: таблица -->
    <div class="only-desktop table-wrap">
      <table class="table">
        <caption class="sr-only">Список заявок</caption>
        <thead>
          <tr>
            <th scope="col">№</th>
            <th scope="col">Тема</th>
            <th scope="col">Клиент</th>
            <th scope="col">Исполнитель</th>
            <th scope="col">Статус</th>
            <th scope="col">Приоритет</th>
            <th scope="col">Обновлено</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in items" :key="r.id">
            <td class="muted">{{ r.number }}</td>
            <td><NuxtLink class="row-link" :to="`/requests/${r.id}`">{{ r.title }}</NuxtLink></td>
            <td>{{ r.client }}</td>
            <td>{{ r.assignee }}</td>
            <td><StatusBadge :status="r.status" /></td>
            <td><PriorityBadge :priority="r.priority" /></td>
            <td class="muted">{{ formatDateTime(r.updatedAt) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- Мобильная ширина: карточки -->
    <ul class="only-mobile" aria-label="Список заявок">
      <li v-for="r in items" :key="r.id"><RequestCard :request="r" /></li>
    </ul>
  </div>
</template>
