import { formatDayShort, type ClassDay } from '@lonqui/core'
import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * Las últimas clases de más vieja a más nueva (se lee como una línea de tiempo).
 * Tilde con relleno = vino; círculo vacío = no vino. La forma lleva la información
 * y cada clase tiene su texto para lectores de pantalla.
 */
export function StreakStrip({ days }: { days: ClassDay[] }) {
  return (
    <ol aria-label="Últimas clases" className="flex items-start justify-between gap-1.5">
      {days.map((day) => (
        <li key={day.date} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
          <span
            aria-hidden="true"
            className={cn(
              'inline-flex size-8 items-center justify-center rounded-full',
              day.attended ? 'bg-accent text-ink' : 'border border-line-strong bg-surface',
            )}
          >
            {day.attended ? <Check className="size-4" strokeWidth={2.25} /> : null}
          </span>
          <span aria-hidden="true" className="num text-xs font-medium text-ink-soft">
            {Number(day.date.slice(8, 10))}
          </span>
          <span className="sr-only">
            {formatDayShort(day.date)}: {day.attended ? 'vino' : 'no vino'}
          </span>
        </li>
      ))}
    </ol>
  )
}
