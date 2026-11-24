import { sampleData } from '@lonqui/core'
import { notFound } from 'next/navigation'
import { SuscripcionesScreen } from '@/views/perfil/suscripciones-screen'
import { cancelSubscriptionAction, subscribeMemberAction } from './actions'
import { isSampleDataEnabled } from '../../sample-data'

export default async function SuscripcionesPage() {
  // Todavía sin datos reales (TODO(S4)/TODO(S7)): con una cuenta real la ruta no existe.
  if (!isSampleDataEnabled()) notFound()

  const account = await sampleData.getAccount()
  return <SuscripcionesScreen account={account} subscribe={subscribeMemberAction} cancel={cancelSubscriptionAction} />
}
