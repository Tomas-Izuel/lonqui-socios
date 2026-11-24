import { accessRequestInputSchema, normalizePhoneAR, type AccessRequestResult } from '@lonqui/core'
import { createAdminClient } from '@/lib/supabase/admin'
import { serverConfig } from '@/lib/supabase/config'
import { logWarn } from '@/server/log'
import { allowRequest, getClientIp } from '@/server/rate-limit'
import { guardJsonPost } from '@/server/request-guard'
import { verifyTurnstile } from '@/server/turnstile'

// Pedido de acceso de quien no tiene invitación. La respuesta es SIEMPRE { received: true }: nunca
// dice si un DNI existe ni si el pedido se descartó por un límite.

const NO_STORE = { 'Cache-Control': 'no-store' } as const
const RECEIVED: AccessRequestResult = { received: true }

/** `p_client_key` cuando no hay IP: una constante, nunca un dato de la persona. */
const UNKNOWN_CLIENT = 'unknown-client'

/** La tabla guarda `phone_raw` con un máximo de 30 (check en la base); el schema deja 40. */
const PHONE_RAW_MAX = 30

function bad(error: string) {
  return Response.json({ error }, { status: 400, headers: NO_STORE })
}

export async function POST(request: Request) {
  const rejected = guardJsonPost(request)
  if (rejected) return rejected

  const ip = getClientIp(request.headers)

  // Límite por instancia: se descarta en silencio igual que el de la base (misma respuesta).
  if (!allowRequest('requests', ip)) {
    logWarn('access_request_rate_limited_memory')
    return Response.json(RECEIVED, { headers: NO_STORE })
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return bad('invalid_json')
  }

  const parsed = accessRequestInputSchema.safeParse(json)
  if (!parsed.success || parsed.data.phone.length > PHONE_RAW_MAX) {
    const issue = parsed.success ? null : parsed.error.issues[0]
    return bad(issue ? `${String(issue.path[0] ?? 'body')}: ${issue.message}` : 'phone: Teléfono demasiado largo')
  }
  const input = parsed.data

  // Captcha ANTES de tocar la base. Mensaje genérico: no se distingue vencido de inválido.
  if (!(await verifyTurnstile(input.captchaToken, ip))) return bad('captcha')

  const phone = normalizePhoneAR(input.phone, serverConfig().defaultPhoneAreaCode)

  try {
    const { data, error } = await createAdminClient().rpc('portal_submit_access_request', {
      p_first_name: input.firstName,
      p_last_name: input.lastName,
      p_dni: input.dni,
      p_phone_raw: input.phone,
      // La columna acepta null pero no vacío; los tipos generados no marcan los args como nullables.
      p_phone_e164: ('e164' in phone ? phone.e164 : null) as string,
      p_email: (input.email || null) as string,
      p_message: (input.message || null) as string,
      p_people: input.people.map((p) => ({
        first_name: p.firstName,
        last_name: p.lastName,
        dni: p.dni || null,
        relationship: p.relationship,
      })),
      p_client_key: ip ?? UNKNOWN_CLIENT,
    })
    if (error) logWarn('access_request_rpc_failed', { rpcCode: error.code })
    else if (data === false) logWarn('access_request_rate_limited_db')
  } catch {
    logWarn('access_request_unexpected')
  }

  return Response.json(RECEIVED, { headers: NO_STORE })
}
