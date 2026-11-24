import { sampleData } from '@lonqui/core'
import { InicioScreen } from '@/views/inicio/inicio-screen'
import { startDebtPaymentAction } from './cuotas/actions'

export default async function InicioPage() {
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
