import { sampleData } from '@lonqui/core'
import { DatosScreen } from '@/views/perfil/datos-screen'
import { updateContactAction } from './actions'

export default async function DatosPage() {
  const profile = await sampleData.getProfile()
  return <DatosScreen profile={profile} updateContact={updateContactAction} />
}
