import type { FeeStatus } from '@lonqui/core'
import { Check, CircleDashed, Repeat } from 'lucide-react'
import { cn } from '@/lib/cn'

/*
 * Estado de una cuota, sin color nuevo y sin depender del color: cada estado
 * tiene su forma y su palabra. Debe usa el naranja quemado (#C2410C, 5.2:1).
 */
export function FeeMark({ status, className }: { status: FeeStatus; className?: string }) {
  const base = 'inline-flex items-center gap-1.5 text-sm font-semibold leading-none'

  switch (status) {
    case 'pagada':
      return (
        <span className={cn(base, 'text-ink', className)}>
          <Check aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
          Pagada
        </span>
      )
    case 'debita':
      return (
        <span className={cn(base, 'text-ink', className)}>
          <Repeat aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
          Se debita
        </span>
      )
    case 'debe':
      return (
        <span className={cn(base, 'text-accent-text', className)}>
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
          Debe
        </span>
      )
    case 'futura':
      return (
        <span className={cn(base, 'font-medium text-ink-soft', className)}>
          <CircleDashed aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
          Próxima
        </span>
      )
  }
}
