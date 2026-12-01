import 'server-only'
import { cache } from 'react'
import { mapPortalMe, PortalMeShapeError, sampleData, type PortalMe } from '@lonqui/core'
import { isDemoMode } from '@/lib/demo'
import { createSessionClient } from '@/lib/supabase/server'
import { logError } from '@/server/log'

/**
 * Adaptador de sesión: la API que consumen las páginas. Una llamada a core por función, sin reglas acá.
 * `signOutAction` vive en session.actions.ts ('use server' exige que el archivo exporte solo acciones)
 * y se re-exporta para que haya un único punto de entrada.
 */
export { signOutAction } from './session.actions'

/** Id del usuario de la sesión, con el JWT verificado (`getClaims`), no con la cookie sin validar. null si no hay sesión. */
export async function getSessionUserId(): Promise<string | null> {
  if (isDemoMode()) return 'demo' // sin Supabase: la cuenta de muestra es la única
  const supabase = await createSessionClient()
  const { data } = await supabase.auth.getClaims()
  return data?.claims.sub ?? null
}

/** Códigos de PostgREST/Postgres que significan "esta sesión no sirve": permiso denegado y JWT inválido o vencido. */
const AUTH_ERROR_CODES = new Set(['42501', 'PGRST301', 'PGRST303'])

/**
 * Quién es la sesión y a quién ve (RPC `portal_me`). null si no hay sesión o no es una cuenta activa de la app.
 * Un error TRANSITORIO de la RPC no es "sin cuenta": se lanza para que lo atrape `error.tsx` (con reintento) en vez de
 * mandar a `/entrar` a alguien que sí tiene cuenta. Memoizado por pedido: layout y páginas comparten la llamada.
 */
export const getPortalMe = cache(async (): Promise<PortalMe | null> => {
  if (isDemoMode()) {
    // Las pantallas de demo leen el grupo de `sampleData`; acá solo viaja la persona (Perfil), sin socios vinculados.
    const profile = await sampleData.getProfile()
    return { firstName: profile.firstName, lastName: profile.lastName, hasPassword: profile.hasPassword, hasVerifiedEmail: true, members: [] }
  }
  const supabase = await createSessionClient()
  const { data, error } = await supabase.rpc('portal_me')
  if (error) {
    // Una sesión que la base no acepta (permiso denegado, JWT vencido o ajeno) equivale a "sin cuenta":
    // reintentar no la arregla, hay que volver a entrar.
    if (AUTH_ERROR_CODES.has(error.code)) return null
    // Cualquier otra falla (red, base caída) es transitoria: se lanza para que `error.tsx` ofrezca reintentar.
    // Código y nada más: sin mensajes que puedan traer datos de la persona.
    throw new Error(`portal_me_failed:${error.code ?? 'unknown'}`)
  }
  try {
    return mapPortalMe(data)
  } catch (e) {
    // Forma inesperada del jsonb (desfase con la base): NO es "sin cuenta". Se loguea el código y se lanza, así lo ve
    // `error.tsx` y queda rastro, en vez de expulsar en silencio a todos los logueados a /entrar.
    if (e instanceof PortalMeShapeError) logError('portal_me_invalid_shape')
    throw e
  }
})
