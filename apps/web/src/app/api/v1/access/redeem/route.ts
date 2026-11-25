import { redeemInputSchema } from '@lonqui/core'
import { jsonNoStore, parseJsonBody } from '@/server/http'
import { redeemToken } from '@/server/redeem'
import { allowRequest, getClientIp } from '@/server/rate-limit'
import { guardJsonPost } from '@/server/request-guard'

// Solo POST: un GET nunca consume nada (la vista previa de WhatsApp hace GET). Sin handler de GET,
// Next responde 405 por su cuenta.

export async function POST(request: Request) {
  const rejected = guardJsonPost(request)
  if (rejected) return rejected

  if (!allowRequest('redeem', getClientIp(request.headers))) {
    return jsonNoStore({ status: 'rate_limited' }, 429)
  }

  const body = await parseJsonBody(request, redeemInputSchema)
  if (body.response) return body.response

  const result = await redeemToken(body.data)
  // Auth se quedó sin cupo (verifyOtp con 429): el token sigue vivo, la persona puede reintentar.
  return jsonNoStore(result, result.status === 'rate_limited' ? 429 : 200)
}
