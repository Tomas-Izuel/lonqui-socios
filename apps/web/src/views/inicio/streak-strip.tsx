import type { Attendance } from '@lonqui/core'
import { CalendarDays, Flame } from 'lucide-react'
import { addDays, dayLabel, dayNumber, todayInZone, weekdayIndex, weekdayShort } from '@/views/asistencia/day-labels'
import { DayStrip, type DayChipProps } from '@/views/ui/day-chip'

/** Seis círculos: a 360px dejan 6px de aire entre uno y otro; debajo de eso se oculta el más viejo. */
const CELLS = 6

/** Llama en un círculo durazno: el ícono de la racha. Decorativa, el texto de al lado dice lo mismo. */
export function FlameBadge() {
  return (
    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-peach-200 text-accent-text">
      <Flame className="size-5" strokeWidth={1.75} />
    </span>
  )
}

/**
 * Barra fina de la racha actual hacia la mejor. El relleno es naranja profundo (3.9:1 contra el track durazno,
 * para que se distinga sin depender del color) y la cifra también está en el texto de al lado.
 */
export function StreakMeter({ current, best }: { current: number; best: number }) {
  if (best <= 0) return null
  const value = Math.min(current, best)

  return (
    <div
      role="progressbar"
      aria-label="Racha actual hacia tu mejor racha"
      aria-valuemin={0}
      aria-valuemax={best}
      aria-valuenow={value}
      aria-valuetext={`${value} de ${best} clases`}
      className="h-2 overflow-hidden rounded-full bg-peach-200"
    >
      <div className="h-full rounded-full bg-accent-deep" style={{ width: `${(value / best) * 100}%` }} />
    </div>
  )
}

export function NextClassLine({ label }: { label: string }) {
  return (
    <p className="flex items-center gap-2 text-sm text-ink-soft">
      <CalendarDays aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
      <span>
        Próxima clase: <span className="font-semibold text-ink">{label}</span>
      </span>
    </p>
  )
}

/*
 * shortcut: el dominio trae la próxima clase como texto ("Mañana 20:00") y no como fecha, así que se infiere:
 * el primer día desde mañana (o desde hoy si el texto empieza con "Hoy") cuyo día de la semana tuvo clase en
 * `recent`. Cuando `Attendance` traiga `nextClassDate`, se usa ese y esto se borra.
 */
function nextClassDate(attendance: Attendance, todayIso: string): string | undefined {
  if (!attendance.nextClassLabel) return undefined
  const weekdays = new Set(attendance.recent.filter((day) => day.scheduled).map((day) => weekdayIndex(day.date)))
  const from = attendance.nextClassLabel.startsWith('Hoy') ? 0 : 1
  for (let offset = from; offset < from + 7; offset++) {
    const iso = addDays(todayIso, offset)
    if (weekdays.has(weekdayIndex(iso))) return iso
  }
  return undefined
}

/**
 * La tira de la semana: seis días que terminan en la próxima clase. Asistido = durazno con tilde, hoy = anillo
 * naranja y "Hoy", próxima clase = reloj, el resto vacío. Cada día lleva su texto para lectores de pantalla.
 */
export function StreakStrip({ attendance, todayIso = todayInZone() }: { attendance: Attendance; todayIso?: string }) {
  const next = nextClassDate(attendance, todayIso)
  const end = next ?? todayIso
  const byDate = new Map(attendance.recent.map((day) => [day.date, day]))

  const days = Array.from({ length: CELLS }, (_, index): DayChipProps & { key: string } => {
    const iso = addDays(end, index - (CELLS - 1))
    const classDay = byDate.get(iso)
    const today = iso === todayIso
    const state = iso === next ? 'next' : classDay?.attended ? 'attended' : 'none'
    const what =
      state === 'next'
        ? `próxima clase, ${attendance.nextClassLabel}`
        : state === 'attended'
          ? 'vino'
          : classDay?.scheduled
            ? 'no vino'
            : 'sin clase'

    return {
      key: iso,
      weekday: weekdayShort(iso),
      day: dayNumber(iso),
      state,
      today,
      label: `${dayLabel(iso)}: ${what}${today ? ', hoy' : ''}`,
    }
  })

  return (
    <div className="max-[359px]:[&_li:first-child]:hidden">
      <DayStrip label="Tu semana de clases" days={days} />
    </div>
  )
}
