'use client'

import { ErrorState } from '@/views/estados/error-state'

// Sin datos de la persona en el error: solo el digest de Next sirve para rastrearlo.
export default function PedirAccesoError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[480px] bg-ground md:border-x md:border-line">
      <ErrorState onRetry={retry} />
    </div>
  )
}
