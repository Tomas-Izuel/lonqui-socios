type ClassPart = string | false | null | undefined

/** Une clases descartando las falsas. No resuelve conflictos de Tailwind: no pises una utilidad con otra. */
export function cn(...parts: ClassPart[]): string {
  return parts.filter(Boolean).join(' ')
}
