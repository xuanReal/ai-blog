<template>
  <nav
    v-if="items.length > 0"
    class="sticky top-24"
  >
    <div class="cute-card p-4 max-h-[70vh] overflow-y-auto">
      <h4 class="text-sm font-bold text-brown-200 mb-3 flex items-center gap-1.5">
        <span>📑</span> 目录
      </h4>
      <ul class="space-y-0.5">
        <li
          v-for="item in items"
          :key="item.id"
          :class="[
            'transition-all duration-200 rounded-cute px-2 py-1 text-sm cursor-pointer',
            item.depth === 2 ? 'pl-3' : 'pl-6',
            activeId === item.id
              ? 'text-primary-500 bg-primary-50 font-semibold'
              : 'text-brown-100 hover:text-primary-400 hover:bg-primary-50/50',
          ]"
        >
          <a
            :href="`#${item.id}`"
            class="block"
            @click.prevent="scrollTo(item.id)"
          >
            {{ item.text }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
interface TocItem {
  id: string
  text: string
  depth: number
}

const props = defineProps<{
  items: TocItem[]
}>()

const activeId = ref('')

// 平滑滚动到指定标题
const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    activeId.value = id
    const top = el.getBoundingClientRect().top + window.scrollY - 100
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

// 监听滚动高亮当前标题
const handleScroll = () => {
  const headings = props.items.map((item) => {
    const el = document.getElementById(item.id)
    if (el) {
      return {
        id: item.id,
        top: el.getBoundingClientRect().top + window.scrollY - 120,
      }
    }
    return null
  }).filter(Boolean) as { id: string; top: number }[]

  const scrollPos = window.scrollY + 150
  for (let i = headings.length - 1; i >= 0; i--) {
    if (scrollPos >= headings[i].top) {
      activeId.value = headings[i].id
      return
    }
  }
  activeId.value = headings[0]?.id || ''
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
