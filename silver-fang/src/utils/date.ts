export function formatLocalDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseLocalDate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, (month ?? 1) - 1, day ?? 1)
}

export function addDays(date: Date, amount: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return next
}

export function getTodayLocal(): string {
  return formatLocalDate(new Date())
}

export function getMonday(date: Date): Date {
  const normalized = new Date(date)
  normalized.setHours(0, 0, 0, 0)

  const day = normalized.getDay()
  const diff = normalized.getDate() - day + (day === 0 ? -6 : 1)
  normalized.setDate(diff)
  normalized.setHours(0, 0, 0, 0)

  return normalized
}

export function diffCalendarDays(from: string, to: string): number {
  const start = parseLocalDate(from)
  const end = parseLocalDate(to)
  const diffMs = end.getTime() - start.getTime()
  return Math.floor(diffMs / 86400000)
}
