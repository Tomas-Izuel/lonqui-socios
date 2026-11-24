'use client'

import { PerfilError } from '@/views/perfil/perfil-states'

export default function PerfilErrorBoundary({ error, retry }: { error: unknown; retry: () => void }) {
  // Solo el digest (un id): el mensaje del error podría traer datos personales.
  const digest = error instanceof Error ? (error as Error & { digest?: string }).digest : undefined
  return <PerfilError digest={digest} onRetry={retry} />
}
