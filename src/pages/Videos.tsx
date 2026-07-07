import { useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { Search, Loader2, AlertCircle, VideoOff } from "lucide-react"
import { Header } from "../components/Header"
import { WorkingHours } from "../components/WorkingHours"
import { AdBanner } from "../components/AdBanner"
import { VideoCard } from "../components/VideoCard"
import { useYouTube } from "../hooks/useYouTube"

export default function Videos() {
  const { t } = useTranslation()
  const { videos, loading, error, reload } = useYouTube()
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return videos
    return videos.filter(
      (v) => v.title.toLowerCase().includes(q) || v.description.toLowerCase().includes(q),
    )
  }, [videos, query])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-col gap-1">
          <h1 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">{t("appName")}</h1>
          <p className="text-pretty text-muted">{t("tagline")}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="flex flex-col gap-6 lg:order-1">
            {/* Qidiruv */}
            <div className="relative">
              <Search
                size={18}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search.placeholder")}
                className="w-full rounded-full border border-border bg-surface py-3 ps-10 pe-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary"
              />
            </div>

            {loading && (
              <div className="flex flex-col items-center justify-center gap-3 py-24 text-muted">
                <Loader2 size={32} className="animate-spin text-primary" aria-hidden="true" />
                <p>{t("videos.loading")}</p>
              </div>
            )}

            {!loading && error && (
              <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
                <AlertCircle size={32} className="text-primary" aria-hidden="true" />
                <p className="text-muted">{t("videos.error")}</p>
                <button
                  onClick={reload}
                  className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-primary-hover"
                >
                  {t("videos.retry")}
                </button>
              </div>
            )}

            {!loading && !error && filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 py-24 text-muted">
                <VideoOff size={32} aria-hidden="true" />
                <p>{t("videos.empty")}</p>
              </div>
            )}

            {!loading && !error && filtered.length > 0 && (
              <>
                <p className="text-sm text-muted">{t("videos.count", { count: filtered.length })}</p>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((video) => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Yon panel */}
          <aside className="flex flex-col gap-6 lg:order-2">
            <WorkingHours />
            <AdBanner />
          </aside>
        </div>
      </main>
    </div>
  )
}
