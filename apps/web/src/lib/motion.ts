import type { Transition } from 'motion/react'

// Constantes de movimiento compartidas. Sin 'use client': las importan tanto
// el layout (server) como las vistas (client).

/** Cookie de la opción propia "Reducir animaciones". La lee el server para evitar el parpadeo. */
export const MOTION_COOKIE = 'lq_motion'
export const MOTION_COOKIE_REDUCED = 'reduced'
export const MOTION_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

/** Ease-out exponencial: entra rápido, se asienta largo. Es la única curva de entrada de la app. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const
export const EASE_OUT_EXPO_CSS = 'cubic-bezier(0.16, 1, 0.3, 1)'

/** Duraciones en segundos. */
export const DURATION = {
  fast: 0.16,
  base: 0.28,
  sheetIn: 0.44,
  sheetOut: 0.26,
  reveal: 0.5,
} as const

/** Resorte amortiguado de la cápsula de la barra: se desliza y frena sin rebotar. */
export const SPRING_CAPSULE: Transition = {
  type: 'spring',
  stiffness: 520,
  damping: 40,
  mass: 0.9,
}

export const TRANSITION_SHEET_IN: Transition = { duration: DURATION.sheetIn, ease: EASE_OUT_EXPO }
export const TRANSITION_SHEET_OUT: Transition = { duration: DURATION.sheetOut, ease: EASE_OUT_EXPO }
