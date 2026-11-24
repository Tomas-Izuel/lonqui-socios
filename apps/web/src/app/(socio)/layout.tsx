import { sampleData } from '@lonqui/core'
import { AppShell } from '@/views/shell/app-shell'
import { issueQrAction } from './actions'

export default async function SocioLayout({ children }: { children: React.ReactNode }) {
  const profile = await sampleData.getProfile()

  return (
    <AppShell
      member={{ name: `${profile.firstName} ${profile.lastName}`, memberNumber: profile.memberNumber }}
      issueQr={issueQrAction}
    >
      {children}
    </AppShell>
  )
}
