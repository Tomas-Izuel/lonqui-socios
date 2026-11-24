'use client'

import { Button } from '@/views/ui/button'

interface ErrorStateProps {
  /** Reintenta renderizar la ruta y volver a pedir los datos (el `retry` de error.tsx). */
  onRetry: () => void
}

/** Estado de error de una pantalla: dice qué pasó y cómo seguir. */
export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="px-5 pt-[calc(var(--safe-top)+48px)]">
      <h1 className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">No pudimos cargar esta pantalla</h1>
      <p className="mt-3 text-base text-ink-soft">
        Puede ser la señal. Tu cuenta y tus pagos no se tocaron. Probá de nuevo en un momento.
      </p>
      <Button variant="ink" size="lg" fullWidth className="mt-6" onClick={onRetry}>
        Reintentar
      </Button>
    </div>
  )
}
