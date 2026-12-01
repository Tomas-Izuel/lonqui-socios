import { sampleData } from '@lonqui/core'
import { redirect } from 'next/navigation'
import { getPortalMe, getSessionUserId } from '@/adapters/session'
import { AppShell } from '@/views/shell/app-shell'
import { issueQrAction } from './actions'
import { isDemoMode } from '@/lib/demo'
import { isSampleDataEnabled } from './sample-data'

/**
 * Guarda de sesión de toda la app del socio. Sin sesión, o con una sesión que no es una cuenta
 * activa de socio, se vuelve a /entrar. Es comodidad y no defensa: la barrera real es la base
 * (RLS), y un layout no se vuelve a ejecutar en cada navegación del cliente.
 */
export default async function SocioLayout({ children }: { children: React.ReactNode }) {
  const userId = await getSessionUserId()
  if (!userId) redirect('/entrar')
  const me = await getPortalMe()
  if (!me) redirect('/entrar')

  // El QR de muestra solo existe con datos de muestra; con una cuenta real la hoja dice que llega pronto.
  const qr = isSampleDataEnabled()
    ? await sampleData.getProfile().then((profile) => ({
        member: { name: `${profile.firstName} ${profile.lastName}`, memberNumber: profile.memberNumber },
        issue: issueQrAction,
      }))
    : undefined

  return (
    <AppShell qr={qr} demo={isDemoMode()}>
      {children}
    </AppShell>
  )
}
