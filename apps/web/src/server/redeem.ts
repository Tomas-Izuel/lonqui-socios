import 'server-only'
import { normalizePhoneAR, REDEEM_STATUSES, type RedeemInput, type RedeemResult, type RedeemStatus } from '@lonqui/core'
import { createAdminClient } from '@/lib/supabase/admin'
import { createMemorySessionClient, createSessionClient } from '@/lib/supabase/server'
import { createSessionHash, createSyntheticUser, deleteAuthUser, revokeUndeliveredSession } from './auth-admin'
import { logError, logWarn } from './log'

/**
 * Canje de un token de ingreso (00-architecture §4.A.5 con el ajuste A1, SP1 y SP5). El route handler solo
 * parsea y llama acá.
 *
 * Orden (idéntico para invitación y enlace de ingreso):
 *   1. peek            valida el token y el DNI de conocimiento, sin consumir.
 *   2. datos           invitación sin sesión y sin nombre/DNI/términos -> `missing_data` YA, antes de crear nada en Auth.
 *   3. usuario         invitación: el de la sesión si ya hay una (suma vínculos), si no uno nuevo con email
 *                      sintético. Enlace de ingreso: la cuenta del token.
 *   4. generateLink    el hash de un solo uso (sin mail, sin límite por IP).
 *   5. verifyOtp       contra un almacén de cookies EN MEMORIA. Es lo único con límite por IP en Auth (30 por 5 min,
 *                      compartido por todo el club mientras no haya Sb-Forwarded-For), por eso va ANTES de consumir:
 *                      si da 429, el token propio sigue vivo y la persona reintenta.
 *   6. consume         atómico: consume el token y crea cuenta + vínculos. Si no da ok: se borra el usuario que se
 *                      creó en este pedido, se revoca la sesión no entregada y se descarta el almacén en memoria.
 *   7. commit          recién con `consume` ok se copian las cookies al `cookies()` real.
 *
 * Con sesión ya iniciada que solo suma vínculos no hace falta 4 ni 5: se consume y se devuelve ok.
 *
 * Ventana de riesgo que queda: entre `consume` ok y que la cookie llegue al celular (la respuesta HTTP se pierde en
 * una red móvil). Es local al servidor y a la red de la persona; no hay límite de Auth de por medio.
 * El token y el hash de Auth nunca salen en una respuesta ni en un log.
 */

const KNOWN = new Set<string>(REDEEM_STATUSES)
const asStatus = (s: unknown): RedeemStatus => (typeof s === 'string' && KNOWN.has(s) ? (s as RedeemStatus) : 'error')

/** Un reintento de `verifyOtp` ante 429: el token propio sigue vivo y un 429 no gasta el hash de Auth. */
const VERIFY_RETRY_DELAY_MS = 1200

const hasInviteData = (i: RedeemInput) => Boolean(i.firstName && i.lastName && i.personDni && i.termsAccepted)

