/** Centavos enteros -> "$ 20.000" (es-AR, sin decimales cuando son .00). */
export function formatMoney(cents: number): string {
  const whole = cents % 100 === 0
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100)
}
