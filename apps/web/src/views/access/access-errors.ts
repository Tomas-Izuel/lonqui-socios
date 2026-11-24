import type { ZodError } from 'zod'

/**
 * Los esquemas de `@lonqui/core` traen mensajes en inglés salvo el del DNI. Acá se traducen por
 * campo, con el problema y la salida. La clave es la ruta (`firstName`, `people.0.dni`), que es
 * la misma con la que cada pantalla guarda sus errores.
 */

const PHONE_EXAMPLE = '11 5555 5555'

function fieldMessage(field: string, code: string, rawMessage: string, scope: 'self' | 'person'): string {
  const whose = scope === 'self' ? 'tu' : 'el'
  switch (field) {
    case 'firstName':
      return code === 'too_big' ? 'Ese nombre es demasiado largo.' : `Escribí ${whose} nombre.`
    case 'lastName':
      return code === 'too_big' ? 'Ese apellido es demasiado largo.' : `Escribí ${whose} apellido.`
    case 'dni':
    case 'personDni':
    case 'checkDni':
      // El esquema ya lo dice en castellano ("El DNI son 7 u 8 números, sin puntos").
      return rawMessage
    case 'phone':
      return code === 'too_big'
        ? 'Ese teléfono es demasiado largo.'
        : `Escribí tu teléfono con código de área, por ejemplo ${PHONE_EXAMPLE}.`
    case 'email':
      return 'Revisá el email: tiene que ser como nombre@correo.com.'
    case 'message':
      return 'El mensaje es muy largo. Resumilo en 500 letras o menos.'
    default:
      return 'Revisá este dato.'
  }
}

/** Errores de campo (primero por campo) a partir de un `ZodError`. */
export function toFieldErrors(error: ZodError): Record<string, string> {
  const out: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join('.')
    if (key in out) continue
    const field = String(issue.path[issue.path.length - 1] ?? '')
    const scope = issue.path[0] === 'people' ? 'person' : 'self'
    out[key] = fieldMessage(field, issue.code, issue.message, scope)
  }
  return out
}

/** El DNI se tipea con puntos o espacios por costumbre: se sacan al escribir, no se rechazan. Una letra sí da error. */
export function cleanDni(value: string): string {
  return value.replace(/[\s.]/g, '')
}
