import type { QrToken } from '@lonqui/core'
import type { ReactNode } from 'react'
import { PillNav } from './pill-nav'
import type { QrMember } from './qr-sheet'

interface AppShellProps {
  /**
   * Con qué emitir el QR de ingreso (Server Action) y a nombre de quién. Sin esto la hoja del QR
   * avisa que llega pronto, en vez de mostrar un QR que no es de nadie.
   */
  qr?: { member: QrMember; issue: () => Promise<QrToken> } | undefined
  children: ReactNode
}

/**
 * Marco de todas las pantallas del socio: una columna de ~480px centrada (en
 * escritorio, con el terreno gris alrededor) y la barra píldora anclada a ella.
 * El contenido scrollea por debajo de la barra; `pb-nav` deja el aire para que
 * no tape nada.
 */
export function AppShell({ qr, children }: AppShellProps) {
  return (
    <div className="relative mx-auto min-h-dvh w-full max-w-[480px] bg-ground md:border-x md:border-line">
      <main className="pb-nav">{children}</main>
      <PillNav qr={qr} />
    </div>
  )
}
