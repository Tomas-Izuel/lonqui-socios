import type { ClassDay } from '@lonqui/core'
import { dayLabel, dayNumber, weekdayShort } from './day-labels'
import { DayChip } from '@/views/ui/day-chip'

export type ClassState = 'vino' | 'no_vino' | 'proxima'

export function classState(day: ClassDay, todayIso: string): ClassState {
  if (day.date > todayIso) return 'proxima'
  return day.attended ? 'vino' : 'no_vino'
}

const WHAT: Record<ClassState, string> = {
  vino: 'vino',
  no_vino: 'no vino',
  proxima: 'próxima clase',
}

/** Las clases del mes de más vieja a más nueva, cada una con su círculo: tilde = vino, reloj = próxima, vacío = no vino. */
export function MonthGrid({ days, todayIso }: { days: ClassDay[]; todayIso: string }) {
  return (
    <ol aria-label="Clases del mes" className="grid grid-cols-5 gap-y-4">
      {days.map((day) => {
        const state = classState(day, todayIso)
        const today = day.date === todayIso
        return (
          <li key={day.date} className="flex justify-center">
            <DayChip
              weekday={weekdayShort(day.date)}
              day={dayNumber(day.date)}
              state={state === 'vino' ? 'attended' : state === 'proxima' ? 'next' : 'none'}
              today={today}
              label={`${dayLabel(day.date)}: ${WHAT[state]}${today ? ', hoy' : ''}`}
            />
          </li>
        )
      })}
    </ol>
  )
}
