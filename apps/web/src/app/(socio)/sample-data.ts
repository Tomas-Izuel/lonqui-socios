/**
 * Los datos de muestra (deudas, rachas, montos inventados) se muestran con `next dev` o en el modo demo
 * (`DEMO_MODE=1`, solo en el proyecto de Vercel de la demo); en un build de producción real nunca, y a una
 * persona con sesión real tampoco, porque parecerían ciertos.
 * Lo leen las páginas (adaptadores); las vistas reciben el resultado por props.
 * TODO(S4): se borra junto con `sampleData` cuando las pantallas lean datos reales.
 */

import { isDemoMode } from '@/lib/demo'

export function isSampleDataEnabled(): boolean {
  return process.env.NODE_ENV === 'development' || isDemoMode()
}
