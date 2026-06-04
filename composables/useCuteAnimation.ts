import { ref, onMounted, onUnmounted } from 'vue'

export function useCuteAnimation() {
  const observer = ref<IntersectionObserver | null>(null)

  onMounted(() => {
    observer.value = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in')
            observer.value?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('[data-cute-animate]')
    elements.forEach((el) => observer.value?.observe(el))
  })

  onUnmounted(() => {
    observer.value?.disconnect()
  })

  return { observer }
}
