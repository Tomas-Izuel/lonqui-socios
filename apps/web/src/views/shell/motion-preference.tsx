'use client'

import { MotionConfig } from 'motion/react'
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { MOTION_COOKIE, MOTION_COOKIE_MAX_AGE, MOTION_COOKIE_REDUCED } from '@/lib/motion'

interface MotionPreference {
  /** Hay que quitar el movimiento: lo pide el sistema o lo eligió el socio. */
  reduced: boolean
  /** Solo la opción propia (la que prende el interruptor de Perfil). */
  userReduced: boolean
  /** El sistema operativo declara `prefers-reduced-motion: reduce`. */
  systemReduced: boolean
  setUserReduced: (value: boolean) => void
}

const MotionPreferenceContext = createContext<MotionPreference | null>(null)

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribeSystem(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}
const getSystem = () => window.matchMedia(QUERY).matches
// En el server no hay preferencia del sistema: el CSS ya la cubre sin JS.
const getSystemOnServer = () => false

function persist(value: boolean) {
  try {
    document.cookie = value
      ? `${MOTION_COOKIE}=${MOTION_COOKIE_REDUCED}; max-age=${MOTION_COOKIE_MAX_AGE}; path=/; samesite=lax`
      : `${MOTION_COOKIE}=; max-age=0; path=/; samesite=lax`
  } catch {
    // Cookies bloqueadas: la opción vale mientras la pestaña siga abierta.
  }
  if (value) document.documentElement.dataset.motion = 'reduced'
  else delete document.documentElement.dataset.motion
}

export function MotionPreferenceProvider({
  initialUserReduced,
  children,
}: {
  /** Valor de la cookie leído en el server, para que el primer render ya coincida con `data-motion`. */
  initialUserReduced: boolean
  children: ReactNode
}) {
  const [userReduced, setUserReducedState] = useState(initialUserReduced)
  const systemReduced = useSyncExternalStore(subscribeSystem, getSystem, getSystemOnServer)

  const setUserReduced = useCallback((value: boolean) => {
    setUserReducedState(value)
    persist(value)
  }, [])

  const reduced = userReduced || systemReduced
  const value = useMemo<MotionPreference>(
    () => ({ reduced, userReduced, systemReduced, setUserReduced }),
    [reduced, userReduced, systemReduced, setUserReduced],
  )

  return (
    <MotionPreferenceContext.Provider value={value}>
      {/*
        "always" quita transforms y layout animations y deja los cambios de opacidad. Si el switch propio está
        apagado se delega en "user": motion lee la preferencia del sistema por su cuenta, sin esperar a la
        hidratación (`systemReduced` es false en el server y causaría un destello de animación).
      */}
      <MotionConfig reducedMotion={userReduced ? 'always' : 'user'}>{children}</MotionConfig>
    </MotionPreferenceContext.Provider>
  )
}

export function useMotionPreference(): MotionPreference {
  const ctx = useContext(MotionPreferenceContext)
  if (!ctx) throw new Error('useMotionPreference necesita <MotionPreferenceProvider> arriba en el árbol.')
  return ctx
}
