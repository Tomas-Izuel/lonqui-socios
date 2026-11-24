import { sampleData } from '@lonqui/core'
import { redirect } from 'next/navigation'
import { getPortalMe, signOutAction } from '@/adapters/session'
import { PerfilScreen } from '@/views/perfil/perfil-screen'
import { isSampleDataEnabled } from '../sample-data'

export default async function PerfilPage() {
  const me = await getPortalMe()
  if (!me) redirect('/entrar')

  // Las opciones de Perfil (datos, suscripciones, contraseña) aún leen datos de muestra: solo en desarrollo.
  const sample = isSampleDataEnabled()
    ? await Promise.all([sampleData.getProfile(), sampleData.getAccount()]).then(([profile, account]) => ({ profile, account }))
    : undefined

  return (
    <PerfilScreen
      firstName={me.firstName}
      lastName={me.lastName}
      hasPassword={me.hasPassword}
      hasVerifiedEmail={me.hasVerifiedEmail}
      sample={sample}
      signOut={signOutAction}
    />
  )
}
