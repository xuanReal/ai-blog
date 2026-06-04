<template>
  <div>
    <!-- 照片网格 -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 md:gap-4">
      <div
        v-for="(photo, index) in photos"
        :key="index"
        class="group relative aspect-square overflow-hidden rounded-cute-lg cursor-pointer"
        data-cute-animate
        @click="openLightbox(index)"
      >
        <div
          class="w-full h-full bg-cover bg-center transition-all duration-500 group-hover:scale-110"
          :style="{ backgroundImage: `url(${photo.src})` }"
        />
        <!-- 无图fallback -->
        <div
          v-if="!photo.src"
          class="w-full h-full flex items-center justify-center bg-gradient-to-br from-sky-100 to-lavender-100 text-3xl"
        >
          🖼️
        </div>
        <!-- 悬停遮罩 -->
        <div
          class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent
                 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                 flex flex-col justify-end p-3"
        >
          <p v-if="photo.caption" class="text-white text-sm font-medium drop-shadow-md">
            {{ photo.caption }}
          </p>
        </div>
        <!-- 编号标签 -->
        <div
          class="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-cute-full
                 w-7 h-7 flex items-center justify-center text-xs font-bold text-brown-200
                 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          {{ index + 1 }}
        </div>
      </div>
    </div>

    <!-- 灯箱 -->
    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="lightboxOpen"
          class="fixed inset-0 z-50 flex items-center justify-center"
          @click.self="closeLightbox"
        >
          <!-- 遮罩 -->
          <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="closeLightbox" />

          <!-- 内容 -->
          <div class="relative z-10 w-full h-full flex flex-col items-center justify-center p-4 md:p-8">
            <!-- 顶部栏 -->
            <div class="absolute top-0 left-0 right-0 flex items-center justify-between p-4 z-20">
              <div class="text-white/90 text-sm font-medium bg-black/30 backdrop-blur-sm rounded-cute px-4 py-2">
                {{ currentIndex + 1 }} / {{ photos.length }}
              </div>
              <div class="flex items-center gap-2">
                <button
                  class="w-10 h-10 flex items-center justify-center rounded-cute-full
                         bg-black/30 backdrop-blur-sm text-white hover:bg-white/20
                         transition-all duration-200 cursor-pointer"
                  title="缩小（暂不支持）"
                >
                  <span class="text-lg">🔍</span>
                </button>
                <button
                  class="w-10 h-10 flex items-center justify-center rounded-cute-full
                         bg-black/30 backdrop-blur-sm text-white hover:bg-white/20
                         transition-all duration-200 cursor-pointer"
                  @click="closeLightbox"
                >
                  <span class="text-xl">✕</span>
                </button>
              </div>
            </div>

            <!-- 图片区域 -->
            <div class="relative w-full max-w-5xl max-h-[75vh] flex items-center justify-center">
              <Transition :name="slideDirection" mode="out-in">
                <div :key="currentIndex" class="flex flex-col items-center">
                  <img
                    v-if="currentPhoto?.src"
                    :src="currentPhoto.src"
                    :alt="currentPhoto?.alt || ''"
                    class="max-w-full max-h-[65vh] object-contain rounded-cute-lg shadow-2xl"
                  />
                  <div
                    v-else
                    class="w-96 h-64 flex items-center justify-center
                           bg-gradient-to-br from-sky-100 to-lavender-100
                           rounded-cute-lg text-6xl"
                  >
                    🖼️
                  </div>
                  <!-- 标题 -->
                  <div
                    v-if="currentPhoto?.caption"
                    class="mt-4 text-center"
                  >
                    <p class="text-white text-lg font-semibold drop-shadow-md">
                      {{ currentPhoto.caption }}
                    </p>
                  </div>
                </div>
              </Transition>
            </div>

            <!-- 上一张 -->
            <button
              v-if="photos.length > 1"
              class="absolute left-2 md:left-6 top-1/2 -translate-y-1/2
                     w-12 h-12 flex items-center justify-center rounded-cute-full
                     bg-black/30 backdrop-blur-sm text-white text-2xl
                     hover:bg-white/20 transition-all duration-200 cursor-pointer"
              @click="prevPhoto"
            >
              ‹
            </button>

            <!-- 下一张 -->
            <button
              v-if="photos.length > 1"
              class="absolute right-2 md:right-6 top-1/2 -translate-y-1/2
                     w-12 h-12 flex items-center justify-center rounded-cute-full
                     bg-black/30 backdrop-blur-sm text-white text-2xl
                     hover:bg-white/20 transition-all duration-200 cursor-pointer"
              @click="nextPhoto"
            >
              ›
            </button>

            <!-- 底部缩略图条 -->
            <div
              v-if="photos.length > 1"
              class="absolute bottom-4 left-0 right-0 flex justify-center"
            >
              <div class="flex gap-2 p-2 bg-black/30 backdrop-blur-sm rounded-cute-lg overflow-x-auto max-w-[90vw]">
                <button
                  v-for="(photo, idx) in photos"
                  :key="idx"
                  class="w-12 h-12 md:w-14 md:h-14 rounded-cute overflow-hidden flex-shrink-0
                         ring-2 transition-all duration-200 cursor-pointer"
                  :class="idx === currentIndex
                    ? 'ring-primary-400 opacity-100 scale-110'
                    : 'ring-transparent opacity-60 hover:opacity-80'"
                  @click="goToPhoto(idx)"
                >
                  <div
                    v-if="photo.src"
                    class="w-full h-full bg-cover bg-center"
                    :style="{ backgroundImage: `url(${photo.src})` }"
                  />
                  <div
                    v-else
                    class="w-full h-full bg-gradient-to-br from-sky-100 to-lavender-100 flex items-center justify-center text-xs"
                  >
                    🖼️
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

