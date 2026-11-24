import { REDEEM_STATUSES, type AccessRequestInput, type RedeemInput, type RedeemStatus } from '@lonqui/core'

/*
 * Llamadas del ingreso desde el navegador. Son las únicas escrituras de estas pantallas y van al
 * mismo origen (`/api/v1`): la sesión llega como cookies que pone el servidor, nunca como un dato
 * que la vista maneje. Nada de esto se loguea: el cuerpo trae token, DNI, teléfono y nombres.
 */

async function postJson(url: string, body: unknown): Promise<{ http: number; json: unknown }> {
  const response = await fetch(url, {
    method: 'POST',
    credentials: 'same-origin',
    cache: 'no-store',
    // Que ni siquiera el origen salga en un pedido de esta página.
    referrerPolicy: 'no-referrer',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
  const json: unknown = await response.json().catch(() => null)
  return { http: response.status, json }
}

function isRedeemStatus(value: unknown): value is RedeemStatus {
  return typeof value === 'string' && (REDEEM_STATUSES as readonly string[]).includes(value)
}

/** Canjea la invitación. Siempre resuelve con un estado: la red caída o una respuesta rara son `error`. */
export async function redeemInvitation(input: RedeemInput): Promise<RedeemStatus> {
  try {
    const { http, json } = await postJson('/api/v1/access/redeem', input)
    const status = typeof json === 'object' && json !== null ? (json as { status?: unknown }).status : undefined
    if (isRedeemStatus(status)) return status
    if (http === 429) return 'rate_limited'
    // Un 400 sin estado no es "faltan datos" (eso lo dice el servidor con `missing_data`): es un error.
    return 'error'
  } catch {
    return 'error'
  }
}

export type AccessRequestOutcome = 'received' | 'rate_limited' | 'invalid' | 'error'

/** Manda el pedido de acceso. El éxito es siempre el mismo: nunca dice si un DNI existe. */
export async function submitAccessRequest(input: AccessRequestInput): Promise<AccessRequestOutcome> {
  try {
    const { http, json } = await postJson('/api/v1/access/requests', input)
    if (http === 429) return 'rate_limited'
    if (http === 400) return 'invalid'
    const received = typeof json === 'object' && json !== null && (json as { received?: unknown }).received === true
    return http >= 200 && http < 300 && received ? 'received' : 'error'
  } catch {
    return 'error'
  }
}
