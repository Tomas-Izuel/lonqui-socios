import { sampleData } from '@lonqui/core'
import { ContrasenaScreen } from '@/views/perfil/contrasena-screen'
import { changePasswordAction, createPasswordAction } from './actions'

export default async function ContrasenaPage() {
  const profile = await sampleData.getProfile()
  return <ContrasenaScreen profile={profile} createPassword={createPasswordAction} changePassword={changePasswordAction} />
}
