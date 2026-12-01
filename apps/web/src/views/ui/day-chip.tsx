import { Check, Clock } from 'lucide-react'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'

export type DayChipState = 'attended' | 'next' | 'none'

export interface DayChipProps {
  /** Día de la semana abreviado ("Lun"). */
  weekday: string
  /** Número del día del mes. */
  day: number
  /** `attended`: vino (círculo durazno con tilde); `next`: próxima clase (círculo blanco con reloj); `none`: sin clase (vacío). */
  state?: DayChipState
  /** Hoy: anillo naranja sobre círculo blanco (se combina con `attended`). */
  today?: boolean
  /** Lo que lee un lector de pantalla ("Lunes 3: asististe"): la forma sola no alcanza. */
  label: string
}

/**
 * Un día de la tira: el día de la semana arriba y un círculo de 40px con el número. El estado se dice con forma
 * y texto, no con color solo: asistido = durazno con tilde, próxima clase = blanco con reloj, hoy = anillo naranja
 * y "Hoy" en lugar del día de la semana, sin clase = vacío. Texto en tinta (la tinta suave solo en el día de la semana: 7.2:1 como mínimo).
 */
export function DayChip({ weekday, day, state = 'none', today = false, label }: DayChipProps) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-1.5">
      <span aria-hidden="true" className={cn('text-[13px] leading-none', today ? 'font-bold text-ink' : 'font-medium text-ink-soft')}>
        {today ? 'Hoy' : weekday}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'num relative flex size-10 items-center justify-center rounded-full text-[15px] font-semibold text-ink',
          state === 'attended' && 'lq-glow bg-accent/30',
          state === 'next' && 'bg-white',
          state === 'none' && (today ? 'bg-white' : 'bg-white/60'),
          today && 'ring-2 ring-accent',
        )}
      >
        {day}
        {/* La tilde va corrida hacia afuera y chica: no toca la caja de un número de dos cifras (tinta sobre naranja oscuro no mide). */}
        {state === 'attended' ? (
          <span className="absolute -right-1.5 -top-1.5 flex size-3.5 items-center justify-center rounded-full bg-accent-text text-white">
            <Check className="size-2.5" strokeWidth={3} />
          </span>
        ) : null}
        {state === 'next' ? (
          <span className="absolute -right-1.5 -top-1.5 flex size-3.5 items-center justify-center rounded-full bg-peach-200 text-accent-text">
            <Clock className="size-2.5" strokeWidth={3} />
          </span>
        ) : null}
      </span>
      <span className="sr-only">{label}</span>
    </div>
  )
}

interface DayStripProps {
  /** Nombre de la lista para lectores de pantalla ("Últimas clases"). */
  label: string
  days: (DayChipProps & { key: string })[]
}

/** Tira de días: una lista de `DayChip` repartidos a lo ancho; los asistidos se encienden de izquierda a derecha. */
export function DayStrip({ label, days }: DayStripProps) {
  return (
    <ol aria-label={label} className="flex items-start justify-between gap-1">
      {days.map(({ key, ...day }, index) => (
        <li key={key} className="min-w-0 flex-1 [&>div]:mx-auto" style={{ '--glow-delay': `${index * 70}ms` } as CSSProperties}>
          <DayChip {...day} />
        </li>
      ))}
    </ol>
  )
}
