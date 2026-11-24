import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import type { HTMLAttributes, MouseEvent, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  /** 'card' = 20px, 'sheet' = 28px. */
  radius?: 'card' | 'sheet'
  /** Relleno interno. Apagalo cuando adentro va una `SurfaceList` que llega a los bordes. */
  padded?: boolean
  as?: 'div' | 'section' | 'article'
}

/** Contenedor blanco con filo de 1px y sombra suave. Nunca va adentro de otra `Surface`. */
export function Surface({ radius = 'card', padded = true, as: Tag = 'div', className, ...rest }: SurfaceProps) {
  return (
    <Tag
      className={cn(
        'border border-line bg-surface shadow-soft',
        radius === 'card' ? 'rounded-card' : 'rounded-sheet',
        padded && 'p-5',
        className,
      )}
      {...rest}
    />
  )
}

/** Filas separadas por filo fino dentro de UNA sola superficie (no tarjetas sueltas). */
export function SurfaceList({
  radius,
  className,
  children,
  ...rest
}: Omit<SurfaceProps, 'padded' | 'as'> & { children: ReactNode }) {
  return (
    <Surface radius={radius} padded={false} className={cn('overflow-hidden', className)} {...rest}>
      <ul className="divide-y divide-line">{children}</ul>
    </Surface>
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
const ROW_INTERACTIVE = 'hover:bg-hover active:bg-hover'

export function Row({ leading, title, description, trailing, chevron, href, onClick, className }: RowProps) {
  const interactive = Boolean(href || onClick)
  const showChevron = chevron ?? (interactive && trailing === undefined)

  const body = (
    <>
      {leading ? <span className="shrink-0">{leading}</span> : null}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-base font-semibold leading-snug text-ink">{title}</span>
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
