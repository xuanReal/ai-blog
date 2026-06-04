<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <section class="text-center py-8" data-cute-animate>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-brown-200 mb-3">
        📝 博客文章
      </h1>
      <p class="text-brown-100 max-w-xl mx-auto">
        记录旅途中的美好瞬间，分享每一座城市的故事 🌸
      </p>
    </section>

    <!-- 筛选栏 -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="cute-card p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <!-- 搜索框 -->
        <div class="relative flex-1 max-w-sm">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-sm">🔍</span>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索文章..."
            class="cute-input pl-9 text-sm"
          />
        </div>

        <!-- 分类筛选 -->
        <div class="flex flex-wrap gap-2">
          <button
            @click="activeCategory = ''"
            class="cute-tag text-xs transition-all"
            :class="activeCategory === '' ? 'cute-tag-pink' : 'cute-tag-mint'"
          >
            全部
          </button>
          <button
            v-for="cat in categories"
            :key="cat"
            @click="activeCategory = cat"
            class="cute-tag text-xs transition-all"
            :class="activeCategory === cat ? 'cute-tag-pink' : 'cute-tag-mint'"
          >
            {{ getCategoryEmoji(cat) }} {{ cat }}
          </button>
        </div>
      </div>
    </section>

    <!-- 文章列表 -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6">
      <!-- 搜索结果提示 -->
      <div v-if="searchQuery" class="mb-4 text-sm text-brown-100">
        搜索 "<span class="font-semibold text-brown-200">{{ searchQuery }}</span>"，
        找到 <span class="font-semibold text-primary-400">{{ filteredPosts.length }}</span> 篇文章
      </div>

      <div v-if="filteredPosts.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <BlogCard
          v-for="post in filteredPosts"
          :key="post._path"
          :post="post"
        />
      </div>

      <!-- 空状态 -->
      <div v-else class="text-center py-16">
        <span class="text-5xl block mb-4">📭</span>
        <h3 class="text-xl font-bold text-brown-200 mb-2">没有找到相关文章</h3>
        <p class="text-brown-100 mb-4">
          换个关键词或分类试试看吧～
        </p>
        <button
          @click="searchQuery = ''; activeCategory = ''"
          class="cute-btn cute-btn-outline text-sm"
        >
          清除筛选 🔄
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { getCategoryEmoji } from '~/utils/format'

const route = useRoute()
const searchQuery = ref((route.query.q as string) || '')
const activeCategory = ref('')

// 所有文章
const { data: allPosts } = await useAsyncData('blog-all', () =>
  queryContent('/blog').sort({ date: -1 }).find()
)

// 提取所有分类
const categories = computed(() => {
  const cats = new Set<string>()
  allPosts.value?.forEach((p: any) => {
    if (p.category) cats.add(p.category)
  })
  return Array.from(cats)
})

// 筛选后的文章
const filteredPosts = computed(() => {
  let posts = allPosts.value || []

  // 按分类筛选
  if (activeCategory.value) {
    posts = posts.filter((p: any) => p.category === activeCategory.value)
  }

  // 按搜索词筛选
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase()
    posts = posts.filter((p: any) => {
      return (
        p.title?.toLowerCase().includes(q) ||
        p.summary?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.tags?.some((t: string) => t.toLowerCase().includes(q))
      )
    })
  }

  return posts
})

// 响应 URL 查询参数
watch(() => route.query.tag, (tag) => {
  if (tag) {
    searchQuery.value = tag as string
  }
}, { immediate: true })
</script>
