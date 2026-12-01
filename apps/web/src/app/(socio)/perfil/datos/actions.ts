'use server'

import { DEMO_NOT_SAVED, isDemoMode } from '@/lib/demo'
import type { FormState } from '@/views/perfil/form-state'

const PHONE_EXAMPLE = '11 5555 5555'
const EMAIL_EXAMPLE = 'nombre@correo.com'

function text(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Guarda teléfono y email del socio. Hoy valida y responde sin guardar nada.
 * TODO(S3): reemplazar por la RPC `portal_update_contact` con la sesión del socio.
 * Nunca se loguean ni el teléfono ni el email: son datos personales (Ley 25.326).
 */
export async function updateContactAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const phone = text(formData, 'phone')
  const email = text(formData, 'email')
  const fieldErrors: Record<string, string> = {}

  const phoneDigits = phone.replace(/\D/g, '')
  if (phone === '') {
    fieldErrors.phone = `Escribí tu teléfono con código de área, por ejemplo ${PHONE_EXAMPLE}.`
  } else if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    fieldErrors.phone = `Ese teléfono parece incompleto. Escribilo con código de área, por ejemplo ${PHONE_EXAMPLE}.`
  }

  if (email === '') {
    fieldErrors.email = `Escribí tu email, por ejemplo ${EMAIL_EXAMPLE}.`
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = `Ese email no parece completo. Revisá que tenga @ y un dominio, por ejemplo ${EMAIL_EXAMPLE}.`
  }

  const values = { phone, email }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Revisá los datos marcados y volvé a guardar.', fieldErrors, values }
  }

  if (isDemoMode()) return { status: 'info', message: DEMO_NOT_SAVED, values }
  await new Promise((resolve) => setTimeout(resolve, 700))
  return { status: 'success', message: 'Listo, guardamos tu teléfono y tu email.', values }
}
