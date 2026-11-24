'use client'

import { CircleAlert } from 'lucide-react'
import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': () => void
      theme: 'light'
      language: 'es'
      size: 'flexible'
    },
  ) => string
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

const turnstileApi = () => (window as Window & { turnstile?: TurnstileApi }).turnstile

interface TurnstileWidgetProps {
  siteKey: string | undefined
  /** Recibe el token cuando la persona pasa la verificación, y `null` cuando vence o falla. */
  onToken: (token: string | null) => void
  /** Subirlo pide una verificación nueva: el token es de un solo uso, tras un intento fallido ya no sirve. */
  resetKey: number
}

/**
 * CAPTCHA de Cloudflare Turnstile. El script se carga acá y en ningún otro lado: `/entrar`
 * (donde viaja el token de invitación) no admite scripts de terceros. Se renderiza con el API
 * explícito para guardar el token en el estado de la pantalla y bloquear el envío hasta tenerlo.
 */
export function TurnstileWidget({ siteKey, onToken, resetKey }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<string | null>(null)
  const onTokenRef = useRef(onToken)
  useEffect(() => {
    onTokenRef.current = onToken
  })
  const [scriptReady, setScriptReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const api = turnstileApi()
    const container = containerRef.current
    if (!scriptReady || !siteKey || !api || !container) return
    widgetIdRef.current = api.render(container, {
      sitekey: siteKey,
      callback: (token) => {
        setFailed(false)
        onTokenRef.current(token)
      },
      'expired-callback': () => onTokenRef.current(null),
      'error-callback': () => {
        onTokenRef.current(null)
        setFailed(true)
      },
      theme: 'light',
      language: 'es',
      size: 'flexible',
    })
    return () => {
      if (widgetIdRef.current) api.remove(widgetIdRef.current)
      widgetIdRef.current = null
    }
  }, [scriptReady, siteKey])

  const firstResetKey = useRef(resetKey)
  useEffect(() => {
    // El primer valor es el de montaje: no hay nada que reiniciar todavía.
    if (resetKey === firstResetKey.current || !widgetIdRef.current) return
    turnstileApi()?.reset(widgetIdRef.current)
  }, [resetKey])

  if (!siteKey) {
    return (
      <p role="alert" className="flex items-start gap-2 text-[15px] font-medium text-accent-text">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
        <span>La verificación no está disponible en este momento. Probá de nuevo más tarde.</span>
      </p>
    )
  }

  return (
    <div>
      <Script
        id="cf-turnstile"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
        onError={() => setFailed(true)}
      />
      {/* Alto reservado para que el widget no empuje el botón al aparecer. */}
      <div ref={containerRef} className="min-h-[65px]" />
      {failed ? (
        <p role="alert" className="mt-2 flex items-start gap-2 text-[15px] font-medium text-accent-text">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
          <span>No pudimos cargar la verificación. Revisá tu conexión y recargá la pantalla.</span>
        </p>
      ) : !scriptReady ? (
        <p role="status" className="mt-2 text-sm text-ink-soft">
          Cargando la verificación…
        </p>
      ) : null}
    </div>
  )
}
