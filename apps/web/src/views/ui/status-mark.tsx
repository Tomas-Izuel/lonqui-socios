import type { AccountStatus } from '@lonqui/core'
import { Check, Plus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Money } from './money'

interface StatusMarkProps {
  status: AccountStatus
  /** Monto que acompaña al estado: deuda si debe, saldo si tiene a favor. Ignorado si está al día. */
  amountCents?: number
  className?: string
}

/*
 * Estado de cuenta sin color nuevo. Se distingue por forma y texto, nunca solo
 * por color: al día = tilde y peso; debe = punto naranja y texto naranja
 * quemado (#C2410C, 5.2:1 sobre blanco); saldo a favor = signo + y peso.
 */
export function StatusMark({ status, amountCents, className }: StatusMarkProps) {
  const base = 'inline-flex items-center gap-1.5 text-sm font-semibold leading-none'

  if (status === 'debe') {
    return (
      <span className={cn(base, 'text-accent-text', className)}>
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
        <span>
          Debe
          {amountCents !== undefined ? (
            <>
              {' '}
              <Money cents={amountCents} />
            </>
          ) : null}
        </span>
      </span>
    )
  }

  if (status === 'saldo_a_favor') {
    return (
      <span className={cn(base, 'text-ink', className)}>
        <Plus aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
        <span>
          Saldo a favor
          {amountCents !== undefined ? (
            <>
              {' '}
              <Money cents={amountCents} />
            </>
          ) : null}
        </span>
      </span>
    )
  }

  return (
    <span className={cn(base, 'text-ink', className)}>
      <Check aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
      <span>Al día</span>
    </span>
  )
}
