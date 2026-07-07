import { useTranslation } from "react-i18next"
import { Send, Play } from "lucide-react"
import { LanguageSelector } from "./LanguageSelector"
import { telegramLinks } from "../services/mockData"

export function Header() {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Play size={20} className="translate-x-0.5 text-foreground" fill="currentColor" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold text-foreground">{t("appName")}</span>
        </div>

        <div className="flex items-center gap-2">
          {telegramLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-surface px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-hover"
            >
              <Send size={16} className="text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">{link.label}</span>
            </a>
          ))}
          <LanguageSelector />
        </div>
      </div>
    </header>
  )
}
