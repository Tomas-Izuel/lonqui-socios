'use client'

import type { QrToken } from '@lonqui/core'
import { Sun } from 'lucide-react'
import { useEffect, useState, type RefObject } from 'react'
import { Button } from '@/views/ui/button'
import { Sheet } from '@/views/ui/sheet'
import { QrCode } from './qr-code'

/** El token vive 60 s; se pide uno nuevo cada 30 s mientras la hoja está abierta. */
const RENEW_MS = 30_000
const TICK_MS = 250
/** A 390px da 335px y entra en el panel (350px de contenido) sin desbordar. */
const QR_SIZE = 'min(86vw, 340px)'

export interface QrMember {
  name: string
  memberNumber: string
}

interface QrSheetProps {
  open: boolean
  onClose: () => void
  /**
   * Cómo pedir un QR nuevo (llega inyectado, Server Action, para que la vista siga siendo pura) y a
   * nombre de quién. Sin esto todavía no hay QR real: la hoja lo dice en vez de mostrar uno de muestra.
   */
  qr?: { member: QrMember; issue: () => Promise<QrToken> } | undefined
  /** Botón que abrió la hoja: a él vuelve el foco al cerrar (Safari iOS no enfoca al tocar). */
  returnFocusRef?: RefObject<HTMLElement | null>
}

export function QrSheet({ open, onClose, qr, returnFocusRef }: QrSheetProps) {
  return (
    <Sheet open={open} onClose={onClose} title="Mi QR de ingreso" variant="grow" returnFocusRef={returnFocusRef}>
      {qr ? <QrContent issue={qr.issue} member={qr.member} /> : <QrComingSoon onClose={onClose} />}
    </Sheet>
  )
}

/** Hasta que exista el QR real (S5a) no se muestra ninguno: un QR de muestra parecería de verdad en la puerta. */
function QrComingSoon({ onClose }: { onClose: () => void }) {
  return (
    <div className="pt-2">
      <p className="text-lg font-bold leading-snug text-ink">El QR llega muy pronto</p>
      <p className="mt-2 text-base text-ink-soft">
        Cuando esté listo, vas a mostrarlo desde acá para entrar al club.
      </p>
      <Button variant="ink" size="lg" fullWidth className="mt-6" onClick={onClose}>
        Entendido
      </Button>
    </div>
  )
}

interface Snapshot {
  token: string
  /**
   * ms epoch del celular, calculado como recepción + vida (`ttlMs`). Nunca se compara el `expiresAt`
   * absoluto del servidor contra este reloj: con la hora del celular adelantada, cada token nacería vencido.
   */
  expiresAtLocal: number
  renewAt: number
}

