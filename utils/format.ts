/**
 * 格式化日期为中文友好格式
 */
export function formatDate(date: string | Date): string {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = d.getMonth() + 1
  const day = d.getDate()
  return `${year}年${month}月${day}日`
}

/**
 * 截断文本，保留指定长度
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

/**
 * 根据分类返回对应emoji
 */
export function getCategoryEmoji(category: string): string {
  const emojiMap: Record<string, string> = {
    '日本旅行': '🗾',
    '国内旅行': '🏔️',
    '东南亚旅行': '🌴',
    '欧洲旅行': '🏰',
    '美食探店': '🍜',
    '旅行攻略': '📖',
    '住宿体验': '🏨',
  }
  return emojiMap[category] || '✈️'
}
