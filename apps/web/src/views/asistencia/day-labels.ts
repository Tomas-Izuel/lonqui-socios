import { TZ } from '@lonqui/core'

const WEEKDAY_SHORT = new Intl.DateTimeFormat('es-AR', { weekday: 'short', timeZone: 'UTC' })
const WEEKDAY_LONG = new Intl.DateTimeFormat('es-AR', { weekday: 'long', timeZone: 'UTC' })

const utcDate = (iso: string) => new Date(`${iso}T00:00:00Z`)

/** Hoy en zona argentina, 'YYYY-MM-DD' (en-CA formatea así). Nunca UTC. */
export function todayInZone(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date())
}

export function addDays(iso: string, delta: number): string {
  const date = utcDate(iso)
  date.setUTCDate(date.getUTCDate() + delta)
  return date.toISOString().slice(0, 10)
}

/** 0 = domingo. */
export function weekdayIndex(iso: string): number {
  return utcDate(iso).getUTCDay()
}

export function dayNumber(iso: string): number {
  return Number(iso.slice(8, 10))
}

/** "Mié": va arriba del círculo de `DayChip`. */
export function weekdayShort(iso: string): string {
  const text = WEEKDAY_SHORT.format(utcDate(iso)).replace('.', '')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** "miércoles 11": la base de lo que lee un lector de pantalla. */
export function dayLabel(iso: string): string {
  return `${WEEKDAY_LONG.format(utcDate(iso))} ${dayNumber(iso)}`
}
