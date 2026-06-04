<template>
  <NuxtLink
    :to="`/gallery/${gallery._path?.split('/').pop()}`"
    class="cute-card group block overflow-hidden"
    data-cute-animate
  >
    <!-- 封面图 -->
    <div class="relative h-52 overflow-hidden bg-sky-100">
      <div
        v-if="gallery.cover"
        class="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
        :style="{ backgroundImage: `url(${gallery.cover})` }"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-sky-100 to-lavender-100"
      >
        📸
      </div>

      <!-- 照片数量徽标 -->
      <div
        v-if="photoCount > 0"
        class="absolute top-3 right-3 bg-white/85 backdrop-blur-sm rounded-cute-full px-3 py-1
               text-xs font-semibold text-brown-200 shadow-cute-sm"
      >
        📷 {{ photoCount }}张
      </div>

      <!-- 地点标签 -->
      <span
        v-if="gallery.location"
        class="absolute bottom-3 left-3 cute-tag cute-tag-sky text-xs backdrop-blur-sm"
      >
        📍 {{ gallery.location }}
      </span>
    </div>

    <!-- 内容 -->
    <div class="p-5">
      <h3 class="text-lg font-bold text-brown-200 mb-2 group-hover:text-primary-500 transition-colors duration-200">
        {{ gallery.title }}
      </h3>
      <p class="text-sm text-brown-100 leading-relaxed line-clamp-2">
        {{ gallery.description }}
      </p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  gallery: any
}>()

const photoCount = computed(() => {
  if (Array.isArray(props.gallery.photos)) {
    return props.gallery.photos.length
  }
  return 0
})
</script>
