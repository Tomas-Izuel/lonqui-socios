import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ScreenHeaderProps {
  /** Título de la pantalla: es el `<h1>`. */
  title: ReactNode
  /** Con `backHref` aparece el botón "Volver". */
  backHref?: string
  /** Lo que va a la derecha del título (el escudo, una acción). */
  trailing?: ReactNode
  className?: string
}

/** Cabecera de pantalla: título grande y, si la pantalla es hija de otra, volver. */
export function ScreenHeader({ title, backHref, trailing, className }: ScreenHeaderProps) {
  return (
    <header
      className={cn('px-5 pb-4 pt-[calc(var(--safe-top)+20px)]', className)}
    >
      {backHref ? (
        <Link
          href={backHref}
          aria-label="Volver"
          className="-ml-3 mb-1 inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-hover active:bg-hover"
        >
          <ChevronLeft aria-hidden="true" className="size-6" strokeWidth={1.75} />
        </Link>
      ) : null}
      <div className="flex items-center justify-between gap-4">
        <h1 className="min-w-0 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">{title}</h1>
        {trailing ? <div className="shrink-0">{trailing}</div> : null}
      </div>
    </header>
  )
}
