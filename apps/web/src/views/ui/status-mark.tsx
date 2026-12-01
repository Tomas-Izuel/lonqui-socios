import type { AccountStatus } from '@lonqui/core'
import { EstadoChip } from './estado-chip'
import { Money } from './money'

interface StatusMarkProps {
  status: AccountStatus
  /** Monto que acompaña al estado: deuda si debe, saldo si tiene a favor. Ignorado si está al día. */
  amountCents?: number
  className?: string
}

/** Estado de cuenta como chip: al día, debe (con deuda) o saldo a favor (con saldo). Se distingue por ícono, texto y tono. */
export function StatusMark({ status, amountCents, className }: StatusMarkProps) {
  const amount = amountCents !== undefined ? <> <Money cents={amountCents} /></> : null

  if (status === 'debe') {
    return (
      <EstadoChip estado="debe" className={className}>
        Debe{amount}
      </EstadoChip>
    )
  }

  if (status === 'saldo_a_favor') {
    return (
      <EstadoChip estado="saldo_a_favor" className={className}>
        Saldo a favor{amount}
      </EstadoChip>
    )
  }

  return <EstadoChip estado="pagada" className={className} />
}
