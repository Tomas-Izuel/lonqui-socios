import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Cristal } from './cristal'

interface SurfaceProps extends Omit<ComponentProps<typeof Cristal>, 'variant' | 'padding' | 'as'> {
  /** 'card' = lámina chica (24px), 'sheet' = lámina héroe (32px). */
  radius?: 'card' | 'sheet'
  /** Relleno interno. Apagalo cuando adentro va una `SurfaceList` que llega a los bordes. */
  padded?: boolean
  as?: 'div' | 'section' | 'article'
}

/** Lámina de cristal de apoyo de listas y formularios (`Cristal` con la API de siempre). Nunca va adentro de otra `Surface`. */
export function Surface({ radius = 'card', padded = true, ...rest }: SurfaceProps) {
  return <Cristal variant={radius === 'card' ? 'small' : 'hero'} padding={padded ? 'md' : 'none'} still {...rest} />
}

/** Filas separadas por filo fino dentro de UNA sola lámina de cristal (no tarjetas sueltas). */
export function SurfaceList({
  className,
  children,
  ...rest
}: Omit<SurfaceProps, 'padded' | 'as' | 'radius'> & { children: ReactNode }) {
  return (
    <Cristal variant="list" still className={className} {...rest}>
      <ul className="divide-y divide-line/70">{children}</ul>
    </Cristal>
  )
}

interface RowProps {
  /** Lo que va antes del texto: un `Avatar`, un ícono. */
  leading?: ReactNode
  title: ReactNode
  description?: ReactNode
  /** Lo que va a la derecha: un `Money`, un `StatusMark`. */
  trailing?: ReactNode
  /** Flecha de "esto abre algo". Se prende sola si hay `href` y no se pasa `trailing`. */
  chevron?: boolean
  /** Fila navegable. */
  href?: string
  /** Fila que dispara una acción. Recibe el evento para que el abridor de una hoja pueda guardar su botón. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  className?: string
}

const ROW_BASE =
  'flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left transition-colors focus-visible:outline-offset-[-2px]'
const ROW_INTERACTIVE = 'hover:bg-white/50 active:bg-white/70'

export function Row({ leading, title, description, trailing, chevron, href, onClick, className }: RowProps) {
  const interactive = Boolean(href || onClick)
  const showChevron = chevron ?? (interactive && trailing === undefined)

  const body = (
    <>
      {leading ? <span className="shrink-0">{leading}</span> : null}
      <span className="min-w-0 flex-1">
        <span className="block break-words text-base font-bold leading-snug text-ink">{title}</span>
        {description ? <span className="block text-sm leading-snug text-ink-soft">{description}</span> : null}
      </span>
      {trailing ? <span className="shrink-0 text-right">{trailing}</span> : null}
      {showChevron ? <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-ink-soft" strokeWidth={1.75} /> : null}
    </>
  )

  const classes = cn(ROW_BASE, interactive && ROW_INTERACTIVE, className)

  return (
    <li>
      {href ? (
        <Link href={href} className={classes}>
          {body}
        </Link>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={classes}>
          {body}
        </button>
      ) : (
        <div className={classes}>{body}</div>
      )}
    </li>
  )
}
