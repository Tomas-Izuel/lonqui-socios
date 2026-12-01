import type { ReactNode } from 'react'

/** Título de sección dentro de una pantalla (`<h2>`); el `id` lo enlaza con `aria-labelledby` de su sección. */
export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mb-3 text-heading text-ink">
      {children}
    </h2>
  )
}
