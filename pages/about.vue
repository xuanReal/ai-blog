<template>
  <div class="cute-container py-8 md:py-12">
    <!-- 页面头部 -->
    <div class="text-center mb-10" data-cute-animate>
      <h1 class="text-cute-3xl md:text-cute-4xl font-extrabold text-brown-300 mb-3">
        🌸 关于我
      </h1>
      <p class="text-brown-100 text-cute-lg max-w-lg mx-auto">
        一个爱旅行、爱记录的普通人
      </p>
      <div class="cute-divider-wave mt-6" />
    </div>

    <!-- 个人介绍卡片 -->
    <div class="cute-card max-w-3xl mx-auto mb-10" data-cute-animate>
      <div class="flex flex-col md:flex-row items-center md:items-start gap-6">
        <!-- 头像 -->
        <div class="flex-shrink-0">
          <div
            class="w-28 h-28 md:w-32 md:h-32 rounded-cute-full bg-gradient-to-br from-primary-200 via-lavender-100 to-sky-100
                   flex items-center justify-center text-6xl shadow-cute border-4 border-white"
          >
            🧑‍✈️
          </div>
        </div>
        <!-- 文字 -->
        <div class="text-center md:text-left flex-1">
          <h2 class="text-cute-2xl font-bold text-brown-300 mb-2">旅行小记博主</h2>
          <p class="text-brown-200 leading-relaxed mb-3">
            你好！我是一个热爱旅行和摄影的旅人。从京都的竹林到成都的街头，从海岛的日出到雪山的星空，
            每一段旅程都值得被记住。这个博客是我记录旅途点滴的小角落，
            希望能通过文字和照片，把世界的美好分享给你。
          </p>
          <p class="text-brown-200 leading-relaxed">
            当不旅行的时候，我喜欢窝在咖啡馆里整理照片和写文章。
            相信<strong class="text-primary-500">「旅行不是为了逃离，而是为了更好地归来」</strong>。
          </p>
          <!-- 社交链接 -->
          <div class="flex items-center justify-center md:justify-start gap-3 mt-4">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-cute-full bg-primary-50 flex items-center justify-center text-lg
                     hover:bg-primary-100 hover:scale-110 transition-all duration-200 shadow-cute-sm"
              :aria-label="social.name"
            >
              {{ social.icon }}
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- 旅行足迹时间线 -->
    <div class="max-w-3xl mx-auto mb-10" data-cute-animate>
      <h2 class="text-cute-2xl font-bold text-brown-300 mb-6 flex items-center gap-2">
        <span>🗺️</span> 旅行足迹
      </h2>
      <div class="relative pl-8 border-l-2 border-primary-200 space-y-8">
        <div
          v-for="(trip, index) in trips"
          :key="index"
          class="relative"
          data-cute-animate
        >
          <!-- 节点圆点 -->
          <div
            class="absolute -left-[2.55rem] top-1 w-5 h-5 rounded-full border-3 border-white shadow-cute-sm
                   flex items-center justify-center text-xs"
            :class="index === 0 ? 'bg-primary-400' : 'bg-primary-200'"
          >
          </div>
          <!-- 内容卡片 -->
          <div class="cute-card-flat">
            <div class="flex flex-col sm:flex-row sm:items-center gap-3">
              <div class="flex items-center gap-2">
                <span class="text-2xl">{{ trip.emoji }}</span>
                <div>
                  <h3 class="font-bold text-brown-300">{{ trip.place }}</h3>
                  <span class="text-xs text-brown-100">{{ trip.date }}</span>
                </div>
              </div>
              <p class="text-sm text-brown-200 flex-1">{{ trip.note }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 技能/兴趣标签 -->
    <div class="max-w-3xl mx-auto mb-10" data-cute-animate>
      <h2 class="text-cute-2xl font-bold text-brown-300 mb-6 flex items-center gap-2">
        <span>✨</span> 兴趣标签
      </h2>
      <div class="cute-card">
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(interest, index) in interests"
            :key="interest"
            class="inline-flex items-center gap-1 px-4 py-2 rounded-cute-full font-medium transition-all duration-200
                   hover:scale-110 hover:shadow-cute-soft"
            :class="interestColor(index)"
          >
            {{ interest }}
          </span>
        </div>
      </div>
    </div>

    <!-- 联系我 -->
    <div class="max-w-3xl mx-auto" data-cute-animate>
      <div class="cute-card bg-gradient-to-br from-primary-50 via-white to-sky-50 text-center">
        <div class="text-4xl mb-3">💌</div>
        <h2 class="text-cute-xl font-bold text-brown-300 mb-2">想要交流？</h2>
        <p class="text-brown-200 mb-4">
          无论是旅行建议、合作邀请还是单纯聊天，都欢迎联系我！
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="mailto:hello@travel-blog.com"
            class="cute-btn"
          >
            📧 发送邮件
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            class="cute-btn-outline"
          >
            🐙 GitHub
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const socials = [
  { name: 'GitHub', icon: '🐙', url: 'https://github.com' },
  { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
  { name: 'Instagram', icon: '📷', url: 'https://instagram.com' },
  { name: '微博', icon: '📱', url: '#' },
  { name: '小红书', icon: '📕', url: '#' },
]

const trips = [
  { emoji: '🇯🇵', place: '京都，日本', date: '2025年3月', note: '古都的温柔时光，竹林与千本鸟居' },
  { emoji: '🇨🇳', place: '成都，中国', date: '2025年2月', note: '火锅与熊猫，来了就不想走的城市' },
  { emoji: '🇹🇭', place: '清迈，泰国', date: '2024年12月', note: '寺庙与夜市，慢节奏的兰纳古城' },
  { emoji: '🇻🇳', place: '河内，越南', date: '2024年10月', note: '法式殖民建筑与街头河粉的混搭' },
  { emoji: '🇰🇷', place: '首尔，韩国', date: '2024年8月', note: '韩屋村与咖啡馆，传统与现代的碰撞' },
  { emoji: '🇨🇳', place: '厦门，中国', date: '2024年6月', note: '鼓浪屿的海风与老洋房' },
]

const interests = [
  '📸 摄影', '✍️ 写作', '☕ 咖啡', '📚 阅读',
  '🎨 插画', '🎵 音乐', '🍜 美食', '🏔️ 徒步',
  '🌸 赏花', '🏕️ 露营', '🎬 电影', '✈️ 旅行',
]

const colorClasses = [
  'cute-tag',
  'cute-tag-mint',
  'cute-tag-cream',
  'cute-tag-sky',
  'cute-tag-lavender',
]

function interestColor(index: number): string {
  return colorClasses[index % colorClasses.length]
}

useHead({
  title: '关于我 🌸 - 旅行小记',
  meta: [
    { name: 'description', content: '一个爱旅行、爱记录的普通人，用镜头和文字记录世界的美好' },
  ],
})
</script>
