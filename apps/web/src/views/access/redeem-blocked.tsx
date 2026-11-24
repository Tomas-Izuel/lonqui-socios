'use client'

import { REDEEM_MESSAGES, type RedeemStatus } from '@lonqui/core'
import { useEffect, useRef } from 'react'
import { Reveal } from '@/views/ui/reveal'

/** Estados en los que reintentar con el mismo enlace no sirve: la persona tiene que pedir otra cosa. */
const BLOCKED_STATUSES = [
  'invalid',
  'locked',
  'dni_has_account',
  'member_has_self_account',
  'account_mismatch',
  'account_blocked',
  'staff_account',
] as const satisfies readonly RedeemStatus[]

export type BlockedStatus = (typeof BLOCKED_STATUSES)[number]

export function isBlockedStatus(status: RedeemStatus): status is BlockedStatus {
  return (BLOCKED_STATUSES as readonly string[]).includes(status)
}

/** Con estos el siguiente paso es esperar un enlace nuevo; con los otros el mensaje ya dice qué hacer. */
const WAITS_FOR_NEW_LINK: readonly BlockedStatus[] = ['invalid', 'locked', 'account_mismatch', 'dni_has_account', 'member_has_self_account']

/**
 * Resultado sin salida con ese enlace. El texto sale de `REDEEM_MESSAGES` (un solo lugar) y no
 * agrega detalle: no distingue un enlace vencido de uno usado ni de uno inexistente. No ofrece
 * "No tengo invitación": quien llega con un enlace vencido puede tener cuenta, y lo que corresponde
 * es pedirle a la Comisión uno nuevo (el mensaje lo dice).
 * El foco pasa al bloque al aparecer, para que lector de pantalla y teclado sigan desde el resultado.
 */
export function RedeemBlocked({ status }: { status: BlockedStatus }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    ref.current?.focus()
  }, [])

  return (
    <Reveal>
      <section
        ref={ref}
        tabIndex={-1}
        role="alert"
        aria-labelledby="sin-ingreso"
        className="mt-8 outline-none"
      >
        <h1 id="sin-ingreso" className="text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
          No pudimos darte el ingreso
        </h1>
        <p className="mt-3 text-base text-ink-soft">{REDEEM_MESSAGES[status]}</p>
        {WAITS_FOR_NEW_LINK.includes(status) ? (
          <p className="mt-3 text-base text-ink-soft">Cuando tengas el enlace nuevo, abrilo desde este celular.</p>
        ) : null}
      </section>
    </Reveal>
  )
}
