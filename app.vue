<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>

  <!-- 全局搜索弹窗 -->
  <SearchModal
    :is-open="searchOpen"
    @close="searchOpen = false"
  />
</template>

<script setup lang="ts">
const searchOpen = ref(false)

// 全局 Ctrl+K 快捷键
function handleGlobalKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    searchOpen.value = !searchOpen.value
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleGlobalKeydown)
})

provide('searchOpen', searchOpen)
provide('toggleSearch', () => {
  searchOpen.value = !searchOpen.value
})
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
