'use client'

import { Button, ButtonLink } from '@/views/ui/button'
import { ScreenHeader } from '@/views/ui/screen-header'

/**
 * Carga de cualquier pantalla de Perfil: esqueleto con la forma de lo que viene
 * (cabecera + una superficie de filas), no un spinner. Estático a propósito,
 * igual que `ScreenSkeleton`: no suma movimiento.
 */
export function PerfilLoading() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Cargando…</span>
      <div aria-hidden="true" className="px-5 pt-[calc(var(--safe-top)+28px)]">
        <div className="flex items-center gap-4">
          <div className="size-14 rounded-full bg-line" />
          <div className="space-y-2">
            <div className="h-6 w-40 rounded-md bg-line" />
            <div className="h-4 w-32 rounded-md bg-line" />
          </div>
        </div>
        <div className="mt-6 divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
          {[0, 1, 2].map((row) => (
            <div key={row} className="flex min-h-16 items-center gap-3 px-4 py-3">
              <div className="size-6 rounded-md bg-line" />
              <div className="space-y-2">
                <div className="h-4 w-28 rounded-md bg-line" />
                <div className="h-3 w-44 rounded-md bg-line" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Error de cualquier pantalla de Perfil: dice qué pasó, que no se perdió nada y cómo seguir. */
export function PerfilError({ digest, onRetry }: { digest?: string | undefined; onRetry: () => void }) {
  return (
    <>
      <ScreenHeader title="No pudimos cargar esto" backHref="/perfil" />
      <div className="space-y-5 px-5">
        <p role="alert" className="text-base text-ink-soft">
          Algo falló de nuestro lado y no se guardó ningún cambio. Probá de nuevo; si sigue igual, hablá con la Comisión.
        </p>
        {digest ? <p className="num text-sm text-ink-soft">Código del error: {digest}</p> : null}
        <div className="flex flex-col gap-3">
          <Button variant="ink" size="lg" fullWidth onClick={onRetry}>
            Probar de nuevo
          </Button>
          <ButtonLink href="/" variant="quiet" size="lg" fullWidth>
            Ir al inicio
          </ButtonLink>
        </div>
      </div>
    </>
  )
}
