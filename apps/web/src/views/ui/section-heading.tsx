import type { ReactNode } from 'react'

/** Título de sección dentro de una pantalla (`<h2>`); el `id` lo enlaza con `aria-labelledby` de su sección. */
export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mb-3 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
      {children}
    </h2>
  )
}
