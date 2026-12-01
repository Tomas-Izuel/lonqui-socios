import type { ReactNode } from 'react'
import { Cristal } from '@/views/ui/cristal'
import { Escudo } from '@/views/ui/escudo'

interface EstadoCristalProps {
  firstName: string
  /** El estado en la escala display: es el `<h1>` de Inicio. */
  title: ReactNode
  description: ReactNode
  /** La acción del estado (pagar), si la hay. */
  children?: ReactNode
}

/**
 * Primer viewport de Inicio: la fila del saludo (escudo en un círculo de cristal) y la lámina héroe con el escudo
 * de marca de agua y el estado en grande. Devuelve un fragmento: quien lo usa pone el gutter y el espacio entre
 * piezas. Todo va en tinta; la tinta suave (7.2:1 en el peor punto) alcanza para lo secundario.
 */
export function EstadoCristal({ firstName, title, description, children }: EstadoCristalProps) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="lq-glass flex size-11 shrink-0 items-center justify-center rounded-full">
          <Escudo size="sm" className="h-7" />
        </span>
        <p className="min-w-0 text-base font-semibold">Hola, {firstName}</p>
      </div>
      <Cristal variant="hero" watermark aria-labelledby="estado">
        <h1 id="estado" className="text-display text-balance">
          {title}
        </h1>
        <p className="mt-3 text-base text-ink-soft">{description}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </Cristal>
    </>
  )
}
