'use client'

import { redeemInputSchema } from '@lonqui/core'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { ButtonLink } from '@/views/ui/button'
import { AccessFrame, AccessSheet, AccessTitle, NoScriptNotice } from './access-frame'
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
        <div role="status" aria-busy="true">
          <span className="sr-only">Cargando</span>
          <AccessSheet>
            <div aria-hidden="true" className="mx-auto h-8 w-4/5 rounded-card bg-peach-200" />
            <div aria-hidden="true" className="mx-auto mt-4 h-5 w-3/5 rounded-card bg-peach-100" />
            <div aria-hidden="true" className="mt-8 h-14 w-full rounded-full bg-peach-200" />
          </AccessSheet>
        </div>
        <NoScriptNotice />
      </AccessFrame>
    )
  }

  if (current === null) {
    return (
      <AccessFrame>
        <AccessSheet>
          <section aria-labelledby="sin-invitacion">
            <AccessTitle id="sin-invitacion">Necesitás una invitación</AccessTitle>
            <p className="mt-3 text-center text-base text-ink-soft">
              Para entrar a la app, la Comisión del club te manda un enlace por WhatsApp o te muestra un código QR en la
              sede. Abrilo desde este celular.
            </p>
            <p className="mt-3 text-center text-base text-ink-soft">Si ya tenés una invitación, abrí el enlace tal cual te llegó.</p>
            <ButtonLink href="/pedir-acceso" size="lg" fullWidth className="mt-6">
              No tengo invitación
            </ButtonLink>
          </section>
        </AccessSheet>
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
