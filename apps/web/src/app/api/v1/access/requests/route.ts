import { accessRequestInputSchema, normalizePhoneAR, type AccessRequestResult } from '@lonqui/core'
import { createAdminClient } from '@/lib/supabase/admin'
import { badRequest, jsonNoStore, parseJsonBody } from '@/server/http'
import { logWarn } from '@/server/log'
import { allowRequest, getClientIp } from '@/server/rate-limit'
import { guardJsonPost } from '@/server/request-guard'
import { verifyTurnstile } from '@/server/turnstile'

// Pedido de acceso de quien no tiene invitación. La respuesta es SIEMPRE { received: true }: nunca
// dice si un DNI existe ni si el pedido se descartó por un límite.

const RECEIVED: AccessRequestResult = { received: true }

/** `p_client_key` cuando no hay IP: una constante, nunca un dato de la persona. */
const UNKNOWN_CLIENT = 'unknown-client'

/** La tabla guarda `phone_raw` con un máximo de 30 (check en la base); el schema deja 40. */
const PHONE_RAW_MAX = 30

export async function POST(request: Request) {
  const rejected = guardJsonPost(request)
  if (rejected) return rejected

  const ip = getClientIp(request.headers)

  // Límite por instancia: se descarta en silencio igual que el de la base (misma respuesta).
  if (!allowRequest('requests', ip)) {
    logWarn('access_request_rate_limited_memory')
    return jsonNoStore(RECEIVED)
  }

  const body = await parseJsonBody(request, accessRequestInputSchema)
  if (body.response) return body.response
  const input = body.data
  if (input.phone.length > PHONE_RAW_MAX) return badRequest('phone: Teléfono demasiado largo')

  // Captcha ANTES de tocar la base. Mensaje genérico: no se distingue vencido de inválido.
  if (!(await verifyTurnstile(input.captchaToken, ip))) return badRequest('captcha')

  // TODO(M2): pasar settings.default_phone_area_code como segundo argumento.
  const phone = normalizePhoneAR(input.phone)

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

  return jsonNoStore(RECEIVED)
}
