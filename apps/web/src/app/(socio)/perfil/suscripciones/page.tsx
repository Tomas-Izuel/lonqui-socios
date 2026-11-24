import { sampleData } from '@lonqui/core'
import { SuscripcionesScreen } from '@/views/perfil/suscripciones-screen'
import { cancelSubscriptionAction, subscribeMemberAction } from './actions'

export default async function SuscripcionesPage() {
  const account = await sampleData.getAccount()
  return <SuscripcionesScreen account={account} subscribe={subscribeMemberAction} cancel={cancelSubscriptionAction} />
}
