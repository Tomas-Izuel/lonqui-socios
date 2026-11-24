const TZ = 'America/Argentina/Buenos_Aires'

/** 'YYYY-MM-DD' -> "12 de nov". */
export function formatDayShort(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number]
  return new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short', timeZone: 'UTC' })
    .format(new Date(Date.UTC(y, m - 1, d)))
    .replace('.', '')
}

/** 'YYYY-MM' -> "Noviembre 2026". */
export function formatPeriod(period: string): string {
  const [y, m] = period.split('-').map(Number) as [number, number]
  const s = new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  )
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** Letra del día de la semana ('L','M','X','J','V','S','D') de un 'YYYY-MM-DD'. */
export function weekdayLetter(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number]
  return ['D', 'L', 'M', 'X', 'J', 'V', 'S'][new Date(Date.UTC(y, m - 1, d)).getUTCDay()] ?? ''
}

export { TZ }
