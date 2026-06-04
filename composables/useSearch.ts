import { ref, watch } from 'vue'

export function useSearch() {
  const query = ref('')
  const results = ref<any[]>([])
  const isSearching = ref(false)

  let timeoutId: ReturnType<typeof setTimeout> | null = null

  async function search() {
    if (!query.value.trim()) {
      results.value = []
      return
    }

    isSearching.value = true
    try {
      const data = await queryContent('/blog')
        .where({
          $or: [
            { title: { $contains: query.value } },
            { description: { $contains: query.value } },
            { summary: { $contains: query.value } },
          ],
        })
        .find()
      results.value = data
    } catch (error) {
      console.error('Search failed:', error)
      results.value = []
    } finally {
      isSearching.value = false
    }
  }

  watch(query, () => {
    if (timeoutId) clearTimeout(timeoutId)
    timeoutId = setTimeout(search, 300)
  })

  return { query, results, isSearching, search }
}
