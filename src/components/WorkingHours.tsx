import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Clock } from "lucide-react"
import { isOpenNow } from "../lib/schedule"

export function WorkingHours() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(() => isOpenNow())

  useEffect(() => {
    const id = setInterval(() => setOpen(isOpenNow()), 30_000)
    return () => clearInterval(id)
  }, [])

  const rows = [
    { label: t("schedule.weekdays"), value: "18:00 - 23:59" },
    { label: t("schedule.saturday"), value: t("schedule.dayOff") },
    { label: t("schedule.sunday"), value: "09:00 - 13:00" },
  ]

  return (
    <section className="rounded-2xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock size={20} className="text-primary" aria-hidden="true" />
          <h2 className="text-base font-semibold text-foreground">{t("schedule.title")}</h2>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
            open ? "bg-green-500/15 text-green-400" : "bg-primary/15 text-primary"
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${open ? "bg-green-400" : "bg-primary"}`} aria-hidden="true" />
          {open ? t("schedule.openNow") : t("schedule.closedNow")}
        </span>
      </div>
      <ul className="flex flex-col gap-2">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center justify-between text-sm">
            <span className="text-muted">{row.label}</span>
            <span className="font-medium text-foreground">{row.value}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
