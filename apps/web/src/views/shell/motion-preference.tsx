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
import { cn } from '@/lib/cn'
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

/**
 * Interruptor "Reducir animaciones" para Perfil. Es la fila entera la que se
 * toca (44px o más) y el estado se dice con texto, no solo con el color.
 */
export function MotionToggle({ className }: { className?: string }) {
  const { userReduced, systemReduced, setUserReduced } = useMotionPreference()

  return (
    <button
      type="button"
      role="switch"
      aria-checked={userReduced}
      onClick={() => setUserReduced(!userReduced)}
      className={cn(
        'flex min-h-14 w-full items-center justify-between gap-4 rounded-card px-4 py-3 text-left transition-colors hover:bg-hover active:bg-hover',
        className,
      )}
    >
      <span className="min-w-0">
        <span className="block text-base font-semibold text-ink">Reducir animaciones</span>
        <span className="block text-sm text-ink-soft">
          {systemReduced
            ? 'Tu celular ya lo pide: la app lo respeta aunque esto esté apagado.'
            : userReduced
              ? 'Reducidas: la app casi no se mueve.'
              : 'Activadas. Podés reducirlas para celulares lentos o si preferís que nada se mueva.'}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'relative h-8 w-14 shrink-0 rounded-full transition-colors duration-200',
          userReduced ? 'bg-ink' : 'bg-[#8a8a85]',
        )}
      >
        <span
          className={cn(
            'absolute left-1 top-1 size-6 rounded-full bg-white shadow-[0_1px_2px_rgb(17_17_17/0.3)] transition-transform duration-200 ease-(--ease-out-expo)',
            userReduced && 'translate-x-6',
          )}
        />
      </span>
    </button>
  )
}
