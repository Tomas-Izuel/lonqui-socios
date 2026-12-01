import type { LucideIcon } from 'lucide-react'

/** Ícono de una opción de Perfil en un círculo durazno translúcido con filo blanco (la misma cara que `Avatar`). */
export function OptionIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-11 items-center justify-center rounded-full border border-white/70 bg-accent/20">
      <Icon aria-hidden="true" className="size-5 text-ink" strokeWidth={1.75} />
    </span>
  )
}
