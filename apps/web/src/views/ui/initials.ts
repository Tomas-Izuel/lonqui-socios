/** Iniciales para el `Avatar` ("Lucía Pérez" -> "LP"). Con datos reales no hay iniciales ya armadas. */
export function initialsOf(firstName: string, lastName: string): string {
  const first = Array.from(firstName.trim())[0] ?? ''
  const last = Array.from(lastName.trim())[0] ?? ''
  return `${first}${last}`.toLocaleUpperCase('es-AR')
}
