import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Globe, Check, ChevronDown } from "lucide-react"
import { languages } from "../i18n/languages"

export function LanguageSelector() {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const current = languages.find((l) => l.code === i18n.language) ?? languages[0]

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onClick)
    return () => document.removeEventListener("mousedown", onClick)
  }, [])

  const change = (code: string) => {
    i18n.changeLanguage(code)
    setOpen(false)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full bg-surface px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-hover"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Globe size={18} className="text-muted" aria-hidden="true" />
        <span className="hidden sm:inline">{current.flag}</span>
        <span className="hidden sm:inline">{current.nativeName}</span>
        <span className="sm:hidden">{current.flag}</span>
        <ChevronDown size={16} className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute end-0 z-50 mt-2 max-h-80 w-56 overflow-y-auto rounded-xl border border-border bg-surface py-2 shadow-2xl"
        >
          {languages.map((lang) => (
            <li key={lang.code} role="option" aria-selected={lang.code === i18n.language}>
              <button
                onClick={() => change(lang.code)}
                className="flex w-full items-center gap-3 px-4 py-2 text-start text-sm text-foreground transition-colors hover:bg-surface-hover"
              >
                <span className="text-lg" aria-hidden="true">{lang.flag}</span>
                <span className="flex-1">{lang.nativeName}</span>
                {lang.code === i18n.language && <Check size={16} className="text-primary" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