interface Photo {
  src: string
  alt?: string
  caption?: string
}

const props = defineProps<{
  photos: Photo[]
}>()

const lightboxOpen = ref(false)
const currentIndex = ref(0)
const slideDirection = ref('slide-left')

const currentPhoto = computed(() => props.photos[currentIndex.value])

function openLightbox(index: number) {
  currentIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

function closeLightbox() {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

function nextPhoto() {
  slideDirection.value = 'slide-left'
  currentIndex.value = (currentIndex.value + 1) % props.photos.length
}

function prevPhoto() {
  slideDirection.value = 'slide-right'
  currentIndex.value = (currentIndex.value - 1 + props.photos.length) % props.photos.length
}

function goToPhoto(index: number) {
  slideDirection.value = index > currentIndex.value ? 'slide-left' : 'slide-right'
  currentIndex.value = index
}

function handleKeydown(e: KeyboardEvent) {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextPhoto()
  if (e.key === 'ArrowLeft') prevPhoto()
}

// 触摸滑动支持
let touchStartX = 0
let touchEndX = 0

function handleTouchStart(e: TouchEvent) {
  touchStartX = e.changedTouches[0].screenX
}

function handleTouchEnd(e: TouchEvent) {
  touchEndX = e.changedTouches[0].screenX
  const diff = touchStartX - touchEndX
  if (Math.abs(diff) > 50) {
    if (diff > 0) nextPhoto()
    else prevPhoto()
  }
}

watch(lightboxOpen, (val) => {
  if (val) {
    document.addEventListener('keydown', handleKeydown)
    document.addEventListener('touchstart', handleTouchStart, { passive: true })
    document.addEventListener('touchend', handleTouchEnd, { passive: true })
  } else {
    document.removeEventListener('keydown', handleKeydown)
    document.removeEventListener('touchstart', handleTouchStart)
    document.removeEventListener('touchend', handleTouchEnd)
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('touchstart', handleTouchStart)
  document.removeEventListener('touchend', handleTouchEnd)
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* 灯箱过渡 */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}
.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

/* 左滑 */
.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.25s ease;
}
.slide-left-enter-from {
  opacity: 0;
  transform: translateX(30px);
}
.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

/* 右滑 */
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.25s ease;
}
.slide-right-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}
.slide-right-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
