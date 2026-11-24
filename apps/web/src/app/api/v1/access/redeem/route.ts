import { redeemInputSchema, type RedeemResult } from '@lonqui/core'
import { redeemToken } from '@/server/redeem'
import { allowRequest, getClientIp } from '@/server/rate-limit'
import { guardJsonPost } from '@/server/request-guard'

// Solo POST: un GET nunca consume nada (la vista previa de WhatsApp hace GET). Sin handler de GET,
// Next responde 405 por su cuenta.

const NO_STORE = { 'Cache-Control': 'no-store' } as const

function respond(body: RedeemResult | { error: string }, status = 200) {
  return Response.json(body, { status, headers: NO_STORE })
}

export async function POST(request: Request) {
  const rejected = guardJsonPost(request)
  if (rejected) return rejected

  if (!allowRequest('redeem', getClientIp(request.headers))) {
    return respond({ status: 'rate_limited' }, 429)
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return respond({ error: 'invalid_json' }, 400)
  }

  const parsed = redeemInputSchema.safeParse(json)
  if (!parsed.success) {
    // Solo el primer mensaje y campo (no se devuelve el valor que mandó la persona ni el token).
    const issue = parsed.error.issues[0]
    return respond({ error: issue ? `${String(issue.path[0] ?? 'body')}: ${issue.message}` : 'invalid_body' }, 400)
  }

  const result = await redeemToken(parsed.data)
  // Auth se quedó sin cupo (verifyOtp con 429): el token sigue vivo, la persona puede reintentar.
  return respond(result, result.status === 'rate_limited' ? 429 : 200)
}
