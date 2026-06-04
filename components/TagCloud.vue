<template>
  <div class="flex flex-wrap gap-2">
    <NuxtLink
      v-for="(tag, index) in tags"
      :key="tag.name"
      :to="`/blog?tag=${tag.name}`"
      class="inline-flex items-center gap-1 rounded-cute-full font-medium transition-all duration-200 cursor-pointer
             hover:shadow-cute-soft hover:scale-110 active:scale-95"
      :class="[sizeClass(tag.count), colorClass(index)]"
    >
      {{ tag.name }}
      <span class="text-[0.7em] opacity-60">{{ tag.count }}</span>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  tags: { name: string; count: number }[]
}>()

const colorClasses = [
  'cute-tag',
  'cute-tag-mint',
  'cute-tag-cream',
  'cute-tag-sky',
  'cute-tag-lavender',
]

function colorClass(index: number): string {
  return colorClasses[index % colorClasses.length]
}

function sizeClass(count: number): string {
  if (count >= 3) return 'px-4 py-1.5 text-base'
  if (count >= 2) return 'px-3.5 py-1.5 text-sm'
  return 'px-3 py-1 text-xs'
}
</script>
