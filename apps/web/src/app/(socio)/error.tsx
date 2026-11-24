'use client'

import { ErrorState } from '@/views/estados/error-state'

// El error no se loguea con datos del socio (CLAUDE.md): el digest de Next alcanza para rastrearlo.
// En Next 16 `reset` solo limpia el estado del boundary y no vuelve a pedir datos: `retry` sí re-renderiza la ruta.
export default function SocioError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <ErrorState onRetry={retry} />
}
