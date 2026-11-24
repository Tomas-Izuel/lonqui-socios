import { sampleData } from '@lonqui/core'
import { notFound } from 'next/navigation'
import { ContrasenaScreen } from '@/views/perfil/contrasena-screen'
import { changePasswordAction, createPasswordAction } from './actions'
import { isSampleDataEnabled } from '../../sample-data'

export default async function ContrasenaPage() {
  // Todavía sin datos reales (TODO(S4)/TODO(S7)): con una cuenta real la ruta no existe.
  if (!isSampleDataEnabled()) notFound()

  const profile = await sampleData.getProfile()
  return <ContrasenaScreen profile={profile} createPassword={createPasswordAction} changePassword={changePasswordAction} />
}
