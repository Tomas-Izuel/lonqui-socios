'use server'

import { DEMO_NOT_SAVED, isDemoMode } from '@/lib/demo'
import type { FormState } from '@/views/perfil/form-state'
import { PASSWORD_MIN_LENGTH } from '@lonqui/core'

function raw(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

function newPasswordError(password: string): string | undefined {
  if (password.length === 0) return `Escribí una contraseña de al menos ${PASSWORD_MIN_LENGTH} caracteres.`
  if (password.length < PASSWORD_MIN_LENGTH) {
    const missing = PASSWORD_MIN_LENGTH - password.length
    return `Es muy corta: te ${missing === 1 ? 'falta 1 caracter' : `faltan ${missing} caracteres`}. Usá al menos ${PASSWORD_MIN_LENGTH}.`
  }
  return undefined
}

/**
 * Crea la contraseña (alternativa opcional al código por email).
 * TODO(S3): reemplazar por supabase.auth.updateUser({ password }) con la sesión del socio.
 * Las contraseñas no se devuelven en el estado ni se loguean.
 */
export async function createPasswordAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const password = raw(formData, 'newPassword')
  const repeat = raw(formData, 'repeatPassword')
  const fieldErrors: Record<string, string> = {}

  const lengthError = newPasswordError(password)
  if (lengthError) fieldErrors.newPassword = lengthError
  if (!fieldErrors.newPassword && repeat !== password) {
    fieldErrors.repeatPassword = 'Las dos contraseñas tienen que ser iguales. Revisá que no haya una letra de más o de menos.'
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'No pudimos crear la contraseña. Corregí lo marcado y probá de nuevo.', fieldErrors }
  }

  if (isDemoMode()) return { status: 'info', message: DEMO_NOT_SAVED }
  await new Promise((resolve) => setTimeout(resolve, 700))
  return { status: 'success', message: 'Listo, creaste tu contraseña. Desde ahora podés entrar con ella o con un código.' }
}

/**
 * Cambia la contraseña. Hoy no puede verificar la actual (no hay cuenta real).
 * TODO(S3): reautenticar con la actual antes de actualizar.
 */
export async function changePasswordAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const current = raw(formData, 'currentPassword')
  const password = raw(formData, 'newPassword')
  const fieldErrors: Record<string, string> = {}

  if (current.length === 0) fieldErrors.currentPassword = 'Escribí tu contraseña actual. Si no te acordás, podés entrar con un código por email.'

  const lengthError = newPasswordError(password)
  if (lengthError) fieldErrors.newPassword = lengthError
  else if (current.length > 0 && password === current) {
    fieldErrors.newPassword = 'La nueva contraseña es igual a la actual. Elegí una distinta.'
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'No pudimos cambiar la contraseña. Corregí lo marcado y probá de nuevo.', fieldErrors }
  }

  if (isDemoMode()) return { status: 'info', message: DEMO_NOT_SAVED }
  await new Promise((resolve) => setTimeout(resolve, 700))
  return { status: 'success', message: 'Listo, cambiaste tu contraseña.' }
}
