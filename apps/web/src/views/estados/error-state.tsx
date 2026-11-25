'use client'

import { Button } from '@/views/ui/button'
import { ERROR_BODY, ERROR_RETRY, ERROR_TITLE } from './error-copy'

interface ErrorStateProps {
  /** Reintenta renderizar la ruta y volver a pedir los datos (el `retry` de error.tsx). */
  onRetry: () => void
}

/** Estado de error de una pantalla: dice qué pasó y cómo seguir. */
export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="px-5 pt-[calc(var(--safe-top)+48px)]">
      <h1 className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">{ERROR_TITLE}</h1>
      <p className="mt-3 text-base text-ink-soft">{ERROR_BODY}</p>
      <Button variant="ink" size="lg" fullWidth className="mt-6" onClick={onRetry}>
        {ERROR_RETRY}
      </Button>
    </div>
  )
}
