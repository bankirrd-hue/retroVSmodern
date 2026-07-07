// Ish vaqti jadvali:
//   Dushanba - Juma: 18:00 - 23:59
//   Shanba: dam olish kuni (yopiq)
//   Yakshanba: 09:00 - 13:00

export interface ScheduleRule {
  // getDay(): 0 = Yakshanba ... 6 = Shanba
  days: number[]
  start: string // "HH:MM"
  end: string // "HH:MM"
  closed?: boolean
}

export const scheduleRules: ScheduleRule[] = [
  { days: [1, 2, 3, 4, 5], start: "18:00", end: "23:59" },
  { days: [6], start: "", end: "", closed: true },
  { days: [0], start: "09:00", end: "13:00" },
]

function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number)
  return h * 60 + m
}

export function isOpenNow(now = new Date()): boolean {
  const day = now.getDay()
  const minutes = now.getHours() * 60 + now.getMinutes()
  const rule = scheduleRules.find((r) => r.days.includes(day))
  if (!rule || rule.closed) return false
  return minutes >= toMinutes(rule.start) && minutes <= toMinutes(rule.end)
}
