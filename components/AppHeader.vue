<template>
  <header
    class="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-white/75 border-b-2 border-primary-100/50 transition-all duration-300"
    :class="{ 'shadow-cute-md': isScrolled }"
  >
    <nav class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2 group">
        <span class="text-2xl transition-transform duration-300 group-hover:scale-125 group-hover:-translate-y-1 inline-block">
          ✈️
        </span>
        <span class="text-xl font-extrabold text-gradient">
          旅行小记
        </span>
      </NuxtLink>

      <!-- 桌面端导航 -->
      <div class="hidden md:flex items-center gap-1">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link px-4 py-2 rounded-cute-lg font-semibold text-brown-200 transition-all duration-200
                 hover:text-primary-500 hover:bg-primary-50/60 relative"
          :class="{ 'text-primary-500 bg-primary-50': isActive(item.path) }"
        >
          <span class="mr-1.5">{{ item.icon }}</span>
          {{ item.label }}
          <span
            v-if="isActive(item.path)"
            class="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gradient-cute rounded-full"
          />
        </NuxtLink>
      </div>

      <!-- 右侧操作区 -->
      <div class="flex items-center gap-3">
        <!-- 搜索按钮 -->
        <button
          @click="emitSearchToggle"
          class="w-10 h-10 rounded-cute-full flex items-center justify-center text-brown-200
                 hover:bg-primary-50 hover:text-primary-500 transition-all duration-200 hover:scale-110 active:scale-95"
          aria-label="搜索"
        >
          <span class="text-lg">🔍</span>
        </button>

        <!-- 移动端菜单按钮 -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden w-10 h-10 rounded-cute-full flex items-center justify-center text-brown-200
                 hover:bg-primary-50 hover:text-primary-500 transition-all duration-200"
          aria-label="菜单"
        >
          <span class="text-lg">{{ mobileMenuOpen ? '✕' : '☰' }}</span>
        </button>
      </div>
    </nav>

    <!-- 移动端展开菜单 -->
    <Transition name="slide-down">
      <div
        v-if="mobileMenuOpen"
        class="md:hidden bg-white/95 backdrop-blur-xl border-t border-primary-100/50 shadow-cute-lg"
      >
        <div class="px-4 py-3 space-y-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            @click="mobileMenuOpen = false"
            class="flex items-center gap-3 px-4 py-3 rounded-cute-lg font-semibold text-brown-200
                   transition-all duration-200 hover:bg-primary-50 hover:text-primary-500"
            :class="{ 'bg-primary-50 text-primary-500': isActive(item.path) }"
          >
            <span class="text-xl">{{ item.icon }}</span>
            {{ item.label }}
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

const emit = defineEmits<{
  searchToggle: []
}>()

const emitSearchToggle = () => emit('searchToggle')

const navItems = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/blog', label: '博客', icon: '📝' },
  { path: '/gallery', label: '相册', icon: '📸' },
  { path: '/about', label: '关于', icon: '🌸' },
]

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 10
}

// 监听路由变化关闭移动菜单
watch(() => route.path, () => {
  mobileMenuOpen.value = false
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
