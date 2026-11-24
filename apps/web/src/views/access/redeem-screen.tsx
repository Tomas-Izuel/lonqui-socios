'use client'

import { redeemInputSchema } from '@lonqui/core'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { ButtonLink } from '@/views/ui/button'
import { Reveal } from '@/views/ui/reveal'
import { AccessFrame, NoScriptNotice } from './access-frame'
import { RedeemBlocked } from './redeem-blocked'
import { RedeemForm } from './redeem-form'

const subscribeHash = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}
const readHash = () => window.location.hash
const hashOnServer = () => ''
const noopSubscribe = () => () => {}

/** El fragmento no viaja al servidor: el token solo puede leerse en el navegador. */
function tokenFromHash(hash: string): string | null {
  const value = new URLSearchParams(hash.replace(/^#/, '')).get('t')
  return value && value.trim() !== '' ? value.trim() : null
}

/**
 * Página de llegada de `/entrar`. Es inerte: abrirla no consume nada (la vista previa de
 * WhatsApp y los escáneres de enlaces también hacen un GET). Lee el token del fragmento
 * (`#t=…`), lo guarda en memoria y lo saca de la URL enseguida, para que no quede en el
 * historial ni se copie al compartir la pantalla.
 */
export function RedeemScreen() {
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const hash = useSyncExternalStore(subscribeHash, readHash, hashOnServer)
  const fromHash = tokenFromHash(hash)

  // Se adopta el token durante el render (patrón de ajustar estado propio) para que ya esté a salvo
  // en memoria cuando el efecto de abajo lo borre de la URL.
  const [token, setToken] = useState<string | null>(null)
  if (fromHash !== null && fromHash !== token) setToken(fromHash)
  const current = fromHash ?? token

  useEffect(() => {
    if (fromHash === null) return
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [fromHash])

  if (!isClient) {
    return (
      <AccessFrame>
        <div role="status" aria-busy="true" className="mt-8">
          <span className="sr-only">Cargando</span>
          <div aria-hidden="true" className="h-9 w-4/5 rounded-card bg-[#efefec]" />
          <div aria-hidden="true" className="mt-4 h-5 w-3/5 rounded-card bg-[#efefec]" />
          <div aria-hidden="true" className="mt-8 h-64 w-full rounded-card bg-[#efefec]" />
        </div>
        <NoScriptNotice />
      </AccessFrame>
    )
  }

  if (current === null) {
    return (
      <AccessFrame>
        <Reveal>
          <section aria-labelledby="sin-invitacion" className="mt-8">
            <h1 id="sin-invitacion" className="text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
              Necesitás una invitación
            </h1>
            <p className="mt-3 text-base text-ink-soft">
              Para entrar a la app, la Comisión del club te manda un enlace por WhatsApp o te muestra un código QR en la
              sede. Abrilo desde este celular.
            </p>
            <p className="mt-3 text-base text-ink-soft">Si ya tenés una invitación, abrí el enlace tal cual te llegó.</p>
            <ButtonLink href="/pedir-acceso" size="lg" fullWidth className="mt-6">
              No tengo invitación
            </ButtonLink>
          </section>
        </Reveal>
      </AccessFrame>
    )
  }

  // Un enlace cortado o con basura no llega al servidor: se trata igual que uno vencido.
  if (!redeemInputSchema.shape.token.safeParse(current).success) {
    return (
      <AccessFrame>
        <RedeemBlocked status="invalid" />
      </AccessFrame>
    )
  }

  return (
    <AccessFrame>
      <RedeemForm key={current} token={current} />
    </AccessFrame>
  )
}
