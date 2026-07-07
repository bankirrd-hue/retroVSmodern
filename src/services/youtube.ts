import type { Video } from "../types"
import { mockVideos } from "./mockData"

const API_KEY = "AIzaSyAGuGodpFVK3zVUAK4LmUxDdZ8qFP
const CHANNEL_ID = "UC28a6LrrfdoiJr4HCpklVqw"
const API_BASE = "https://www.googleapis.com/youtube/v3"
const MAX_VIDEOS = 202

// 5 daqiqalik keshlash
const CACHE_TTL = 5 * 60 * 1000
interface CacheEntry {
  data: Video[]
  timestamp: number
}
let cache: CacheEntry | null = null

/** ISO 8601 (PT1H2M3S) formatini o'qiladigan ko'rinishga o'giradi */
function formatDuration(iso: string): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return "0:00"
  const h = Number.parseInt(match[1] || "0", 10)
  const m = Number.parseInt(match[2] || "0", 10)
  const s = Number.parseInt(match[3] || "0", 10)
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m)
  const ss = String(s).padStart(2, "0")
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}

/** Kanalning "uploads" playlist ID'sini oladi */
async function getUploadsPlaylistId(): Promise<string> {
  const res = await fetch(`${API_BASE}/channels?part=contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`)
  if (!res.ok) throw new Error(`Channel request failed: ${res.status}`)
  const json = await res.json()
  const id = json?.items?.[0]?.contentDetails?.relatedPlaylists?.uploads
  if (!id) throw new Error("Uploads playlist topilmadi")
  return id
}

/** Playlistdagi barcha video ID'larini yig'adi (202 tagacha) */
async function getVideoIds(playlistId: string): Promise<string[]> {
  const ids: string[] = []
  let pageToken = ""
  do {
    const url = `${API_BASE}/playlistItems?part=contentDetails&maxResults=50&playlistId=${playlistId}&key=${API_KEY}${
      pageToken ? `&pageToken=${pageToken}` : ""
    }`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Playlist request failed: ${res.status}`)
    const json = await res.json()
    for (const item of json.items ?? []) {
      ids.push(item.contentDetails.videoId)
    }
    pageToken = json.nextPageToken ?? ""
  } while (pageToken && ids.length < MAX_VIDEOS)
  return ids.slice(0, MAX_VIDEOS)
}

/** Video ID'lari bo'yicha to'liq ma'lumotlarni oladi (50 tadan guruhlab) */
async function getVideoDetails(ids: string[]): Promise<Video[]> {
  const videos: Video[] = []
  for (let i = 0; i < ids.length; i += 50) {
    const batch = ids.slice(i, i + 50).join(",")
    const url = `${API_BASE}/videos?part=snippet,statistics,contentDetails&id=${batch}&key=${API_KEY}`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Videos request failed: ${res.status}`)
    const json = await res.json()
    for (const item of json.items ?? []) {
      const thumbs = item.snippet.thumbnails
      videos.push({
        id: item.id,
        title: item.snippet.title,
        description: item.snippet.description,
        thumbnail: (thumbs.maxres || thumbs.high || thumbs.medium || thumbs.default)?.url ?? "",
        publishedAt: item.snippet.publishedAt,
        viewCount: Number.parseInt(item.statistics?.viewCount ?? "0", 10),
        duration: formatDuration(item.contentDetails?.duration ?? "PT0S"),
        url: `https://www.youtube.com/watch?v=${item.id}`,
      })
    }
  }
  return videos
}

/**
 * Kanaldagi barcha videolarni real vaqtda tortib oladi.
 * API kalit bo'lmasa yoki xatolik yuz bersa - mock ma'lumotlarga o'tadi.
 */
export async function fetchChannelVideos(): Promise<Video[]> {
  if (cache && Date.now() - cache.timestamp < CACHE_TTL) {
    return cache.data
  }

  if (!API_KEY) {
    console.warn("[v0] YouTube API kaliti topilmadi — mock ma'lumotlar ishlatilmoqda")
    return mockVideos
  }

  try {
    const playlistId = await getUploadsPlaylistId()
    const ids = await getVideoIds(playlistId)
    const videos = await getVideoDetails(ids)
    cache = { data: videos, timestamp: Date.now() }
    return videos
  } catch (err) {
    console.error("[v0] YouTube API xatosi:", err)
    // Xatolikda ham foydalanuvchi bo'sh ekran ko'rmasligi uchun mock qaytaramiz
    return mockVideos
  }
}