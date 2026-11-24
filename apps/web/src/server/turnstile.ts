import 'server-only'
import { serverConfig } from '@/lib/supabase/config'
import { logWarn } from './log'

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const TIMEOUT_MS = 4000

/**
 * Verifica el token de Cloudflare Turnstile en el servidor. Falla cerrada: cualquier error de red,
 * timeout o respuesta rara cuenta como captcha inválido (mejor rechazar a un humano que dejar pasar un bot).
 * El token y la IP no se loguean.
 */
export async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  try {
    const body = new URLSearchParams({ secret: serverConfig().turnstileSecretKey, response: token })
    if (ip) body.set('remoteip', ip)

    const res = await fetch(VERIFY_URL, {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: 'no-store',
    })
    if (!res.ok) {
      logWarn('turnstile_http_error', { httpStatus: res.status })
      return false
    }
    const json: unknown = await res.json()
    return typeof json === 'object' && json !== null && (json as { success?: unknown }).success === true
  } catch {
    logWarn('turnstile_unreachable')
    return false
  }
}
