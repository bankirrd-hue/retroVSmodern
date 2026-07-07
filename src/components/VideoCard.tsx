import { useTranslation } from "react-i18next"
import { Play } from "lucide-react"
import type { Video } from "../types"

function formatViews(n: number, suffix: string): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M ${suffix}`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K ${suffix}`
  return `${n} ${suffix}`
}

export function VideoCard({ video }: { video: Video }) {
  const { t, i18n } = useTranslation()

  const date = new Date(video.publishedAt).toLocaleDateString(i18n.language, {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl bg-surface transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="relative aspect-video overflow-hidden bg-surface-hover">
        <img
          src={video.thumbnail || "/placeholder.svg"}
          alt={video.title}
          loading="lazy"
          crossOrigin="anonymous"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute bottom-2 end-2 rounded bg-background/90 px-1.5 py-0.5 text-xs font-medium text-foreground">
          {video.duration}
        </span>
        <span className="absolute inset-0 flex items-center justify-center bg-background/40 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
            <Play size={22} className="translate-x-0.5 text-foreground" fill="currentColor" aria-hidden="true" />
          </span>
        </span>
      </div>
      <div className="flex flex-col gap-1 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground">{video.title}</h3>
        <p className="text-xs text-muted">
          {formatViews(video.viewCount, t("videos.views"))} · {date}
        </p>
      </div>
    </a>
  )
}
