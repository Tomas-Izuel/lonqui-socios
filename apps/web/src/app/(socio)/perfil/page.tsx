import { sampleData } from '@lonqui/core'
import { PerfilScreen } from '@/views/perfil/perfil-screen'
import { signOutAction } from './actions'

export default async function PerfilPage() {
  const [profile, account] = await Promise.all([sampleData.getProfile(), sampleData.getAccount()])
  return <PerfilScreen profile={profile} account={account} signOut={signOutAction} />
}
