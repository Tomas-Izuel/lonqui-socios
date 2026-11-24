/**
 * Los datos de muestra (deudas, rachas, montos inventados) solo se muestran en desarrollo (nunca
 * en producción), con `PORTAL_SAMPLE_DATA=1`. A una persona con sesión real nunca: parecerían ciertos.
 * Lo leen las páginas (adaptadores); las vistas reciben el resultado por props.
 */
export function isSampleDataEnabled(): boolean {
  // `NODE_ENV` lo fija el build: la variable no puede activar los datos de muestra en producción.
  return process.env.NODE_ENV !== 'production' && process.env.PORTAL_SAMPLE_DATA === '1'
}
