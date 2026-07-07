import { useCallback, useEffect, useState } from "react"
import type { Video } from "../types"
import { fetchChannelVideos } from "../services/youtube"

interface UseYouTubeResult {
  videos: Video[]
  loading: boolean
  error: string | null
  reload: () => void
}

export function useYouTube(): UseYouTubeResult {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchChannelVideos()
      setVideos(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { videos, loading, error, reload: load }
}
