import type { Video } from "../types"

// API kalit bo'lmaganda ko'rsatiladigan namunaviy videolar
export const mockVideos: Video[] = Array.from({ length: 12 }, (_, i) => ({
  id: `mock-${i + 1}`,
  title: `Namunaviy video #${i + 1}`,
  description: "Bu namunaviy video. Haqiqiy videolar YouTube API kaliti ulanganda ko'rinadi.",
  thumbnail: `https://picsum.photos/seed/video${i + 1}/640/360`,
  publishedAt: new Date(Date.now() - i * 86400000 * 3).toISOString(),
  viewCount: Math.floor(Math.random() * 500000) + 1000,
  duration: `${Math.floor(Math.random() * 15) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}`,
  url: "https://www.youtube.com/@channel",
}))

// Telegram bot ulanishlari (o'zgarishsiz saqlangan)
export const telegramLinks = [
  { label: "Telegram", url: "https://t.me/your_channel" },
]
