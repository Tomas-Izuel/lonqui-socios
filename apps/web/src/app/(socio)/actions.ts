'use server'

import { sampleData, type QrToken } from '@lonqui/core'

/**
 * Emite el QR de ingreso. Hoy sale del dato de muestra; en S3 acá va la
 * validación de sesión y la RPC `portal_*` que firma el token en el servidor.
 */
export async function issueQrAction(): Promise<QrToken> {
  return sampleData.issueQr()
}
