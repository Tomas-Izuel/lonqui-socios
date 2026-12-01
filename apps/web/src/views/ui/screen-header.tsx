import { ChevronLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { IconButtonLink } from './icon-button'

/** Única voz de título de pantalla: Geist 700 con tracking apretado (escala `text-title`), todo en tinta. */
export const SCREEN_TITLE = 'text-title text-balance break-words text-ink'

/** Mismo título a la escala de sección y en tinta suave (7.2:1 como mínimo). Va aparte y no sumado: `cn` no resuelve conflictos de Tailwind. */
const SECONDARY_TITLE = 'text-heading text-balance break-words text-ink-soft'

interface ScreenHeaderProps {
  /** Título de la pantalla: es el `<h1>`. */
  title: ReactNode
  /** Con `backHref` aparece el botón circular "Volver". */
  backHref?: string
  /** Lo que va a la derecha del título (el escudo, una acción). */
  trailing?: ReactNode
  /** Título de segundo orden: baja a la escala de sección y en tinta suave, para pantallas donde manda otra cosa (el estado). */
  secondary?: boolean
  className?: string
}

/** Cabecera de pantalla sobre el campo de luz: botón de volver de cristal (si la pantalla es hija de otra) y título. */
export function ScreenHeader({ title, backHref, trailing, secondary = false, className }: ScreenHeaderProps) {
  return (
    <header className={cn('flex items-center gap-3 px-5 pb-4 pt-[calc(var(--safe-top)+20px)]', className)}>
      {backHref ? <IconButtonLink href={backHref} icon={ChevronLeft} label="Volver" /> : null}
      <h1 className={cn('min-w-0 flex-1', secondary ? SECONDARY_TITLE : SCREEN_TITLE)}>{title}</h1>
      {trailing ? <div className="shrink-0">{trailing}</div> : null}
    </header>
  )
}
