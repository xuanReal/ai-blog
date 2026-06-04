<template>
  <div class="cute-container py-8 md:py-12">
    <!-- 页面头部 -->
    <div class="text-center mb-10" data-cute-animate>
      <h1 class="text-cute-3xl md:text-cute-4xl font-extrabold text-brown-300 mb-3">
        📸 旅行相册
      </h1>
      <p class="text-brown-100 text-cute-lg max-w-lg mx-auto">
        用镜头记录每一段旅程，让美好永不褪色
      </p>
      <div class="cute-divider-wave mt-6" />
    </div>

    <!-- 加载中 -->
    <div v-if="pending" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 3" :key="i" class="cute-card overflow-hidden animate-pulse">
        <div class="h-52 shimmer" />
        <div class="p-5 space-y-3">
          <div class="h-5 bg-primary-100 rounded w-2/3" />
          <div class="h-4 bg-primary-50 rounded w-full" />
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div
      v-else-if="!galleries || galleries.length === 0"
      class="text-center py-20"
    >
      <div class="text-6xl mb-4">🏜️</div>
      <h3 class="text-cute-xl font-bold text-brown-200 mb-2">还没有相册</h3>
      <p class="text-brown-100">快去旅行，用镜头记录美好吧！</p>
    </div>

    <!-- 相册网格 -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <GalleryCard
        v-for="gallery in galleries"
        :key="gallery._path"
        :gallery="gallery"
      />
    </div>

    <!-- 底部装饰 -->
    <div class="text-center mt-12">
      <p class="text-brown-100 text-sm">
        🌈 每一张照片，都是一段故事的开始
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const { data: galleries, pending } = await useLazyAsyncData(
  'galleries',
  () => queryContent('/gallery').sort({ date: -1 }).find()
)

useHead({
  title: '旅行相册 📸 - 旅行小记',
  meta: [
    { name: 'description', content: '用镜头记录每一段旅程，让美好永不褪色' },
  ],
})
</script>