export async function redeemToken(input: RedeemInput): Promise<RedeemResult> {
  let createdUserId: string | null = null
  const cleanupCreatedUser = async () => {
    if (createdUserId) await deleteAuthUser(createdUserId)
    createdUserId = null
  }

  try {
    const admin = createAdminClient()

    // 1. peek
    const { data: peekRows, error: peekError } = await admin.rpc('portal_token_peek', {
      p_token: input.token,
      p_dni: input.checkDni,
    })
    const peek = peekRows?.[0]
    if (peekError || !peek) {
      logError('redeem_peek_failed', { rpcCode: peekError?.code })
      return { status: 'error' }
    }
    if (peek.status !== 'ok') return { status: asStatus(peek.status) }

    // 2-3. usuario (y datos)
    const session = await createSessionClient()
    const { data: sessionData } = await session.auth.getUser()
    const sessionUserId = sessionData.user?.id ?? null

    let userId: string
    if (peek.purpose === 'login') {
      if (!peek.account_id) {
        logError('redeem_login_without_account', { tokenId: peek.token_id })
        return { status: 'error' }
      }
      // Un enlace de ingreso no necesita ningún dato: la cuenta ya existe.
      userId = peek.account_id
    } else if (peek.purpose === 'invite') {
      if (sessionUserId) {
        userId = sessionUserId
      } else {
        // Sin sesión es una cuenta nueva: se pide nombre, DNI y términos antes de tocar Auth.
        if (!hasInviteData(input)) return { status: 'missing_data' }
        const created = await createSyntheticUser()
        if (!created) return { status: 'error' }
        createdUserId = created.userId
        userId = created.userId
      }
    } else {
      logError('redeem_unknown_purpose', { tokenId: peek.token_id })
      return { status: 'error' }
    }

    // Si la sesión ya es de esa cuenta no hace falta rehacerla (la invitación solo suma vínculos).
    const needsSession = sessionUserId !== userId
    const memory = needsSession ? createMemorySessionClient() : null
    let mintedAccessToken: string | undefined

    if (memory) {
      // 4. hash
      const hash = await createSessionHash(userId)
      if (!hash) {
        await cleanupCreatedUser()
        return { status: 'error' }
      }

      // 5. verifyOtp contra el almacén en memoria
      const verify = () => memory.client.auth.verifyOtp({ token_hash: hash.tokenHash, type: hash.type })
      let { data: verified, error: verifyError } = await verify()
      if (verifyError?.status === 429) {
        await new Promise((resolve) => setTimeout(resolve, VERIFY_RETRY_DELAY_MS))
        ;({ data: verified, error: verifyError } = await verify())
      }
      if (verifyError || !verified.session) {
        // El token propio sigue vivo: nada se consumió. Solo se limpia lo que se creó acá.
        logWarn('redeem_verify_failed', { tokenId: peek.token_id, httpStatus: verifyError?.status, authCode: verifyError?.code })
        await cleanupCreatedUser()
        return { status: verifyError?.status === 429 ? 'rate_limited' : 'error' }
      }
      mintedAccessToken = verified.session.access_token
    }

    // 6. consume
    // TODO(M2): pasar settings.default_phone_area_code como segundo argumento.
    const phone = input.phone ? normalizePhoneAR(input.phone) : null
    const { data: consumeRows, error: consumeError } = await admin.rpc('portal_token_consume', {
      p_token: input.token,
      p_user_id: userId,
      p_check_dni: input.checkDni,
      p_first_name: input.firstName,
      p_last_name: input.lastName,
      p_person_dni: input.personDni,
      p_phone_e164: phone && 'e164' in phone ? phone.e164 : undefined,
      p_terms_accepted: input.termsAccepted,
    })
    const consumed = consumeRows?.[0]
    const infraFailed = Boolean(consumeError) || !consumed
    if (infraFailed || consumed.status !== 'ok') {
      if (infraFailed) logError('redeem_consume_failed', { tokenId: peek.token_id, rpcCode: consumeError?.code })
      // Sin ok: el usuario nuevo se borra (y con él sus sesiones); si era una cuenta existente se revoca la sesión no entregada.
      if (createdUserId) await cleanupCreatedUser()
      else await revokeUndeliveredSession(mintedAccessToken, userId)
      return { status: infraFailed ? 'error' : asStatus(consumed.status) }
    }

    // El token ya está consumido y la cuenta existe: de acá en más el usuario no se borra.
    createdUserId = null

    // 7. commit de las cookies
    if (memory) await memory.commit()
    return { status: 'ok' }
  } catch {
    // Ningún mensaje de error se loguea: puede traer datos de la persona.
    logError('redeem_unexpected', { userId: createdUserId })
    if (createdUserId) await deleteAuthUser(createdUserId).catch(() => logWarn('redeem_cleanup_threw', { userId: createdUserId }))
    return { status: 'error' }
  }
}
