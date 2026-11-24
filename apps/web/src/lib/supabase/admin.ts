import 'server-only'
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@lonqui/core'
import { publicConfig, serverConfig } from './config'

/**
 * Cliente con la secret key (service_role). SOLO para: el Auth Admin API y las RPC de servicio
 * `portal_*` (que solo ejecuta service_role), siempre detrás de un token de un solo uso o de una
 * verificación de captcha. Nunca para leer ni escribir datos de dominio "como el socio".
 *
 * Sin sesión: no persiste ni refresca nada. Se crea por pedido (es barato y no guarda estado).
 */
export function createAdminClient() {
  return createClient<Database>(publicConfig().url, serverConfig().secretKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
}
