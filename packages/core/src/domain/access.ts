import { z } from 'zod'

/**
 * Contratos del ingreso (S3). Los fija el hilo principal; backend y frontend los consumen.
 * Portables: sin next, sin react-dom, sin APIs de browser.
 */

/** Resultados posibles del canje de un token (`POST /api/v1/access/redeem`). */
export const REDEEM_STATUSES = [
  'ok',
  // Del token
  'invalid', // inexistente, vencido, usado o revocado: no se distingue
  'locked', // 5 verificaciones de DNI fallidas
  'dni_required', // el token pide el DNI de un socio de la invitación
  'dni_mismatch',
  // De la cuenta
  'dni_has_account',
  'self_dni_mismatch',
  'member_has_self_account',
  'account_mismatch',
  'account_blocked',
  'missing_data',
  'staff_account',
  // De la infraestructura
  'rate_limited',
  'error',
] as const
export type RedeemStatus = (typeof REDEEM_STATUSES)[number]

const dni = z.string().trim().regex(/^[0-9]{7,8}$/, 'El DNI son 7 u 8 números, sin puntos')

/** Cuerpo del canje. `token` viaja en el cuerpo, nunca en la URL ni en un header de log. */
export const redeemInputSchema = z.object({
  token: z.string().trim().min(20).max(200),
  /** DNI de un socio de la invitación (verificación de conocimiento), si el token lo pide. */
  checkDni: dni.optional(),
  firstName: z.string().trim().min(1).max(80).optional(),
  lastName: z.string().trim().min(1).max(80).optional(),
  /** DNI de la persona que crea la cuenta. */
  personDni: dni.optional(),
  /** Teléfono tal como lo tipeó la persona; core lo normaliza a E.164. */
  phone: z.string().trim().max(40).optional(),
  termsAccepted: z.boolean().default(false),
})
export type RedeemInput = z.infer<typeof redeemInputSchema>

/** Respuesta del canje. Nunca incluye el token ni el hash de Auth. */
export type RedeemResult = { status: RedeemStatus }

const relationship = z.enum(['self', 'guardian'])

/** Pedido de acceso sin cuenta (`POST /api/v1/access/requests`). */
export const accessRequestInputSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  dni,
  phone: z.string().trim().min(6).max(40),
  email: z.string().trim().toLowerCase().email().max(200).optional().or(z.literal('')),
  message: z.string().trim().max(500).optional(),
  people: z
    .array(
      z.object({
        firstName: z.string().trim().min(1).max(80),
        lastName: z.string().trim().min(1).max(80),
        dni: dni.optional().or(z.literal('')),
        relationship,
      }),
    )
    .min(1)
    .max(10),
  /** Token de Cloudflare Turnstile; el servidor lo verifica. */
  captchaToken: z.string().min(1).max(4096),
})
export type AccessRequestInput = z.infer<typeof accessRequestInputSchema>

/** La respuesta es SIEMPRE la misma: nunca dice si un DNI existe. */
export type AccessRequestResult = { received: true }

/** Mensajes para la persona, en español rioplatense. Un solo lugar, sin jerga. */
export const REDEEM_MESSAGES: Record<Exclude<RedeemStatus, 'ok'>, string> = {
  invalid: 'Este enlace ya no sirve. Pedile a la Comisión que te mande uno nuevo.',
  locked: 'Este enlace quedó bloqueado por demasiados intentos. Pedile a la Comisión que te mande uno nuevo.',
  dni_required: 'Escribí el DNI de uno de los socios de la invitación para continuar.',
  dni_mismatch: 'Ese DNI no coincide con el de la invitación. Revisalo e intentá de nuevo.',
  dni_has_account: 'Ese DNI ya tiene una cuenta. Si es tuyo, pedile a la Comisión un enlace para volver a entrar.',
  self_dni_mismatch: 'Tu DNI no coincide con el del socio de esta invitación. Revisalo o consultá a la Comisión.',
  member_has_self_account: 'Este socio ya tiene una cuenta. Pedile a la Comisión un enlace para volver a entrar.',
  account_mismatch: 'Este enlace es para otra cuenta. Pedile a la Comisión uno nuevo.',
  account_blocked: 'Tu cuenta está bloqueada. Escribile a la Comisión.',
  missing_data: 'Completá tu nombre, tu DNI y aceptá los términos para continuar.',
  staff_account: 'Esta sesión es del panel de la Comisión y no puede usarse como socio. Abrí el enlace en otro navegador.',
  rate_limited: 'Hiciste muchos intentos. Esperá unos minutos y volvé a probar.',
  error: 'No pudimos completar el ingreso. Intentá de nuevo en un rato.',
}

/** Lo que devuelve `portal_me` para la sesión actual (null si no hay cuenta activa). */
export type PortalMe = {
  firstName: string
  lastName: string
  hasPassword: boolean
  hasVerifiedEmail: boolean
  members: Array<{
    memberId: number
    firstName: string
    lastName: string
    isActive: boolean
    familyGroupId: number | null
    /** 'self' | 'guardian' con vínculo directo; 'family' si se ve por el grupo. */
    relationship: 'self' | 'guardian' | 'family'
  }>
}
