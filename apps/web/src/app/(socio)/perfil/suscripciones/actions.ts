'use server'

import { sampleData, type GroupMember } from '@lonqui/core'
import { DEMO_NOT_SAVED, isDemoMode } from '@/lib/demo'
import type { FormState } from '@/views/perfil/form-state'

function memberIdOf(formData: FormData): string {
  const value = formData.get('memberId')
  return typeof value === 'string' ? value : ''
}

type Lookup = { ok: true; member: GroupMember } | { ok: false; message: string }

/**
 * Busca al integrante en la cuenta de quien pide y verifica que pueda gestionarlo: el responsable
 * gestiona a todo el grupo; quien no lo es, solo lo propio. El id viene del cliente, así que no se confía.
 */
async function findManageable(memberId: string, notFoundMessage: string): Promise<Lookup> {
  if (memberId === '') return { ok: false, message: notFoundMessage }
  const account = await sampleData.getAccount()
  const member = account.members.find((candidate) => candidate.id === memberId)
  if (!member) return { ok: false, message: notFoundMessage }
  if (!account.viewerIsGuardian && !member.isSelf) {
    return { ok: false, message: 'Solo el responsable del grupo puede gestionar la suscripción de otros integrantes.' }
  }
  return { ok: true, member }
}

/**
 * Suscribe a UN integrante al débito mensual de la cuota. Es un proceso aparte por
 * integrante y no toca la deuda anterior (esa se paga con un pago único).
 * TODO(S-pagos): crear la suscripción en Mobbex (ver `00-architecture.md`, D11) y redirigir a su checkout;
 * la suscripción recién queda activa cuando el webhook la confirma.
 */
export async function subscribeMemberAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const found = await findManageable(
    memberIdOf(formData),
    'No pudimos identificar a quién suscribir. Cerrá esta hoja y probá de nuevo.',
  )
  if (!found.ok) return { status: 'error', message: found.message }
  // Un doble envío sobre alguien ya suscripto crearía un segundo preapproval.
  if (found.member.subscription.active) {
    return { status: 'error', message: 'Esta persona ya tiene el débito automático activo.' }
  }
  if (isDemoMode()) return { status: 'info', message: DEMO_NOT_SAVED }
  await new Promise((resolve) => setTimeout(resolve, 800))
  return { status: 'success', message: 'Listo, pedimos la suscripción.' }
}

/**
 * Cancela la suscripción de UN integrante. No borra nada: las cuotas pagadas y la
 * historia quedan como están.
 * TODO(S-pagos): cancelar la suscripción en Mobbex y registrar el motivo/actor.
 */
export async function cancelSubscriptionAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const found = await findManageable(
    memberIdOf(formData),
    'No pudimos identificar la suscripción. Cerrá esta hoja y probá de nuevo.',
  )
  if (!found.ok) return { status: 'error', message: found.message }
  if (!found.member.subscription.active) {
    return { status: 'error', message: 'Esta persona no tiene el débito automático activo, no hay nada para cancelar.' }
  }
  if (isDemoMode()) return { status: 'info', message: DEMO_NOT_SAVED }
  await new Promise((resolve) => setTimeout(resolve, 800))
  return { status: 'success', message: 'Listo, cancelaste la suscripción.' }
}
