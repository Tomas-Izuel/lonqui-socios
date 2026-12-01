import type { QrToken } from '@lonqui/core'
import type { CSSProperties, ReactNode } from 'react'
import { DemoBanner } from './demo-banner'
import { DemoProvider } from './demo-context'
import { PillNav } from './pill-nav'
import type { QrMember } from './qr-sheet'

interface AppShellProps {
  /**
   * Con qué emitir el QR de ingreso (Server Action) y a nombre de quién. Sin esto la hoja del QR
   * avisa que llega pronto, en vez de mostrar un QR que no es de nadie.
   */
  qr?: { member: QrMember; issue: () => Promise<QrToken> } | undefined
  /** Demo pública: franja de aviso arriba de todo. */
  demo?: boolean
  children: ReactNode
}

/**
 * Marco de todas las pantallas del socio: una columna de ~480px centrada sobre el campo de luz (que vive en
 * `body::before`, fijo y detrás de todo, así que la columna es transparente y el cristal siempre tiene fondo) y la
 * píldora de cristal anclada a ella. El contenido scrollea por debajo de la barra; `pb-nav` deja el aire para que
 * no tape nada.
 */
export function AppShell({ qr, demo = false, children }: AppShellProps) {
  return (
    // Con el banner arriba, él ya absorbe el notch: las cabeceras no lo suman otra vez.
    <div
      className="relative mx-auto min-h-dvh w-full max-w-[480px]"
      style={demo ? ({ '--safe-top': '0px' } as CSSProperties) : undefined}
    >
      <DemoProvider demo={demo}>
        {demo ? <DemoBanner /> : null}
        <main className="pb-nav">{children}</main>
        <PillNav qr={qr} />
      </DemoProvider>
    </div>
  )
}
