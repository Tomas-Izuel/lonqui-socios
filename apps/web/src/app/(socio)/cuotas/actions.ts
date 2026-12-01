'use server'

import { sampleData } from '@lonqui/core'
import { isDemoMode } from '@/lib/demo'

/** Un grupo familiar no llega ni cerca; el tope frena listas armadas a mano. */
const MAX_MEMBER_IDS = 20

/** `reason: 'demo'`: en la demo pública el pago todavía no existe y la vista lo explica sin tono de error. */
export type StartPaymentResult = { ok: true } | { ok: false; reason?: 'demo' }

/**
 * Inicia el pago de la deuda de los integrantes elegidos.
 * Reglas: solo se paga lo que se debe (un integrante sin deuda se rechaza) y solo el responsable del
 * grupo paga por otros: quien no lo es solo puede pagar su propio id.
 * Los ids van al servidor y se validan contra la cuenta: el cliente no manda montos.
 */
// TODO(S-pagos): reemplazar por la RPC real (crea la preferencia de Mercado Pago y devuelve su init_point).
export async function startDebtPaymentAction(memberIds: string[]): Promise<StartPaymentResult> {
  // Demo: no se cobra ni se simula un cobro; la vista muestra su aviso de que los pagos llegan pronto.
  if (isDemoMode()) return { ok: false, reason: 'demo' }
  if (!Array.isArray(memberIds) || memberIds.length === 0 || memberIds.length > MAX_MEMBER_IDS || memberIds.some((id) => typeof id !== 'string')) {
    return { ok: false }
  }
  // Ids repetidos no pueden cobrar dos veces lo mismo: se deduplica antes de validar y de armar el pago.
  const uniqueIds = [...new Set(memberIds)]

  const account = await sampleData.getAccount()
  const payable = account.viewerIsGuardian ? account.members : account.members.filter((member) => member.isSelf)
  const indebted = new Set(payable.filter((member) => member.debtCents > 0).map((member) => member.id))
  if (!uniqueIds.every((id) => indebted.has(id))) return { ok: false }

  await new Promise((resolve) => setTimeout(resolve, 600))
  return { ok: true }
}
