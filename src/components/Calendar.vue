<script setup lang="ts">
import { posts } from '../lib/posts'

const weekdays = ['日', '月', '火', '水', '木', '金', '土']
const firstWeekday = new Date(2026, 11, 1).getDay()
const published = new Map(posts.map((post) => [Number(post.date.slice(-2)), post]))
const cells = Array.from({ length: Math.ceil((firstWeekday + 31) / 7) * 7 }, (_, index) => {
  const day = index - firstWeekday + 1
  return day >= 1 && day <= 31 ? day : null
})
</script>

<template>
  <table class="calendar">
    <thead><tr><th v-for="weekday in weekdays" :key="weekday" scope="col">{{ weekday }}</th></tr></thead>
    <tbody>
      <tr v-for="week in cells.length / 7" :key="week">
        <td v-for="(day, index) in cells.slice((week - 1) * 7, week * 7)" :key="index" :class="{ published: day !== null && published.has(day) }">
          <RouterLink v-if="day !== null && published.has(day)" :to="`/posts/${published.get(day)!.date}`" :aria-label="`12月${day}日：${published.get(day)!.title}`">
            <span>{{ day }}</span><span class="day-marker" aria-hidden="true">🎄</span>
          </RouterLink>
          <span v-else-if="day !== null" class="day-number">{{ day }}</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>
