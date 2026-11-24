import 'server-only'

/**
 * Límite por IP, EN MEMORIA, por instancia.
 *
 * LIMITACIÓN (a propósito, documentada en 02-development-S3-backend.md): en Vercel cada instancia de la
 * función tiene su propio Map y se recicla; no hay estado compartido. Esto frena ráfagas desde una IP
 * contra UNA instancia y nada más: un atacante repartido entre instancias lo supera. Es una primera
 * barrera barata, no la defensa. Los límites fuertes viven en la base: 5 intentos de DNI por token
 * (`portal_access_tokens.failed_checks`) y, en el pedido de acceso, 5/día por IP + 3/día por DNI
 * (`private.portal_rate_hit`).
 */

type Bucket = 'redeem' | 'requests'

const LIMITS: Record<Bucket, { max: number; windowMs: number }> = {
  // 60 y no 20: el QR de la sede hace que muchos socios canjeen desde el wifi del club (misma IP) y cada canje con
  // DNI son dos pedidos. El control real contra adivinar es el de la base (token de 256 bits + 5 intentos de DNI).
  redeem: { max: 60, windowMs: 10 * 60_000 },
  requests: { max: 10, windowMs: 10 * 60_000 },
}

/** Tope de claves guardadas para que el Map no crezca sin límite si llegan muchas IP distintas. */
const MAX_KEYS = 5000

const hits = new Map<string, { count: number; resetAt: number }>()

function sweep(now: number) {
  for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key)
}

/** true si el pedido entra; false si esa IP ya pasó el límite del bucket en la ventana actual. */
export function allowRequest(bucket: Bucket, ip: string | null, now = Date.now()): boolean {
  const { max, windowMs } = LIMITS[bucket]
  const key = `${bucket}:${ip ?? 'unknown'}`

  if (hits.size >= MAX_KEYS) sweep(now)
  const entry = hits.get(key)
  if (!entry || entry.resetAt <= now) {
    // Si después de barrer sigue lleno, se descarta la clave más vieja (la primera insertada).
    if (hits.size >= MAX_KEYS) {
      const oldest = hits.keys().next().value
      if (oldest !== undefined) hits.delete(oldest)
    }
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  entry.count += 1
  return entry.count <= max
}

/**
 * IP del cliente. En Vercel la plataforma sobreescribe `x-forwarded-for` (el primer valor es el cliente
 * real) y manda `x-real-ip`; no se usa ninguna cabecera que el cliente pueda fijar a gusto.
 * Fuera de Vercel (local) puede ser null.
 */
export function getClientIp(headers: Headers): string | null {
  const real = headers.get('x-real-ip')?.trim()
  if (real) return real
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || null
}
