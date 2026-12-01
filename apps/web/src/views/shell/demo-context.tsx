'use client'

import { createContext, useContext, type ReactNode } from 'react'

const DemoContext = createContext(false)

/** Dice a las vistas de abajo que la app corre como demo pública (sin sesión real): lo que hablan de la sesión se calla. */
export function DemoProvider({ demo, children }: { demo: boolean; children: ReactNode }) {
  return <DemoContext value={demo}>{children}</DemoContext>
}

export const useIsDemo = () => useContext(DemoContext)
