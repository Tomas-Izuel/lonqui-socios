import { formatMoney } from '@lonqui/core'
import { cn } from '@/lib/cn'

interface MoneyProps {
  /** Centavos enteros. */
  cents: number
  className?: string
}

/** Monto en pesos con cifras tabulares. Hereda tamaño y peso del contexto. */
export function Money({ cents, className }: MoneyProps) {
  return <span className={cn('num whitespace-nowrap', className)}>{formatMoney(cents)}</span>
}
