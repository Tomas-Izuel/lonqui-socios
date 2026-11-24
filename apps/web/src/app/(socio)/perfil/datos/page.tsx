import { sampleData } from '@lonqui/core'
import { notFound } from 'next/navigation'
import { DatosScreen } from '@/views/perfil/datos-screen'
import { updateContactAction } from './actions'
import { isSampleDataEnabled } from '../../sample-data'

export default async function DatosPage() {
  // Todavía sin datos reales (TODO(S4)/TODO(S7)): con una cuenta real la ruta no existe.
  if (!isSampleDataEnabled()) notFound()

  const profile = await sampleData.getProfile()
  return <DatosScreen profile={profile} updateContact={updateContactAction} />
}
