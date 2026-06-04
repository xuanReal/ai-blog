<template>
  <footer class="relative z-10 mt-auto">
    <!-- 波浪分割线 -->
    <div class="cute-divider-wave" />

    <div class="bg-gradient-to-b from-white/60 to-primary-50/40 backdrop-blur-sm">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- 品牌信息 -->
          <div class="lg:col-span-1">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-2xl">✈️</span>
              <span class="text-lg font-extrabold text-gradient">旅行小记</span>
            </div>
            <p class="text-sm text-brown-100 leading-relaxed">
              用心记录每一段旅程 🌸<br />
              分享世界的美好与可爱
            </p>
            <!-- 社交图标 -->
            <div class="flex items-center gap-3 mt-4">
              <a
                v-for="social in socials"
                :key="social.name"
                :href="social.url"
                :aria-label="social.name"
                target="_blank"
                rel="noopener noreferrer"
                class="w-9 h-9 rounded-cute-full bg-white/80 flex items-center justify-center text-lg
                       shadow-cute-sm hover:shadow-cute-md hover:scale-110 transition-all duration-200
                       hover:bg-primary-100"
              >
                {{ social.icon }}
              </a>
            </div>
          </div>

          <!-- 快速链接 -->
          <div>
            <h4 class="font-bold text-brown-200 mb-3">📌 快速链接</h4>
            <ul class="space-y-2">
              <li v-for="link in quickLinks" :key="link.path">
                <NuxtLink
                  :to="link.path"
                  class="text-sm text-brown-100 hover:text-primary-500 transition-colors duration-200 flex items-center gap-1.5"
                >
                  <span class="text-xs">🌸</span> {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- 热门标签 -->
          <div>
            <h4 class="font-bold text-brown-200 mb-3">🏷️ 热门标签</h4>
            <div class="flex flex-wrap gap-2">
              <NuxtLink
                v-for="tag in popularTags"
                :key="tag"
                :to="`/blog?tag=${tag}`"
                class="cute-tag cute-tag-pink text-xs"
              >
                {{ tag }}
              </NuxtLink>
            </div>
          </div>

          <!-- 友情链接 / 订阅 -->
          <div>
            <h4 class="font-bold text-brown-200 mb-3">💌 订阅更新</h4>
            <p class="text-sm text-brown-100 mb-3">
              关注我，一起探索世界的美好！
            </p>
            <div class="flex gap-2">
              <input
                type="email"
                placeholder="输入邮箱..."
                class="cute-input flex-1 text-sm"
                aria-label="邮箱订阅"
              />
              <button
                class="cute-btn cute-btn-primary text-sm whitespace-nowrap"
                @click="handleSubscribe"
              >
                订阅 📬
              </button>
            </div>
          </div>
        </div>

        <!-- 底部版权 -->
        <div class="mt-10 pt-6 border-t border-primary-100/60 text-center">
          <p class="text-sm text-brown-100">
            © {{ new Date().getFullYear() }} 旅行小记 ✈️ | Made with 💖 & Nuxt 3
          </p>
          <p class="text-xs text-brown-100/60 mt-1">
            本站使用纯静态生成，托管于免费平台 🌍
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const quickLinks = [
  { path: '/', label: '首页' },
  { path: '/blog', label: '博客文章' },
  { path: '/gallery', label: '旅行相册' },
  { path: '/about', label: '关于我' },
]

const popularTags = ['日本', '美食', '京都', '成都', '海岛', '徒步', '城市漫步']

const socials = [
  { name: 'GitHub', icon: '🐙', url: 'https://github.com' },
  { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
  { name: 'Instagram', icon: '📷', url: 'https://instagram.com' },
  { name: '微博', icon: '📱', url: '#' },
]

const handleSubscribe = () => {
  // TODO: 接入订阅服务
  alert('感谢订阅！🌸 有新文章会通知你哦～')
}
</script>
