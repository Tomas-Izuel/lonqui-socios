import type { FeeStatus } from '@lonqui/core'
import { CircleDashed, Repeat } from 'lucide-react'
import { cn } from '@/lib/cn'
import { EstadoChip } from '@/views/ui/estado-chip'

/*
 * Estado de una cuota como chip (nunca verde ni rojo): pagada = durazno tenue con tilde,
 * vencida = naranja cálido con alerta, "se debita" = el ícono de repetir (no debe nada, pero todavía no se
 * cobró). Lo que aún no pasó ("próxima") no lleva chip: va como texto.
 */
export function FeeMark({ status, className }: { status: FeeStatus; className?: string }) {
  switch (status) {
    case 'pagada':
      return (
        <EstadoChip estado="pagada" className={className}>
          Pagada
        </EstadoChip>
      )
    case 'debita':
      return (
        <EstadoChip estado="pagada" icon={Repeat} className={className}>
          Se debita
        </EstadoChip>
      )
    case 'debe':
      return <EstadoChip estado="vencida" className={className} />
    case 'futura':
      return (
        <span className={cn('inline-flex min-h-8 items-center gap-1.5 text-sm font-semibold leading-none text-ink-soft', className)}>
          <CircleDashed aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
          Próxima
        </span>
      )
  }
}
