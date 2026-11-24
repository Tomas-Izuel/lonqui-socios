'use client'

import { ErrorState } from '@/views/estados/error-state'

/**
 * Último recurso por debajo del layout raíz. Existe porque `(socio)/error.tsx` no envuelve al
 * `(socio)/layout.tsx` de su propio segmento: si el layout lanza (p. ej. un corte de la base al
 * pedir `portal_me`), lo atrapa este. Sin mensajes técnicos: el digest de Next alcanza para rastrearlo.
 */
export default function RootError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[480px] bg-ground md:border-x md:border-line">
      <ErrorState onRetry={retry} />
    </div>
  )
}
