import type { CSSProperties, HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  /** Retraso en ms. Usalo para a lo sumo dos escalones por pantalla, no para una cascada. */
  delay?: number
  /** Cuánto sube al entrar, en px. */
  distance?: number
}

/**
 * Entrada de una sola vez: fade más un corrimiento corto, ease-out exponencial.
 * Se aplica al bloque principal de una pantalla, no a cada sección con la misma
 * entrada. Con movimiento reducido (sistema u opción propia) no hay recorrido:
 * el contenido aparece ya en su lugar. Es CSS puro (ver globals.css), por eso
 * sirve en Server Components y nunca deja contenido invisible si falla el JS.
 */
export function Reveal({ delay = 0, distance = 8, className, style, ...rest }: RevealProps) {
  const vars = {
    '--reveal-delay': `${delay}ms`,
    '--reveal-distance': `${distance}px`,
    ...style,
  } as CSSProperties

  return <div className={cn('lq-reveal', className)} style={vars} {...rest} />
}
