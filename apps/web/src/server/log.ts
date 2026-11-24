import 'server-only'

/**
 * Log del servidor de /api/v1. Solo códigos fijos e ids numéricos o uuid: NUNCA tokens, hashes de Auth,
 * DNI, teléfonos, emails ni nombres (Ley 25.326, hay datos de menores). Por eso la firma no acepta
 * mensajes libres ni objetos de error: quien llama pasa un código y, si hace falta, un código de estado.
 */
type Ids = Partial<Record<'tokenId' | 'userId' | 'httpStatus' | 'rpcCode' | 'authCode', string | number | null | undefined>>

export function logWarn(code: string, ids: Ids = {}): void {
  console.warn(JSON.stringify({ level: 'warn', code, ...ids }))
}

export function logError(code: string, ids: Ids = {}): void {
  console.error(JSON.stringify({ level: 'error', code, ...ids }))
}
