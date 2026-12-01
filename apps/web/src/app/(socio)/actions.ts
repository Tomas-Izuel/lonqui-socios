'use server'

import { sampleData, type QrToken } from '@lonqui/core'

/**
 * Emite el QR de ingreso. Sigue siendo un stub con dato de muestra, y el layout solo lo conecta
 * con `next dev` o en el modo demo.
 * TODO(S5a): validar la sesión y llamar la RPC `portal_*` que firma el token en el servidor.
 */
export async function issueQrAction(): Promise<QrToken> {
  return sampleData.issueQr()
}
