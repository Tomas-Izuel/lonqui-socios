import 'server-only'
import { createAdminClient } from '@/lib/supabase/admin'
import { logWarn } from './log'

/**
 * Operaciones del Auth Admin API que usa el canje. Todas con la secret key, todas detrás de un token
 * de un solo uso ya validado por `portal_token_peek`. Ningún valor sensible se loguea.
 */

export type OtpType = 'magiclink' | 'recovery'

/**
 * Dominio sin buzón de los emails sintéticos (`<uuid>@dominio`). Es una constante y no una variable de entorno:
 * es el mismo en todos los ambientes. TODO(antes de producción): reemplazar por un subdominio propio del club
 * sin buzón (el hosted puede validar el dominio; `example.com` es reservado y nunca tiene buzón).
 */
const SYNTHETIC_EMAIL_DOMAIN = 'sin-correo.example.com'

/** Crea el usuario de Auth de una cuenta nueva: email sintético sin buzón, ya confirmado, sin contraseña. */
export async function createSyntheticUser(): Promise<{ userId: string } | null> {
  const email = `${crypto.randomUUID()}@${SYNTHETIC_EMAIL_DOMAIN}`
  const { data, error } = await createAdminClient().auth.admin.createUser({ email, email_confirm: true })
  if (error || !data.user) {
    logWarn('auth_create_user_failed', { httpStatus: error?.status, authCode: error?.code })
    return null
  }
  return { userId: data.user.id }
}

/** Limpieza de un usuario recién creado cuyo canje falló. Si falla, queda un huérfano: se loguea solo el id. */
export async function deleteAuthUser(userId: string): Promise<boolean> {
  const { error } = await createAdminClient().auth.admin.deleteUser(userId)
  if (error) {
    logWarn('auth_delete_user_failed', { userId, httpStatus: error.status, authCode: error.code })
    return false
  }
  return true
}

/**
 * Hash de un solo uso para abrir sesión, SIN mandar mail.
 *
 * TRAMPA DE SP1: `generateLink` con un email que no existe CREA un usuario aunque el registro esté
 * cerrado. Por eso el email nunca viene de la persona ni de un argumento: se lee de Auth por id acá
 * adentro, y recién ahí se genera el enlace.
 */
export async function createSessionHash(userId: string): Promise<{ tokenHash: string; type: OtpType } | null> {
  const admin = createAdminClient()

  const { data: found, error: readError } = await admin.auth.admin.getUserById(userId)
  const email = found?.user?.email
  if (readError || !email) {
    logWarn('auth_get_user_failed', { userId, httpStatus: readError?.status, authCode: readError?.code })
    return null
  }

  const { data, error } = await admin.auth.admin.generateLink({ type: 'magiclink', email })
  const props = data?.properties
  if (error || !props?.hashed_token) {
    logWarn('auth_generate_link_failed', { userId, httpStatus: error?.status, authCode: error?.code })
    return null
  }

  // Lo que dice generateLink manda (SP1, punto 3); solo se aceptan los tipos que dieron sesión.
  const type = props.verification_type
  if (type !== 'magiclink' && type !== 'recovery') {
    logWarn('auth_unexpected_verification_type', { userId })
    return null
  }
  return { tokenHash: props.hashed_token, type }
}

/**
 * Revoca una sesión que se abrió con `verifyOtp` pero nunca se entregó (el consumo del token no dio ok).
 * Sin esto, una cuenta existente (enlace de ingreso de una cuenta bloqueada, por ejemplo) quedaría con una
 * sesión viva en Auth que nadie tiene en la mano. Mejor esfuerzo: si falla se loguea solo el código.
 */
export async function revokeUndeliveredSession(accessToken: string | undefined, userId: string): Promise<void> {
  if (!accessToken) return
  const { error } = await createAdminClient().auth.admin.signOut(accessToken, 'local')
  if (error) logWarn('auth_revoke_session_failed', { userId, httpStatus: error.status, authCode: error.code })
}
