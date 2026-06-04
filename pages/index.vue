<template>
  <div class="space-y-16 sm:space-y-24 pb-8">
    <!-- ====== Hero 横幅 ====== -->
    <section class="relative py-16 sm:py-24 lg:py-32 text-center overflow-hidden">
      <!-- 背景装饰 -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-10 left-[10%] w-24 h-24 rounded-cute-full bg-primary-200/30 blur-3xl animate-float-slow" />
        <div class="absolute top-20 right-[15%] w-32 h-32 rounded-cute-full bg-sky-200/30 blur-3xl animate-float animation-delay-500" />
        <div class="absolute bottom-10 left-[30%] w-20 h-20 rounded-cute-full bg-lavender-200/30 blur-3xl animate-float-delay" />
        <div class="absolute bottom-20 right-[20%] w-16 h-16 rounded-cute-full bg-yellow-200/20 blur-3xl animate-bounce-gentle" />
      </div>

      <div class="relative z-10 max-w-3xl mx-auto px-4">
        <!-- 主标语 -->
        <div class="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-cute-full px-5 py-2 mb-6 shadow-cute-sm">
          <span class="animate-bounce-cute">🌸</span>
          <span class="text-sm font-semibold text-brown-100">探索世界，收藏美好</span>
          <span class="animate-bounce-cute animation-delay-300">🌸</span>
        </div>

        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
          <span class="text-gradient">旅行小记</span>
          <span class="inline-block animate-bounce-cute animation-delay-200 ml-2">✈️</span>
        </h1>

        <p class="text-lg sm:text-xl text-brown-100 max-w-2xl mx-auto mb-8 leading-relaxed">
          从京都的千年古寺到成都的麻辣火锅<br class="hidden sm:block" />
          用文字和镜头，记录旅途中的每一个心动瞬间 🌸
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NuxtLink
            to="/blog"
            class="cute-btn cute-btn-primary text-base px-8 py-3"
          >
            📝 阅读博客
          </NuxtLink>
          <NuxtLink
            to="/gallery"
            class="cute-btn cute-btn-outline text-base px-8 py-3"
          >
            📸 浏览相册
          </NuxtLink>
        </div>

        <!-- 滚动提示 -->
        <div class="mt-12 animate-bounce-cute">
          <span class="text-2xl text-primary-300">↓</span>
        </div>
      </div>
    </section>

    <!-- ====== 统计条 ====== -->
    <section class="max-w-4xl mx-auto px-4">
      <div class="cute-card bg-gradient-to-r from-primary-50 via-white to-sky-50 p-6 sm:p-8">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="text-center"
            data-cute-animate
          >
            <div class="text-2xl sm:text-3xl font-extrabold text-gradient mb-1">
              {{ stat.value }}
            </div>
            <div class="text-xs sm:text-sm text-brown-100 font-medium">
              {{ stat.icon }} {{ stat.label }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 最新文章 ====== -->
    <section>
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <!-- 区块标题 -->
        <div class="flex items-center justify-between mb-8" data-cute-animate>
          <div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-brown-200 flex items-center gap-2">
              <span class="text-3xl">📝</span> 最新文章
            </h2>
            <p class="text-sm text-brown-100 mt-1">记录旅途中的点点滴滴</p>
          </div>
          <NuxtLink
            to="/blog"
            class="cute-btn cute-btn-outline text-sm hidden sm:inline-flex"
          >
            查看全部 →
          </NuxtLink>
        </div>

        <!-- 文章网格 -->
        <div v-if="posts.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <BlogCard
            v-for="post in posts.slice(0, 6)"
            :key="post._path"
            :post="post"
          />
        </div>
        <div v-else class="text-center py-12 text-brown-100">
          <span class="text-4xl block mb-3">📭</span>
          <p>还没有文章哦，快去写第一篇吧！</p>
        </div>

        <!-- 移动端查看全部 -->
        <div class="mt-6 text-center sm:hidden">
          <NuxtLink to="/blog" class="cute-btn cute-btn-outline text-sm">
            查看全部文章 →
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ====== 精选相册 ====== -->
    <section>
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="flex items-center justify-between mb-8" data-cute-animate>
          <div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-brown-200 flex items-center gap-2">
              <span class="text-3xl">📸</span> 精选相册
            </h2>
            <p class="text-sm text-brown-100 mt-1">用镜头定格旅途美景</p>
          </div>
          <NuxtLink
            to="/gallery"
            class="cute-btn cute-btn-outline text-sm hidden sm:inline-flex"
          >
            查看全部 →
          </NuxtLink>
        </div>

        <div v-if="galleries.length" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <GalleryCard
            v-for="gallery in galleries.slice(0, 4)"
            :key="gallery._path"
            :gallery="gallery"
          />
        </div>
        <div v-else class="text-center py-12 text-brown-100">
          <span class="text-4xl block mb-3">📸</span>
          <p>还没有相册哦，快去上传照片吧！</p>
        </div>

        <div class="mt-6 text-center sm:hidden">
          <NuxtLink to="/gallery" class="cute-btn cute-btn-outline text-sm">
            查看全部相册 →
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ====== 旅行金句 / 宣言 ====== -->
    <section class="max-w-3xl mx-auto px-4">
      <div class="cute-card bg-gradient-to-r from-lavender-50 via-white to-primary-50 p-8 sm:p-12 text-center" data-cute-animate>
        <p class="text-4xl mb-4">🌍</p>
        <blockquote class="text-lg sm:text-xl font-semibold text-brown-200 italic leading-relaxed mb-3">
          "旅行不是为了逃离，而是为了更好地归来。"
        </blockquote>
        <p class="text-sm text-brown-100">
          每一段旅程，都让生活更可爱一点点 💖
        </p>
      </div>
    </section>

    <!-- ====== 热门标签云 ====== -->
    <section class="max-w-4xl mx-auto px-4" data-cute-animate>
      <h3 class="text-xl font-bold text-brown-200 text-center mb-6">
        🏷️ 热门话题
      </h3>
      <div class="flex flex-wrap justify-center gap-2">
        <NuxtLink
          v-for="tag in allTags"
          :key="tag.name"
          :to="`/blog?tag=${tag.name}`"
          class="cute-tag cursor-pointer transition-all duration-200 hover:scale-110 hover:shadow-cute-sm"
          :class="tag.colorClass"
          :style="{ fontSize: `${tag.size}rem` }"
        >
          {{ tag.name }}
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// 统计数 据
const stats = [
  { icon: '🌍', label: '旅行目的地', value: '12+' },
  { icon: '📝', label: '博客文章', value: '24+' },
  { icon: '📸', label: '精彩照片', value: '500+' },
  { icon: '☕', label: '喝过的咖啡', value: '99+' },
]

// 获取博客文章
const { data: posts } = await useAsyncData('home-blogs', () =>
  queryContent('/blog').sort({ date: -1 }).limit(6).find()
)

// 获取相册
const { data: galleries } = await useAsyncData('home-galleries', () =>
  queryContent('/gallery').sort({ date: -1 }).limit(4).find()
)

// 热门标签
const tagColors = [
  'cute-tag-pink',
  'cute-tag-mint',
  'cute-tag-sky',
  'cute-tag-lavender',
  'cute-tag-yellow',
]

const rawTags = ['日本', '京都', '美食', '成都', '火锅', '和服', '古寺', '川菜', '抹茶', '熊猫', '海岛', '徒步']

const allTags = rawTags.map((name, i) => ({
  name,
  size: 0.75 + Math.random() * 0.35,
  colorClass: tagColors[i % tagColors.length],
}))
</script>
