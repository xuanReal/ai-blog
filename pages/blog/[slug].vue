<template>
  <div v-if="post" class="max-w-5xl mx-auto px-4 sm:px-6 py-8">
    <div class="lg:grid lg:grid-cols-[1fr_220px] lg:gap-10">
      <!-- 主内容 -->
      <article class="min-w-0">
        <!-- 面包屑 -->
        <nav class="flex items-center gap-2 text-sm text-brown-100 mb-6">
          <NuxtLink to="/" class="hover:text-primary-400 transition-colors">🏠 首页</NuxtLink>
          <span>/</span>
          <NuxtLink to="/blog" class="hover:text-primary-400 transition-colors">📝 博客</NuxtLink>
          <span>/</span>
          <span class="text-brown-200 truncate">{{ post.title }}</span>
        </nav>

        <!-- 文章头图 -->
        <div
          v-if="post.cover"
          class="relative h-64 sm:h-80 lg:h-96 rounded-cute-xl overflow-hidden mb-8 shadow-cute-lg"
        >
          <div
            class="w-full h-full bg-cover bg-center"
            :style="{ backgroundImage: `url(${post.cover})` }"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-brown-300/20 to-transparent" />
        </div>

        <!-- 文章元信息 -->
        <header class="mb-8">
          <!-- 分类 -->
          <div v-if="post.category" class="mb-3">
            <span class="cute-tag cute-tag-pink text-sm">
              {{ categoryEmoji }} {{ post.category }}
            </span>
          </div>

          <!-- 标题 -->
          <h1 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brown-300 mb-4 leading-tight">
            {{ post.title }}
          </h1>

          <!-- 摘要 -->
          <p v-if="post.summary" class="text-lg text-brown-100 mb-4 leading-relaxed">
            {{ post.summary }}
          </p>

          <!-- 日期 & 标签 -->
          <div class="flex flex-wrap items-center gap-4">
            <div class="flex items-center gap-1.5 text-sm text-brown-100">
              <span>📅</span>
              <time>{{ formattedDate }}</time>
            </div>
            <div v-if="post.tags?.length" class="flex flex-wrap gap-1.5">
              <span
                v-for="tag in post.tags"
                :key="tag"
                class="cute-tag cute-tag-mint text-xs"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </header>

        <!-- 文章正文 -->
        <div class="prose-cute">
          <ContentRenderer :value="post" />
        </div>

        <!-- 文章底部导航 -->
        <div class="mt-12 pt-8 border-t-2 border-primary-100 flex flex-wrap items-center justify-between gap-4">
          <NuxtLink to="/blog" class="cute-btn cute-btn-outline text-sm">
            ← 返回博客列表
          </NuxtLink>
          <div class="flex items-center gap-2 text-sm text-brown-100">
            <span>觉得有用？</span>
            <button
              class="cute-btn cute-btn-primary cute-btn-sm"
              @click="handleShare"
            >
              分享 📤
            </button>
          </div>
        </div>

        <!-- 评论区 -->
        <CommentSection
          repo=""
          repo-id=""
          category="General"
          category-id=""
        />
      </article>

      <!-- 侧边栏：目录 -->
      <aside class="hidden lg:block">
        <TableOfContents :items="tocItems" />
      </aside>
    </div>
  </div>

  <!-- 加载/不存在 -->
  <div v-else class="text-center py-24">
    <span class="text-5xl block mb-4">🔍</span>
    <h2 class="text-2xl font-bold text-brown-200 mb-2">文章不存在</h2>
    <p class="text-brown-100 mb-4">可能已被移除或链接错误</p>
    <NuxtLink to="/blog" class="cute-btn cute-btn-primary">
      返回博客列表
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

// 获取文章内容
const { data: post } = await useAsyncData(`blog-${slug}`, () =>
  queryContent(`/blog/${slug}`).findOne()
)

// 格式化日期
const formattedDate = computed(() => {
  if (!post.value?.date) return ''
  const d = new Date(post.value.date)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
})

// 分类 emoji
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
  return map[post.value?.category] || '✈️'
})

// 提取文章目录
const tocItems = computed(() => {
  if (!post.value) return []
  const items: { id: string; text: string; depth: number }[] = []
  const body = post.value.body
  if (!body) return []

  // 从渲染后的内容提取 h2/h3
  const headingRegex = /^(#{2,3})\s+(.+)$/gm
  let match: RegExpExecArray | null

  // 用原始内容提取（body 是 AST 对象时的备用方案）
  const rawBody = JSON.stringify(body)

  while ((match = headingRegex.exec(rawBody)) !== null) {
    const depth = match[1].length
    const text = match[2].trim()
    const id = text
      .toLowerCase()
      .replace(/[^\w\u4e00-\u9fff\s-]/g, '')
      .replace(/\s+/g, '-')
    items.push({ id, text, depth })
  }

  return items
})

// 分享
const handleShare = () => {
  if (navigator.share) {
    navigator.share({
      title: post.value?.title,
      url: window.location.href,
    })
  } else {
    navigator.clipboard.writeText(window.location.href)
    alert('链接已复制到剪贴板！🌸')
  }
}

// 页面标题
useHead({
  title: post.value?.title ? `${post.value.title} - 旅行小记` : '旅行小记',
  meta: [
    {
      name: 'description',
      content: post.value?.summary || post.value?.description || '旅行小记博客文章',
    },
  ],
})
</script>
