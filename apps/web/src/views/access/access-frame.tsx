import type { HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '@/lib/cn'
import { Cristal } from '@/views/ui/cristal'
import { Escudo } from '@/views/ui/escudo'
import { InlineAlert } from '@/views/ui/inline-alert'
import { SCREEN_TITLE } from '@/views/ui/screen-header'

/**
 * Marco de las pantallas públicas de ingreso (`/entrar`, `/pedir-acceso`). Es la misma columna
 * de 480px del shell pero sin la píldora: todavía no hay sesión, así que no hay adónde navegar.
 * La primera imagen de la app es el escudo en un círculo de cristal, centrado sobre el campo de luz del club.
 */
export function AccessFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[480px] px-5">
      <header className="flex flex-col items-center pt-[calc(var(--safe-top)+40px)] text-center">
        <span className="lq-glass flex size-24 items-center justify-center rounded-full">
          <Escudo size="md" />
        </span>
        {/* El escudo ya dice el nombre del club a los lectores de pantalla: acá solo es rótulo visual. */}
        <p aria-hidden="true" className="mt-4 text-heading text-ink-soft">
          Club Naranja y Blanco
        </p>
      </header>
      <main className="pb-[calc(var(--safe-bottom)+40px)] pt-8">{children}</main>
    </div>
  )
}

/** La lámina de cristal donde vive el contenido de una pantalla de ingreso: título, texto y formulario juntos. */
export function AccessSheet({ children }: { children: ReactNode }) {
  return <Cristal variant="hero">{children}</Cristal>
}

/** Título héroe de las pantallas de ingreso (el `<h1>`): Geist 700, la única voz de título de la pantalla, centrado. */
export function AccessTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement> & { ref?: Ref<HTMLHeadingElement> }) {
  return <h1 className={cn(SCREEN_TITLE, 'text-center', className)} {...rest} />
}

/** Aviso para quien tiene JavaScript apagado: sin él no se puede canjear ni verificar nada. */
export function NoScriptNotice() {
  return (
    <noscript>
      <InlineAlert tone="info" className="mt-6">
        Para usar esta pantalla hace falta JavaScript. Activalo en tu navegador y volvé a abrir el enlace.
      </InlineAlert>
    </noscript>
  )
}
