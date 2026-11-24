import { sampleData, TZ } from '@lonqui/core'
import { AsistenciaScreen } from '@/views/asistencia/asistencia-screen'

export default async function AsistenciaPage() {
  const account = await sampleData.getAccount()
  const entries = await Promise.all(
    account.members.map(async (member) => [member.id, await sampleData.getAttendance(member.id)] as const),
  )
  // en-CA formatea como YYYY-MM-DD; la zona es la del club, nunca UTC.
  const todayIso = new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date())

  return <AsistenciaScreen members={account.members} attendance={Object.fromEntries(entries)} todayIso={todayIso} />
}
