import { sampleData } from '@lonqui/core'
import { notFound } from 'next/navigation'
import { MemberFeesScreen } from '@/views/cuotas/member-fees-screen'
import { startDebtPaymentAction } from '../actions'

export default async function MemberFeesPage({ params }: { params: Promise<{ memberId: string }> }) {
  const [{ memberId }, account] = await Promise.all([params, sampleData.getAccount()])
  const member = account.members.find((candidate) => candidate.id === memberId)
  if (!member) notFound()

  return <MemberFeesScreen member={member} canPay={account.viewerIsGuardian || member.isSelf} onStartPayment={startDebtPaymentAction} />
}
