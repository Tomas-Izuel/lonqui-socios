import { sampleData } from '@lonqui/core'
import { redirect } from 'next/navigation'
import { getPortalMe } from '@/adapters/session'
import { InicioMinimalScreen } from '@/views/inicio/inicio-minimal-screen'
import { InicioScreen } from '@/views/inicio/inicio-screen'
import { startDebtPaymentAction } from './cuotas/actions'
import { isSampleDataEnabled } from './sample-data'

export default async function InicioPage() {
  // Solo desarrollo: la pantalla completa con deudas y rachas de muestra.
  if (isSampleDataEnabled()) {
    const [profile, account] = await Promise.all([sampleData.getProfile(), sampleData.getAccount()])
    const entries = await Promise.all(
      account.members.map(async (member) => [member.id, await sampleData.getAttendance(member.id)] as const),
    )

    return (
      <InicioScreen
        firstName={profile.firstName}
        account={account}
        attendance={Object.fromEntries(entries)}
        viewerIsGuardian={account.viewerIsGuardian}
        onStartPayment={startDebtPaymentAction}
      />
    )
  }

  const me = await getPortalMe()
  if (!me) redirect('/entrar')
  return <InicioMinimalScreen firstName={me.firstName} members={me.members} />
}
