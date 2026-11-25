/**
 * Los datos de muestra (deudas, rachas, montos inventados) se muestran solo con `next dev`: en un build
 * de producción nunca, y a una persona con sesión real tampoco, porque parecerían ciertos.
 * Lo leen las páginas (adaptadores); las vistas reciben el resultado por props.
 * TODO(S4): se borra junto con `sampleData` cuando las pantallas lean datos reales.
 */
export function isSampleDataEnabled(): boolean {
  return process.env.NODE_ENV === 'development'
}
