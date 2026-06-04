<template>
  <div class="cute-container py-8 md:py-12">
    <!-- 加载中 -->
    <div v-if="!gallery" class="text-center py-20">
      <div class="text-5xl animate-bounce mb-4">✈️</div>
      <p class="text-brown-100">正在加载相册...</p>
    </div>

    <template v-else>
      <!-- 面包屑 -->
      <nav class="flex items-center gap-2 text-sm text-brown-100 mb-6" data-cute-animate>
        <NuxtLink to="/" class="hover:text-primary-400 transition-colors">🏠 首页</NuxtLink>
        <span>/</span>
        <NuxtLink to="/gallery" class="hover:text-primary-400 transition-colors">📸 相册</NuxtLink>
        <span>/</span>
        <span class="text-brown-200 font-medium">{{ gallery.title }}</span>
      </nav>

      <!-- 相册头部 -->
      <div class="mb-8" data-cute-animate>
        <!-- 封面大图 -->
        <div class="relative h-48 md:h-72 rounded-cute-xl overflow-hidden mb-6">
          <div
            v-if="gallery.cover"
            class="w-full h-full bg-cover bg-center"
            :style="{ backgroundImage: `url(${gallery.cover})` }"
          />
          <div
            v-else
            class="w-full h-full flex items-center justify-center text-7xl
                   bg-gradient-to-br from-sky-100 via-lavender-50 to-primary-100"
          >
            📸
          </div>
          <!-- 底部渐变 -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <!-- 信息覆盖 -->
          <div class="absolute bottom-0 left-0 right-0 p-6">
            <h1 class="text-2xl md:text-3xl font-extrabold text-white drop-shadow-lg mb-2">
              {{ gallery.title }}
            </h1>
            <div class="flex flex-wrap items-center gap-3">
              <span v-if="gallery.location" class="cute-tag cute-tag-sky text-xs backdrop-blur-sm">
                📍 {{ gallery.location }}
              </span>
              <span v-if="photos.length > 0" class="cute-tag cute-tag-cream text-xs backdrop-blur-sm">
                📷 {{ photos.length }}张照片
              </span>
              <span v-if="gallery.date" class="cute-date-badge text-xs text-white/90 bg-black/20 backdrop-blur-sm">
                📅 {{ formatDate(gallery.date) }}
              </span>
            </div>
          </div>
        </div>

        <!-- 描述 -->
        <p v-if="gallery.description" class="text-brown-200 text-cute-lg leading-relaxed mb-4">
          {{ gallery.description }}
        </p>

        <!-- 分割线 -->
        <div class="cute-divider-wave" />
      </div>

      <!-- 照片网格 -->
      <div class="mb-10">
        <h2 class="text-cute-xl font-bold text-brown-300 mb-5 flex items-center gap-2">
          <span>🖼️</span>
          <span>全部照片</span>
          <span class="text-sm font-normal text-brown-100">({{ photos.length }}张)</span>
        </h2>
        <GalleryGrid :photos="photos" />
      </div>

      <!-- 正文描述 -->
      <div v-if="gallery.body" class="prose-cute max-w-3xl mx-auto mb-10" data-cute-animate>
        <ContentRenderer :value="gallery" />
      </div>

      <!-- 底部操作 -->
      <div class="flex items-center justify-between border-t border-primary-100 pt-6" data-cute-animate>
        <NuxtLink
          to="/gallery"
          class="cute-btn-ghost"
        >
          ← 返回相册列表
        </NuxtLink>
        <button
          class="cute-btn-ghost"
          @click="shareAlbum"
        >
          📤 分享相册
        </button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatDate } from '~/utils/format'

const route = useRoute()
const slug = route.params.slug as string

const { data: gallery } = await useAsyncData(
  `gallery-${slug}`,
  () => queryContent(`/gallery/${slug}`).findOne()
)

// 如果找不到文章，抛出404
if (!gallery.value) {
  throw createError({ statusCode: 404, statusMessage: '相册不存在' })
}

const photos = computed(() => {
  if (Array.isArray(gallery.value?.photos)) {
    return gallery.value.photos
  }
  return []
})

function shareAlbum() {
  const url = window.location.href
  const title = `${gallery.value?.title} - 旅行小记`

  if (navigator.share) {
    navigator.share({ title, url }).catch(() => {})
  } else {
    navigator.clipboard.writeText(url).then(() => {
      alert('链接已复制到剪贴板！')
    }).catch(() => {
      alert('分享链接：' + url)
    })
  }
}

useHead({
  title: `${gallery.value?.title || '相册'} 📸 - 旅行小记`,
  meta: [
    { name: 'description', content: gallery.value?.description || '' },
  ],
})
</script>