function QrContent({ issue, member }: { issue: () => Promise<QrToken>; member: QrMember }) {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null)
  const [failed, setFailed] = useState(false)
  // Arranca en 0 y el primer tick lo pone al día: leer el reloj en el render no es puro.
  const [now, setNow] = useState(0)

  // Subir `attempt` reinicia el ciclo: es el "Reintentar" cuando falló la conexión.
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    // Número del último pedido: si el intervalo y `visibilitychange` se solapan, una respuesta tardía de un
    // pedido viejo no puede pisar al token más nuevo (ni reiniciar su cuenta regresiva).
    let latestRequest = 0
    const run = () => {
      // En segundo plano no se emiten tokens para nadie: al volver, `onVisible` pide uno.
      if (document.visibilityState === 'hidden') return
      const request = ++latestRequest
      issue().then(
        (next) => {
          if (cancelled || request !== latestRequest) return
          const received = Date.now()
          // `now` arranca en 0: sin esto el primer render calcularía ~1,7 millones de segundos.
          setNow(received)
          setSnapshot({ token: next.token, expiresAtLocal: received + next.ttlMs, renewAt: received + RENEW_MS })
          setFailed(false)
        },
        () => {
          if (!cancelled && request === latestRequest) setFailed(true)
        },
      )
    }
    run()
    const id = setInterval(run, RENEW_MS)
    // Con la pantalla bloqueada o la app en segundo plano el navegador frena los timers: al volver, el QR
    // puede estar vencido, así que se pide uno nuevo ya mismo en vez de esperar al próximo ciclo.
    const onVisible = () => {
      if (document.visibilityState === 'visible') run()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelled = true
      clearInterval(id)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [issue, attempt])

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), TICK_MS)
    return () => clearInterval(id)
  }, [])

  // Mientras la hoja está abierta, la pantalla no se apaga: el socio la sostiene frente al lector.
  useEffect(() => {
    let lock: WakeLockSentinel | null = null
    let cancelled = false
    const acquire = () => {
      navigator.wakeLock
        ?.request('screen')
        .then((sentinel) => {
          if (cancelled) {
            void sentinel.release()
            return
          }
          void lock?.release()
          lock = sentinel
        })
        .catch(() => {})
    }
    acquire()
    // El navegador suelta el wake lock cuando la página se oculta: hay que volver a pedirlo al mostrarse.
    const onVisible = () => {
      if (document.visibilityState === 'visible') acquire()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVisible)
      void lock?.release()
    }
  }, [])

  const expired = snapshot !== null && now >= snapshot.expiresAtLocal
  const secondsLeft = snapshot ? Math.max(0, Math.ceil((snapshot.renewAt - now) / 1000)) : 0
  const fraction = snapshot ? Math.min(1, Math.max(0, (snapshot.renewAt - now) / RENEW_MS)) : 0

  return (
    <div className="flex flex-col items-center pt-2">
      {/* Lámina blanca de contraste total: el QR nunca se apoya en una capa de color. */}
      <div className="relative rounded-card border border-line bg-white p-1 shadow-glass" style={{ width: QR_SIZE }}>
        {snapshot ? (
          <QrCode value={snapshot.token} className={expired ? 'opacity-25' : undefined} />
        ) : (
          <div className="flex aspect-square w-full items-center justify-center bg-white p-6 text-center text-base font-medium text-ink-soft">
            {failed ? 'No pudimos generar tu QR.' : 'Generando tu QR…'}
          </div>
        )}
        {expired && !failed ? (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-lg font-bold text-ink">
            Venció, renovando…
          </div>
        ) : null}
      </div>

      <div className="mt-5 text-center">
        <p className="text-lg font-bold leading-tight text-ink">{member.name}</p>
        <p className="mt-0.5 text-sm text-ink-soft">
          Socio Nº <span className="num font-medium text-ink">{member.memberNumber}</span>
        </p>
      </div>

      {snapshot && !expired ? (
        <div className="mt-5" style={{ width: QR_SIZE }}>
          <div className="h-1.5 overflow-hidden rounded-full bg-peach-100" aria-hidden="true">
            <div className="h-full origin-left bg-ink" style={{ transform: `scaleX(${fraction})` }} />
          </div>
          <p className="mt-2 flex items-baseline justify-between text-sm text-ink-soft">
            <span>Se renueva solo</span>
            <span className="num">{secondsLeft} s</span>
          </p>
        </div>
      ) : null}

      <p className="mt-4 flex items-center gap-2 text-sm font-medium text-ink">
        <Sun aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />
        Subí el brillo al máximo para que el lector te lea.
      </p>

      {/* Los cambios de estado se anuncian una vez, no en cada tick. */}
      <div role="status" className="mt-2 min-h-6 text-center text-sm">
        {failed ? (
          <p className="font-semibold text-accent-text">
            {snapshot ? 'No pudimos renovarlo. Revisá tu conexión.' : 'Revisá tu conexión e intentá de nuevo.'}
          </p>
        ) : expired ? (
          <p className="sr-only">El QR venció y se está renovando.</p>
        ) : null}
      </div>
      {failed ? (
        <Button
          variant="quiet"
          className="mt-2"
          onClick={() => {
            // El mensaje desaparece mientras reintenta; subir `attempt` corre `run()` de inmediato.
            setFailed(false)
            setAttempt((n) => n + 1)
          }}
        >
          Reintentar
        </Button>
      ) : null}
    </div>
  )
}
