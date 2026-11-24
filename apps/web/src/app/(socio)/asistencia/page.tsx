import { sampleData, TZ } from '@lonqui/core'
import { notFound } from 'next/navigation'
import { AsistenciaScreen } from '@/views/asistencia/asistencia-screen'
import { isSampleDataEnabled } from '../sample-data'

export default async function AsistenciaPage() {
  // Asistencia todavía no tiene datos reales: con una cuenta real la ruta no existe.
  if (!isSampleDataEnabled()) notFound()

  const account = await sampleData.getAccount()
  const entries = await Promise.all(
    account.members.map(async (member) => [member.id, await sampleData.getAttendance(member.id)] as const),
  )
  // en-CA formatea como YYYY-MM-DD; la zona es la del club, nunca UTC.
  const todayIso = new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date())

  return <AsistenciaScreen members={account.members} attendance={Object.fromEntries(entries)} todayIso={todayIso} />
}
