import { parsePhoneNumberFromString } from 'libphonenumber-js'

/**
 * Normalización de teléfonos a E.164 (00-architecture §4.A.9). Pura y portable: sin red, sin reloj.
 *
 * Qué resuelve libphonenumber-js con país AR: el `0` de larga distancia y el `15` cuando el número
 * viene con característica ("011 15 4567-8901" -> +5491145678901). Lo que NO resuelve es un número
 * sin característica ("4567-8901"): ahí se completa con el código de área por defecto del club.
 *
 * No se adivina si un número sin `15` ni `9` es móvil: "11 4567 8901" queda como +541145678901
 * (forma fija). El padrón compara con `private.phone_match_keys`, que es laxa a propósito.
 */

export type PhoneError = 'empty' | 'invalid'
export type PhoneResult = { e164: string } | { error: PhoneError }

/** Largo de un número argentino sin el 0 ni el 15: característica + abonado = 10 dígitos. */
const AR_NATIONAL_LENGTH = 10

/** Deja solo dígitos del código de área por defecto ("011" -> "11"); null si no sirve. */
function cleanAreaCode(raw: string | null | undefined): string | null {
  const digits = (raw ?? '').replace(/\D/g, '').replace(/^0+/, '')
  return digits.length >= 2 && digits.length <= 4 ? digits : null
}

export function normalizePhoneAR(raw: string, defaultAreaCode?: string | null): PhoneResult {
  const trimmed = raw.trim()
  if (trimmed === '') return { error: 'empty' }

  // Internacional explícito ("+54 9 ..." o "00 54 ..."): libphonenumber lo parsea sin país.
  const international = trimmed.startsWith('+') || trimmed.startsWith('00')
  if (international) {
    const asPlus = trimmed.startsWith('00') ? `+${trimmed.slice(2)}` : trimmed
    const parsed = parsePhoneNumberFromString(asPlus)
    return parsed?.isValid() ? { e164: parsed.number } : { error: 'invalid' }
  }

  const digits = trimmed.replace(/\D/g, '')
  if (digits === '') return { error: 'invalid' }

  // Número sin característica: completar con el área por defecto si los dígitos encajan exactamente.
  const area = cleanAreaCode(defaultAreaCode)
  if (area) {
    const localLength = AR_NATIONAL_LENGTH - area.length
    const withoutZero = digits.replace(/^0+/, '')
    // "4567 8901" o "15 4567 8901" (el 15 sin característica): se arma característica + abonado.
    // Si venía el 15 se conserva con el área para que libphonenumber lo vuelva móvil (+549...).
    let candidate: string | null = null
    if (withoutZero.length === localLength) candidate = `${area}${withoutZero}`
    else if (withoutZero.startsWith('15') && withoutZero.length === localLength + 2) {
      candidate = `0${area}15${withoutZero.slice(2)}`
    }
    if (candidate) {
      const parsed = parsePhoneNumberFromString(candidate, 'AR')
      return parsed?.isValid() ? { e164: parsed.number } : { error: 'invalid' }
    }
  }

  const parsed = parsePhoneNumberFromString(digits, 'AR')
  return parsed?.isValid() ? { e164: parsed.number } : { error: 'invalid' }
}
