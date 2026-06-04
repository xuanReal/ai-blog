<template>
  <div class="mt-12 pt-8 border-t-2 border-primary-100">
    <!-- 标题 -->
    <div class="flex items-center gap-2 mb-6">
      <span class="text-2xl">💬</span>
      <h3 class="text-xl font-bold text-brown-200">评论区</h3>
    </div>

    <!-- Giscus 评论区 -->
    <div
      v-if="repo && repoId && categoryId"
      class="cute-card p-6 bg-primary-50/30"
    >
      <div ref="giscusContainer" class="min-h-[200px]">
        <div class="text-center py-12 text-brown-100">
          <span class="text-3xl block mb-3 animate-bounce-cute">💬</span>
          <p>评论区加载中...</p>
          <p class="text-xs mt-2">
            需要登录 GitHub 才能发表评论哦～
          </p>
        </div>
      </div>
    </div>

    <!-- 未配置 Giscus 的提示 -->
    <div v-else class="cute-card border-dashed-cute p-8 text-center">
      <span class="text-4xl block mb-4">🔧</span>
      <h4 class="text-lg font-bold text-brown-200 mb-2">评论系统未配置</h4>
      <p class="text-sm text-brown-100 mb-4">
        请按照以下步骤配置 Giscus 评论系统：
      </p>
      <ol class="text-left text-sm text-brown-100 space-y-1.5 max-w-md mx-auto">
        <li>1. 在 GitHub 仓库启用 Discussions 功能</li>
        <li>2. 安装 <a href="https://github.com/apps/giscus" target="_blank" rel="noopener" class="text-primary-400 underline">Giscus App</a></li>
        <li>3. 在 <a href="https://giscus.app" target="_blank" rel="noopener" class="text-primary-400 underline">giscus.app</a> 获取配置信息</li>
        <li>4. 更新本组件的 repo / repoId / categoryId 参数</li>
      </ol>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  repo?: string
  repoId?: string
  category?: string
  categoryId?: string
}>()

const giscusContainer = ref<HTMLElement>()

// 动态加载 Giscus 脚本
onMounted(() => {
  if (!props.repo || !props.repoId || !props.categoryId) return

  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.setAttribute('data-repo', props.repo)
  script.setAttribute('data-repo-id', props.repoId)
  script.setAttribute('data-category', props.category || 'General')
  script.setAttribute('data-category-id', props.categoryId)
  script.setAttribute('data-mapping', 'pathname')
  script.setAttribute('data-strict', '0')
  script.setAttribute('data-reactions-enabled', '1')
  script.setAttribute('data-emit-metadata', '0')
  script.setAttribute('data-input-position', 'top')
  script.setAttribute('data-theme', 'light')
  script.setAttribute('data-lang', 'zh-CN')
  script.setAttribute('data-loading', 'lazy')
  script.setAttribute('crossorigin', 'anonymous')
  script.async = true

  if (giscusContainer.value) {
    giscusContainer.value.innerHTML = ''
    giscusContainer.value.appendChild(script)
  }
})
</script>
