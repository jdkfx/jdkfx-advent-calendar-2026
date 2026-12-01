<script setup lang="ts">
import Calendar from '../components/Calendar.vue'
import { posts, formatDate } from '../lib/posts'
</script>

<template>
  <section class="intro">
    <h1>jdkfx-advent-calendar-2026</h1>
  </section>
  <Calendar />
  <section class="post-list" aria-labelledby="published-heading">
    <h2 id="published-heading">公開済みリスト <span class="post-count">{{ posts.length }}件</span></h2>
    <ul v-if="posts.length">
      <li v-for="post in posts" :key="post.date">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        <RouterLink :to="`/posts/${post.date}`">{{ post.title }}</RouterLink>
      </li>
    </ul>
    <p v-else>日記はまだ公開されていません。</p>
  </section>
</template>
