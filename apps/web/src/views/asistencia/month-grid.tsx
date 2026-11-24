import { formatDayShort, weekdayLetter, type ClassDay } from '@lonqui/core'
import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'

export type ClassState = 'vino' | 'no_vino' | 'proxima'

export function classState(day: ClassDay, todayIso: string): ClassState {
  if (day.date > todayIso) return 'proxima'
  return day.attended ? 'vino' : 'no_vino'
}

const LABEL: Record<ClassState, string> = {
  vino: 'Vino',
  no_vino: 'No vino',
  proxima: 'Próxima',
}

/**
 * Las clases del mes de más vieja a más nueva. Cada estado tiene su forma
 * (círculo lleno con tilde, círculo vacío, círculo de línea cortada) y su palabra.
 */
export function MonthGrid({ days, todayIso }: { days: ClassDay[]; todayIso: string }) {
  return (
    <ol aria-label="Clases del mes" className="grid grid-cols-4 gap-x-2 gap-y-5">
      {days.map((day) => {
        const state = classState(day, todayIso)
        return (
          <li key={day.date} className="flex flex-col items-center gap-1.5">
            <span className="text-xs font-semibold text-ink-soft">
              <span aria-hidden="true">{weekdayLetter(day.date)} </span>
              <span className="num">{formatDayShort(day.date)}</span>
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-full',
                state === 'vino' && 'bg-accent text-ink',
                state === 'no_vino' && 'border border-line-strong bg-surface',
                state === 'proxima' && 'border border-dashed border-ink-soft bg-surface',
              )}
            >
              {state === 'vino' ? <Check className="size-5" strokeWidth={2.25} /> : null}
            </span>
            <span className={cn('text-xs', state === 'vino' ? 'font-semibold text-ink' : 'text-ink-soft')}>
              {LABEL[state]}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
