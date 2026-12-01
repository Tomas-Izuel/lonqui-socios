'use client'

import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useMotionPreference } from '@/views/shell/motion-preference'
import { OptionIcon } from './option-icon'

/**
 * Interruptor "Reducir animaciones". Es la fila entera la que se toca (64px) y el estado lo dice la explicación
 * de abajo además de la pista (`aria-checked` lo anuncia). Pista de 56x32 con perilla blanca de 24 y 4px de aire: encendida
 * es naranja profundo (6.2:1 contra el blanco), apagada es durazno con filo fuerte (3.5:1 contra el cristal, pide 3:1).
 */
export function MotionSwitch() {
  const { userReduced, systemReduced, setUserReduced } = useMotionPreference()

  return (
    <button
      type="button"
      role="switch"
      aria-checked={userReduced}
      onClick={() => setUserReduced(!userReduced)}
      className="flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/50 active:bg-white/70 focus-visible:outline-offset-[-2px]"
    >
      <OptionIcon icon={Sparkles} />
      <span className="min-w-0 flex-1">
        <span className="block text-base font-bold leading-snug text-ink">Reducir animaciones</span>
        <span className="block text-sm leading-snug text-ink-soft">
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
          'relative h-8 w-14 shrink-0 rounded-full ring-1 ring-inset transition-colors duration-200',
          userReduced ? 'bg-accent-text ring-accent-text' : 'bg-peach-100 ring-line-strong',
        )}
      >
        <span
          className={cn(
            'absolute left-1 top-1 size-6 rounded-full bg-white shadow-soft transition-transform duration-200 ease-(--ease-out-expo)',
            userReduced && 'translate-x-6',
          )}
        />
      </span>
    </button>
  )
}
