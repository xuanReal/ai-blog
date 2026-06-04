<template>
  <NuxtLink
    :to="`/blog/${post._path?.split('/').pop()}`"
    class="cute-card group block overflow-hidden"
    data-cute-animate
  >
    <!-- 封面图 -->
    <div class="relative h-48 overflow-hidden bg-primary-100">
      <div
        v-if="post.cover"
        class="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
        :style="{ backgroundImage: `url(${post.cover})` }"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-primary-100 to-primary-200"
      >
        {{ categoryEmoji }}
      </div>
      <!-- 分类标签 -->
      <span
        v-if="post.category"
        class="absolute top-3 left-3 cute-tag cute-tag-pink text-xs backdrop-blur-sm"
      >
        {{ categoryEmoji }} {{ post.category }}
      </span>
    </div>

    <!-- 内容 -->
    <div class="p-5">
      <!-- 日期 -->
      <div class="flex items-center gap-2 text-xs text-brown-100 mb-2">
        <span>📅</span>
        <time>{{ formattedDate }}</time>
      </div>

      <!-- 标题 -->
      <h3 class="text-lg font-bold text-brown-200 mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors duration-200">
        {{ post.title }}
      </h3>

      <!-- 摘要 -->
      <p class="text-sm text-brown-100 leading-relaxed line-clamp-2 mb-3">
        {{ post.summary || post.description }}
      </p>

      <!-- 标签 -->
      <div v-if="post.tags?.length" class="flex flex-wrap gap-1.5">
        <span
          v-for="tag in post.tags.slice(0, 3)"
          :key="tag"
          class="cute-tag cute-tag-mint text-xs"
        >
          {{ tag }}
        </span>
        <span
          v-if="post.tags.length > 3"
          class="text-xs text-brown-100/60"
        >
          +{{ post.tags.length - 3 }}
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  post: any
}>()

const formattedDate = computed(() => {
  if (!props.post.date) return ''
  const d = new Date(props.post.date)
  const year = d.getFullYear()
  const month = d.getMonth() + 1
  const day = d.getDate()
  return `${year}年${month}月${day}日`
})

const categoryEmoji = computed(() => {
  const map: Record<string, string> = {
    '日本旅行': '🗾',
    '国内旅行': '🏔️',
    '东南亚旅行': '🌴',
    '欧洲旅行': '🏰',
    '美食探店': '🍜',
    '旅行攻略': '📖',
    '住宿体验': '🏨',
  }
  return map[props.post.category] || '✈️'
})
</script>
