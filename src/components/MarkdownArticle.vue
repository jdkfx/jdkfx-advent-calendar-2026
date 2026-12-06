<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { loadTwitterWidgets } from '../lib/twitter'

const props = defineProps<{ html: string }>()
const article = ref<HTMLElement>()

async function renderEmbeds() {
  const element = article.value
  if (!element?.querySelector('blockquote.twitter-tweet')) return

  try {
    const widgets = await loadTwitterWidgets()
    if (article.value === element && element.isConnected) {
      await widgets.load(element)
    }
  } catch {
    // 読み込みに失敗した場合は引用と投稿へのリンクをそのまま表示する。
  }
}

onMounted(renderEmbeds)
watch(() => props.html, renderEmbeds, { flush: 'post' })
</script>

<template>
  <article ref="article" class="markdown-body" v-html="html"></article>
</template>
