import Image from 'next/image'
import type { CSSProperties, HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type CristalVariant = 'hero' | 'list' | 'small'
type CristalPadding = 'none' | 'sm' | 'md' | 'lg'
type CristalTone = 'glass' | 'strong' | 'peach'

interface CristalProps extends HTMLAttributes<HTMLElement> {
  as?: 'section' | 'div' | 'header' | 'article'
  /** `hero`: lámina grande (32px); `list`: filas con divisores finos (28px); `small`: lámina chica (24px). */
  variant?: CristalVariant
  /** Relleno interno. Por defecto sale de la variante (`hero` lg, `list` ninguno, `small` md). */
  padding?: CristalPadding
  /** `glass` (por defecto), `strong` (más opaco: para leer sobre algo oscuro o movido) o `peach` (cristal teñido de durazno). */
  tone?: CristalTone
  /** Escudo del club de marca de agua, abajo a la derecha (decorativo): monocromo en durazno tenue, sin los verdes del PNG. */
  watermark?: boolean
  /** Retraso de la entrada en ms (a lo sumo un escalón por pantalla). */
  delay?: number
  /** Sin la entrada: la lámina aparece ya en su lugar. */
  still?: boolean
}

const SHAPES: Record<CristalVariant, string> = {
  hero: 'rounded-sheet',
  list: 'rounded-glass',
  small: 'rounded-3xl',
}

const PADDINGS: Record<CristalPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
}

const DEFAULT_PADDING: Record<CristalVariant, CristalPadding> = { hero: 'lg', list: 'none', small: 'md' }

const TONES: Record<CristalTone, string> = {
  glass: '',
  strong: 'lq-glass-strong',
  peach: 'lq-glass-peach',
}

/**
 * Lámina de cristal esmerilado: blanco translúcido con desenfoque del campo de luz, filo blanco de 1px, radio grande
 * y sombra suave (`.lq-glass` en globals.css). Es el único contenedor de contenido de la app: nada de láminas dentro
 * de láminas. Todo texto va en tinta; el contraste se mide contra el peor punto del campo detrás (peor caso: 15.7:1
 * la tinta y 7.2:1 la tinta suave). Entra con fundido y leve desplazamiento, una sola vez, en CSS puro: es visible
 * por defecto y los dos niveles de movimiento reducido apagan el recorrido. Con la opción propia de movimiento
 * reducido el cristal pierde el desenfoque (celulares viejos).
 */
export function Cristal({
  as: Tag = 'section',
  variant = 'small',
  padding = DEFAULT_PADDING[variant],
  tone = 'glass',
  watermark = false,
  delay = 0,
  still = false,
  className,
  style,
  children,
  ...rest
}: CristalProps) {
  return (
    <Tag
      className={cn(
        'lq-glass relative text-ink',
        SHAPES[variant],
        PADDINGS[padding],
        TONES[tone],
        variant === 'list' && 'overflow-hidden',
        watermark && 'isolate overflow-hidden',
        !still && 'lq-glass-in',
        className,
      )}
      style={{ '--glass-delay': `${delay}ms`, ...style } as CSSProperties}
      {...rest}
    >
      {watermark ? (
        <Image
          src="/escudo.png"
          width={465}
          height={512}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 -right-4 -z-10 h-56 w-auto select-none opacity-[0.11] [filter:grayscale(1)_contrast(0.45)_sepia(1)_hue-rotate(-14deg)_saturate(2.2)]"
        />
      ) : null}
      {children}
    </Tag>
  )
}
