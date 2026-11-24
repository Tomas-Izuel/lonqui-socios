'use client'

import type { GroupMember } from '@lonqui/core'
import { formatDayShort } from '@lonqui/core'
import { useActionState, useEffect, useRef, useState } from 'react'
import { Button, ButtonLink } from '@/views/ui/button'
import { Money } from '@/views/ui/money'
import { FormMessage } from './form-message'
import { IDLE_FORM_STATE, type FormAction } from './form-state'
import { SubmitButton } from './submit-button'

interface SubscriptionSheetBodyProps {
  member: GroupMember
  subscribe: FormAction
  cancel: FormAction
  onClose: () => void
}

/** Lo que dice la regla de pagos, en una frase llana. Se repite al decidir, que es cuando se necesita. */
function DebtNotice({ member }: { member: GroupMember }) {
  if (member.debtCents <= 0) return null
  return (
    <div className="rounded-2xl bg-ground px-4 py-3.5">
      <p className="text-[15px] text-ink">
        {member.firstName} debe <Money cents={member.debtCents} className="font-semibold text-accent-text" /> de cuotas
        anteriores. La suscripción no las cubre: se pagan aparte.
      </p>
      <ButtonLink href={`/cuotas/${member.id}`} variant="link" className="mt-1 -ml-1">
        Pagar la deuda de {member.firstName}
      </ButtonLink>
    </div>
  )
}

function Done({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="space-y-5 pt-4">
      <FormMessage state={{ status: 'success', message }} />
      <Button variant="quiet" size="lg" fullWidth onClick={onClose}>
        Listo
      </Button>
    </div>
  )
}

/** Suscribir a un integrante que todavía no tiene débito automático. */
function SubscribeBody({ member, subscribe, onClose }: Omit<SubscriptionSheetBodyProps, 'cancel'>) {
  const [state, formAction] = useActionState(subscribe, IDLE_FORM_STATE)

  if (state.status === 'success') return <Done message={state.message ?? 'Listo.'} onClose={onClose} />

  return (
    <form action={formAction} method="post" className="space-y-5 pt-4">
      <input type="hidden" name="memberId" value={member.id} />

      <div>
        <p className="text-sm text-ink-soft">Cuota mensual</p>
        <p className="text-[32px] font-bold leading-tight tracking-[-0.03em] text-ink">
          <Money cents={member.subscription.amountCents} />
          <span className="ml-1.5 text-base font-medium tracking-normal text-ink-soft">por mes</span>
        </p>
      </div>

      <p className="text-base text-ink-soft">
        La suscripción se encarga de la cuota mensual: se paga sola cada mes. Es solo para {member.firstName}; el resto
        del grupo no cambia. La deuda anterior se paga aparte.
      </p>

      <DebtNotice member={member} />
      <FormMessage state={state} />

      <div className="space-y-2">
        <SubmitButton>Suscribir con Mercado Pago</SubmitButton>
        <p className="text-center text-sm text-ink-soft">Podés cancelarla cuando quieras desde acá.</p>
      </div>
    </form>
  )
}

/** Ver una suscripción activa y, si hace falta, cancelarla en un segundo paso que dice qué pasa. */
function ManageBody({ member, cancel, onClose }: Omit<SubscriptionSheetBodyProps, 'subscribe'>) {
  const [state, formAction] = useActionState(cancel, IDLE_FORM_STATE)
  const [confirming, setConfirming] = useState(false)
  const confirmHeading = useRef<HTMLHeadingElement>(null)
  const { subscription } = member

  // Al pasar al paso de confirmación el botón que se tocó desaparece: el foco va al texto nuevo.
  useEffect(() => {
    if (confirming) confirmHeading.current?.focus()
  }, [confirming])

  if (state.status === 'success') return <Done message={state.message ?? 'Listo.'} onClose={onClose} />

  if (confirming) {
    return (
      <form action={formAction} method="post" className="space-y-5 pt-4">
        <input type="hidden" name="memberId" value={member.id} />
        <h3 ref={confirmHeading} tabIndex={-1} className="text-lg font-semibold tracking-[-0.02em] text-ink outline-none">
          ¿Cancelar la suscripción de {member.firstName}?
        </h3>
        <p className="text-base text-ink-soft">
          Desde el próximo mes no se debita más la cuota, y vas a tener que pagarla por tu cuenta. Lo que ya se pagó y la
          historia de {member.firstName} quedan como están.
        </p>
        <FormMessage state={state} />
        <div className="flex flex-col gap-3">
          <SubmitButton variant="ink">Sí, cancelar suscripción</SubmitButton>
          <Button variant="quiet" size="lg" fullWidth onClick={() => setConfirming(false)}>
            Mejor no
          </Button>
        </div>
      </form>
    )
  }

  return (
    <div className="space-y-5 pt-4">
      <dl className="divide-y divide-line rounded-2xl border border-line">
        <div className="flex items-baseline justify-between gap-4 px-4 py-3">
          <dt className="text-sm text-ink-soft">Cuota mensual</dt>
          <dd className="text-base font-semibold text-ink">
            <Money cents={subscription.amountCents} />
          </dd>
        </div>
        {subscription.nextChargeOn ? (
          <div className="flex items-baseline justify-between gap-4 px-4 py-3">
            <dt className="text-sm text-ink-soft">Próximo débito</dt>
            <dd className="num text-base font-semibold text-ink">{formatDayShort(subscription.nextChargeOn)}</dd>
          </div>
        ) : null}
        {subscription.methodLabel ? (
          <div className="flex items-baseline justify-between gap-4 px-4 py-3">
            <dt className="text-sm text-ink-soft">Medio</dt>
            <dd className="text-right text-base font-semibold text-ink">{subscription.methodLabel}</dd>
          </div>
        ) : null}
      </dl>

      <p className="text-base text-ink-soft">
        Mientras esté activa, la cuota de cada mes se paga sola. Si tiene deuda anterior, se paga aparte.
      </p>

      <DebtNotice member={member} />

      <Button variant="quiet" size="lg" fullWidth onClick={() => setConfirming(true)}>
        Cancelar suscripción
      </Button>
    </div>
  )
}

export function SubscriptionSheetBody({ member, subscribe, cancel, onClose }: SubscriptionSheetBodyProps) {
  return member.subscription.active ? (
    <ManageBody member={member} cancel={cancel} onClose={onClose} />
  ) : (
    <SubscribeBody member={member} subscribe={subscribe} onClose={onClose} />
  )
}
