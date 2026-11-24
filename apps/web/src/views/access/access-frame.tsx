import type { ReactNode } from 'react'
import { Escudo } from '@/views/ui/escudo'

/**
 * Marco de las pantallas públicas de ingreso (`/entrar`, `/pedir-acceso`). Es la misma columna
 * de 480px del shell pero sin la píldora: todavía no hay sesión, así que no hay adónde navegar.
 */
export function AccessFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[480px] bg-ground md:border-x md:border-line">
      <main className="px-5 pb-[calc(var(--safe-bottom)+40px)] pt-[calc(var(--safe-top)+24px)]">
        <Escudo size="md" />
        {children}
      </main>
    </div>
  )
}

/** Aviso para quien tiene JavaScript apagado: sin él no se puede canjear ni verificar nada. */
export function NoScriptNotice() {
  return (
    <noscript>
      <p className="mt-6 rounded-card border border-line-strong bg-surface p-5 text-base font-medium text-ink">
        Para usar esta pantalla hace falta JavaScript. Activalo en tu navegador y volvé a abrir el enlace.
      </p>
    </noscript>
  )
}
