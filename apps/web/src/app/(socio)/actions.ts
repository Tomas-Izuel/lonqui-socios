'use server'

import { sampleData, type QrToken } from '@lonqui/core'

/**
 * Emite el QR de ingreso. Sigue siendo un stub con dato de muestra, y el layout solo lo conecta
 * con `PORTAL_SAMPLE_DATA=1`.
 * TODO(S5a): validar la sesión y llamar la RPC `portal_*` que firma el token en el servidor.
 */
export async function issueQrAction(): Promise<QrToken> {
  return sampleData.issueQr()
}
