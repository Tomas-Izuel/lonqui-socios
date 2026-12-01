'use client'

import { Block, ListSheet, SkeletonFrame } from '@/views/estados/screen-skeleton'
import { Button, ButtonLink } from '@/views/ui/button'
import { Cristal } from '@/views/ui/cristal'
import { ScreenHeader } from '@/views/ui/screen-header'
import { Surface } from '@/views/ui/surface'

/**
 * Carga de cualquier pantalla de Perfil: esqueleto con la forma de lo que viene, no un spinner. Calca la geometría de
 * `PerfilScreen`: la fila del título, la lámina héroe (círculo del escudo y dos líneas) y la lámina de lista con tres
 * filas de 68px. Las `Cristal` van sin entrada, así que al llegar los datos no hay salto. Estático a propósito (sin pulso).
 */
export function PerfilLoading() {
  return (
    <SkeletonFrame>
      <div className="px-5 pb-4 pt-[calc(var(--safe-top)+20px)]">
        <Block className="h-[31px] w-28" />
      </div>
      <div className="space-y-6 px-5">
        <Cristal variant="hero" still>
          <div className="flex items-center gap-4">
            <div className="size-16 shrink-0 rounded-full bg-peach-200" />
            <div className="min-w-0 flex-1 space-y-2">
              <Block className="h-[31px] w-3/4" />
              <Block className="h-6 w-1/2 bg-peach-100" />
            </div>
          </div>
        </Cristal>
        <ListSheet rows={3} />
      </div>
    </SkeletonFrame>
  )
}

/** Error de cualquier pantalla de Perfil: dice qué pasó, que no se perdió nada y cómo seguir. */
export function PerfilError({ digest, onRetry }: { digest?: string | undefined; onRetry: () => void }) {
  return (
    <>
      <ScreenHeader title="No pudimos cargar esto" backHref="/perfil" />
      <div className="space-y-5 px-5">
        <Surface role="alert">
          <p className="text-base text-ink">
            Algo falló de nuestro lado y no se guardó ningún cambio. Probá de nuevo; si sigue igual, hablá con la Comisión.
          </p>
          {digest ? <p className="num mt-3 text-sm text-ink-soft">Código del error: {digest}</p> : null}
        </Surface>
        <div className="flex flex-col gap-3">
          <Button variant="primary" size="lg" fullWidth onClick={onRetry}>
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
