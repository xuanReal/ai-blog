<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="fixed inset-0 z-50 flex items-start justify-center pt-[10vh]" @click.self="close">
        <!-- 遮罩 -->
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="close" />

        <!-- 弹窗 -->
        <div class="relative z-10 w-full max-w-2xl mx-4 bg-white rounded-cute-xl shadow-cute-xl overflow-hidden">
          <!-- 搜索输入 -->
          <div class="flex items-center gap-3 px-5 py-4 border-b-2 border-primary-100">
            <span class="text-xl text-primary-400">🔍</span>
            <input
              ref="inputRef"
              v-model="searchQuery"
              type="text"
              placeholder="搜索文章标题、内容、标签..."
              class="flex-1 bg-transparent text-brown-300 text-lg outline-none placeholder-brown-100"
              @keydown.escape="close"
            />
            <button
              v-if="searchQuery"
              @click="searchQuery = ''"
              class="text-brown-100 hover:text-brown-200 transition-colors text-sm cursor-pointer"
            >
              ✕ 清空
            </button>
            <kbd class="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs bg-primary-50 text-brown-100 border border-primary-100">
              ESC
            </kbd>
          </div>

          <!-- 搜索结果 -->
          <div class="max-h-[60vh] overflow-y-auto">
            <!-- 空状态 - 未输入 -->
            <div v-if="!searchQuery.trim()" class="p-8 text-center">
              <div class="text-4xl mb-3">🔎</div>
              <p class="text-brown-100">输入关键词开始搜索</p>
              <div class="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  v-for="tag in quickTags"
                  :key="tag"
                  @click="searchQuery = tag"
                  class="cute-tag cute-tag-pink text-xs cursor-pointer"
                >
                  {{ tag }}
                </button>
              </div>
            </div>

            <!-- 搜索中 -->
            <div v-else-if="isSearching" class="p-8 text-center">
              <div class="text-3xl animate-bounce mb-3">⏳</div>
              <p class="text-brown-100">搜索中...</p>
            </div>

            <!-- 有结果 -->
            <div v-else-if="results.length > 0" class="py-2">
              <div class="px-5 py-2 text-xs text-brown-100 font-medium">
                找到 {{ results.length }} 篇相关文章
              </div>
              <NuxtLink
                v-for="item in results"
                :key="item._path"
                :to="item._path"
                class="flex items-start gap-4 px-5 py-3 hover:bg-primary-50/60 transition-colors duration-150 group"
                @click="close"
              >
                <!-- 封面缩略图 -->
                <div
                  class="w-14 h-14 rounded-cute bg-cover bg-center flex-shrink-0 shadow-cute-sm"
                  :class="item.cover ? '' : 'bg-gradient-to-br from-sky-100 to-lavender-100 flex items-center justify-center'"
                  :style="item.cover ? { backgroundImage: `url(${item.cover})` } : {}"
                >
                  <span v-if="!item.cover" class="text-xl">📄</span>
                </div>
                <!-- 文字 -->
                <div class="flex-1 min-w-0">
                  <h4 class="font-semibold text-brown-300 group-hover:text-primary-500 transition-colors truncate">
                    {{ item.title }}
                  </h4>
                  <p class="text-sm text-brown-100 line-clamp-1 mt-0.5">
                    {{ item.summary || item.description || '' }}
                  </p>
                  <div class="flex items-center gap-2 mt-1.5">
                    <span v-if="item.category" class="text-xs text-primary-400 bg-primary-50 px-2 py-0.5 rounded-cute-full">
                      {{ item.category }}
                    </span>
                    <span v-if="item.date" class="text-xs text-brown-100">
                      {{ formatDate(item.date) }}
                    </span>
                  </div>
                </div>
                <span class="text-brown-100 group-hover:text-primary-400 transition-colors mt-1">→</span>
              </NuxtLink>
            </div>

            <!-- 无结果 -->
            <div v-else class="p-8 text-center">
              <div class="text-4xl mb-3">🤷</div>
              <p class="text-brown-200 font-semibold mb-1">没有找到相关内容</p>
              <p class="text-sm text-brown-100">试试换个关键词？</p>
            </div>
          </div>

          <!-- 底部快捷键提示 -->
          <div class="px-5 py-3 border-t border-primary-50 flex items-center justify-between text-xs text-brown-100">
            <div class="flex items-center gap-4">
              <span class="flex items-center gap-1">
                <kbd class="px-1.5 py-0.5 bg-primary-50 rounded text-xs border border-primary-100">↑↓</kbd>
                导航
              </span>
              <span class="flex items-center gap-1">
                <kbd class="px-1.5 py-0.5 bg-primary-50 rounded text-xs border border-primary-100">Enter</kbd>
                打开
              </span>
              <span class="flex items-center gap-1">
                <kbd class="px-1.5 py-0.5 bg-primary-50 rounded text-xs border border-primary-100">Esc</kbd>
                关闭
              </span>
            </div>
            <span>由 Nuxt Content 驱动</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const { query: searchQuery, results, isSearching } = useSearch()
const inputRef = ref<HTMLInputElement | null>(null)

const quickTags = ['京都', '成都', '美食', '海岛', '徒步', '和服']

function close() {
  emit('close')
}

// 打开时自动聚焦
watch(() => props.isOpen, async (val) => {
  if (val) {
    searchQuery.value = ''
    await nextTick()
    inputRef.value?.focus()
  }
})

// Ctrl+K 打开搜索
function handleGlobalKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    if (!props.isOpen) {
      // 需要通过父组件控制打开
    }
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
