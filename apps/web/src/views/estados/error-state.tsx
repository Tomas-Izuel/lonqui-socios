'use client'

import { CloudOff } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button } from '@/views/ui/button'
import { Cristal } from '@/views/ui/cristal'
import { SCREEN_TITLE } from '@/views/ui/screen-header'
import { ERROR_BODY, ERROR_RETRY, ERROR_TITLE } from './error-copy'

interface ErrorStateProps {
  /** Reintenta renderizar la ruta y volver a pedir los datos (el `retry` de error.tsx). */
  onRetry: () => void
}

/**
 * Estado de error de una pantalla: una lámina héroe con un ícono en círculo, qué pasó y cómo seguir, sin alarma de color.
 * Deja el mismo margen lateral y superior que las láminas reales (20px), así que no salta al reintentar.
 */
export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div className="px-5 pt-[calc(var(--safe-top)+20px)]">
      <Cristal variant="hero" role="alert">
        <span className="flex size-14 items-center justify-center rounded-full border border-white/70 bg-accent/20">
          <CloudOff aria-hidden="true" className="size-6 text-ink" strokeWidth={1.75} />
        </span>
        <h1 className={cn('mt-5', SCREEN_TITLE)}>{ERROR_TITLE}</h1>
        <p className="mt-3 text-base font-medium text-ink-soft">{ERROR_BODY}</p>
        <Button variant="primary" size="lg" fullWidth className="mt-6" onClick={onRetry}>
          {ERROR_RETRY}
        </Button>
      </Cristal>
    </div>
  )
}
