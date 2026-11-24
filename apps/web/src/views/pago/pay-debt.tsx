'use client'

import { Check, CircleAlert } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useId, useRef, useState, useTransition } from 'react'
import { cn } from '@/lib/cn'
import { DURATION, EASE_OUT_EXPO } from '@/lib/motion'
import { Button } from '@/views/ui/button'
import { Money } from '@/views/ui/money'
import { Sheet } from '@/views/ui/sheet'
import { useMotionPreference } from '@/views/shell/motion-preference'
import { countLabel, joinMonths, type PayableDebt } from './payable'

interface PayDebtProps {
  /** Deudas pagables. Sin deuda no hay botón ni hoja: la regla vive acá además de en el servidor. */
  debts: PayableDebt[]
  /** Texto del botón que abre la hoja. */
  triggerLabel: string
  /** Server Action: recibe ids de integrantes, nunca montos. */
  onStart: (memberIds: string[]) => Promise<{ ok: boolean }>
  className?: string
}

/** Botón "Pagar" más la hoja con las deudas elegibles. */
export function PayDebt({ debts, triggerLabel, onStart, className }: PayDebtProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  if (debts.length === 0) return null

  return (
    <>
      <Button
        ref={triggerRef}
        variant="primary"
        size="lg"
        fullWidth
        className={className}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        {triggerLabel}
      </Button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="Pagar lo que se debe"
        closeLabel="Cerrar sin pagar"
        returnFocusRef={triggerRef}
      >
        <PayDebtContent debts={debts} onStart={onStart} onDone={() => setOpen(false)} />
      </Sheet>
    </>
  )
}

type Phase = 'choosing' | 'sent'

// El estado vive acá adentro: la hoja monta este contenido al abrirse, así que al cerrarla todo se reinicia.
function PayDebtContent({
  debts,
  onStart,
  onDone,
}: {
  debts: PayableDebt[]
  onStart: PayDebtProps['onStart']
  onDone: () => void
}) {
  const { reduced } = useMotionPreference()
  const [selected, setSelected] = useState<Set<string>>(() => new Set(debts.map((debt) => debt.memberId)))
  const [phase, setPhase] = useState<Phase>('choosing')
  const [failed, setFailed] = useState(false)
  const [pending, startTransition] = useTransition()
  const sentHeading = useRef<HTMLHeadingElement>(null)

  const chosen = debts.filter((debt) => selected.has(debt.memberId))
  const totalCents = chosen.reduce((sum, debt) => sum + debt.amountCents, 0)

  useEffect(() => {
    if (phase === 'sent') sentHeading.current?.focus()
  }, [phase])

  const toggle = (memberId: string) => {
    setFailed(false)
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(memberId)) next.delete(memberId)
      else next.add(memberId)
      return next
    })
  }

  const pay = () => {
    setFailed(false)
    startTransition(async () => {
      try {
        const result = await onStart(chosen.map((debt) => debt.memberId))
        if (result.ok) setPhase('sent')
        else setFailed(true)
      } catch {
        setFailed(true)
      }
    })
  }

  if (phase === 'sent') {
    return (
      <div role="status" className="pb-2 pt-6">
        <h3
          ref={sentHeading}
          tabIndex={-1}
          className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-ink outline-none"
        >
          Listo, registramos tu pedido de pago.
        </h3>
        {/* TODO(S-pagos): cuando exista el init_point de Mercado Pago, acá va la redirección y el texto vuelve a hablar de ella. */}
        <p className="mt-3 text-base text-ink-soft">
          Son <Money cents={totalCents} className="font-semibold text-ink" />. Cuando el pago se confirme,
          las cuotas se actualizan solas.
        </p>
        <Button variant="quiet" size="lg" fullWidth className="mt-6" onClick={onDone}>
          Listo
        </Button>
      </div>
    )
  }

  return (
    <div className="pt-2">
      <p className="text-sm text-ink-soft">Elegí por quién pagás. Se paga solo lo que está vencido.</p>

      <fieldset className="mt-4">
        <legend className="sr-only">Deudas a pagar</legend>
        <ul className="divide-y divide-line border-y border-line">
          {debts.map((debt) => (
            <DebtOption
              key={debt.memberId}
              debt={debt}
              checked={selected.has(debt.memberId)}
              onToggle={() => toggle(debt.memberId)}
            />
          ))}
        </ul>
      </fieldset>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <span className="text-base font-semibold text-ink">Total a pagar</span>
        <span aria-live="polite" aria-atomic="true">
          <motion.span
            key={totalCents}
            initial={reduced ? false : { opacity: 0.35 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT_EXPO }}
            className="inline-block text-2xl font-bold tracking-[-0.02em] text-ink"
          >
            <Money cents={totalCents} />
          </motion.span>
        </span>
      </div>

      {failed ? (
        <p role="alert" className="mt-4 flex items-start gap-2 text-sm font-medium text-accent-text">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          No pudimos iniciar el pago. Probá de nuevo.
        </p>
      ) : null}

      <Button
        variant="primary"
        size="lg"
        fullWidth
        className="mt-4"
        loading={pending}
        disabled={chosen.length === 0}
        onClick={pay}
      >
        Pagar con Mercado Pago
      </Button>
      {chosen.length === 0 ? (
        <p className="mt-3 text-center text-sm text-ink-soft">Elegí al menos una deuda para pagar.</p>
      ) : null}
    </div>
  )
}

function DebtOption({ debt, checked, onToggle }: { debt: PayableDebt; checked: boolean; onToggle: () => void }) {
  const noteId = useId()

  return (
    <li>
      <label className="flex min-h-16 cursor-pointer items-center gap-3 py-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          aria-describedby={debt.hasSubscription ? noteId : undefined}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex size-7 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150',
            'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink',
            checked ? 'border-ink bg-ink text-white' : 'border-line-strong bg-surface text-transparent',
          )}
        >
          <Check className="size-4" strokeWidth={2.25} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold leading-snug text-ink">{debt.name}</span>
          <span className="block text-sm leading-snug text-ink-soft">
            {countLabel(debt.months.length, 'cuota', 'cuotas')}
            {debt.months.length > 0 ? `: ${joinMonths(debt.months)}` : ''}
          </span>
          {debt.hasSubscription ? (
            <span id={noteId} className="mt-1 block text-sm leading-snug text-ink-soft">
              La suscripción activa no cubre estas cuotas: se pagan aparte.
            </span>
          ) : null}
        </span>
        <Money cents={debt.amountCents} className="text-base font-semibold text-ink" />
      </label>
    </li>
  )
}
