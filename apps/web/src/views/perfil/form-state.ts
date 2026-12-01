// Forma común del resultado de las Server Actions de Perfil. Vive en views/ (y no
// en el `'use server'`) porque un archivo de acciones solo puede exportar funciones.

/** `info`: ni éxito ni error (hoy, la demo que no guarda nada). */
export type FormStatus = 'idle' | 'success' | 'info' | 'error'

export interface FormState {
  status: FormStatus
  /** Mensaje general del resultado (éxito, o error que no es de un campo). */
  message?: string
  /** Error por campo, clave = `name` del input. */
  fieldErrors?: Record<string, string>
  /** Lo que el socio escribió, para no perderlo si hay error. Nunca contraseñas. */
  values?: Record<string, string>
}

export const IDLE_FORM_STATE: FormState = { status: 'idle' }

/** Firma de una Server Action usada con `useActionState`. */
export type FormAction = (previous: FormState, formData: FormData) => Promise<FormState>
