<template>
  <div class="min-h-screen flex flex-col bg-gradient-cute relative overflow-hidden">
    <CuteDecoration />
    <AppHeader @search-toggle="toggleSearch" />

    <!-- 主内容区域 -->
    <main class="flex-1 pt-20 pb-12 relative z-10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <slot />
      </div>
    </main>

    <AppFooter />

    <!-- 回到顶部按钮 -->
    <button
      v-show="showBackTop"
      @click="scrollToTop"
      class="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-cute-full bg-gradient-cute shadow-cute-lg hover:shadow-cute-xl
             flex items-center justify-center text-white text-xl transition-all duration-300
             hover:scale-110 active:scale-95 animate-bounce-cute"
      aria-label="回到顶部"
    >
      ✈️
    </button>
  </div>
</template>

<script setup lang="ts">
const showBackTop = ref(false)

const toggleSearch = inject<() => void>('toggleSearch', () => {})

const handleScroll = () => {
  showBackTop.value = window.scrollY > 400
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
