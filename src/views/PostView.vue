<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import MarkdownArticle from '../components/MarkdownArticle.vue'
import NotFoundView from './NotFoundView.vue'
import { getPost, formatDate } from '../lib/posts'

const route = useRoute()
const post = computed(() => getPost(String(route.params.date)))
</script>

<template>
  <div v-if="post" class="post-page">
    <RouterLink class="back-link" to="/">← カレンダーへ戻る</RouterLink>
    <time class="post-date" :datetime="post.date">{{ formatDate(post.date) }}</time>
    <MarkdownArticle :html="post.html" />
  </div>
  <NotFoundView v-else />
</template>
