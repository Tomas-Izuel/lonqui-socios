import type { FamilyAccount, GroupMember } from '@lonqui/core'

/** Integrantes cuya suscripción ve y gestiona este usuario: todo el grupo si es responsable, solo él si no. */
export function manageableMembers(account: FamilyAccount): GroupMember[] {
  return account.viewerIsGuardian ? account.members : account.members.filter((member) => member.isSelf)
}

/** Resumen de una línea para la fila de Perfil: "1 activa de 3", "Activa", "Sin suscripción". */
export function summarizeSubscriptions(members: GroupMember[]): string {
  const active = members.filter((member) => member.subscription.active).length
  if (members.length === 1) return active === 1 ? 'Activa' : 'Sin suscripción'
  if (active === 0) return `Ninguna activa de ${members.length}`
  return `${active} ${active === 1 ? 'activa' : 'activas'} de ${members.length}`
}
