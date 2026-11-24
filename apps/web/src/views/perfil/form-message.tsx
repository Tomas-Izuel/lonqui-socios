import { Check, CircleAlert } from 'lucide-react'
import type { FormState } from './form-state'

/**
 * Resultado general de un formulario. El éxito va en una región `status` (se
 * anuncia sin robar el foco) y el error en `alert`; los errores de campo van en
 * cada campo, esto es solo para lo que no es de un campo.
 */
export function FormMessage({ state }: { state: FormState }) {
  if (state.status === 'idle' || !state.message) return null

  if (state.status === 'success') {
    return (
      <p role="status" className="flex items-start gap-2 text-[15px] font-medium text-ink">
        <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={2} />
        <span>{state.message}</span>
      </p>
    )
  }

  return (
    <p role="alert" className="flex items-start gap-2 text-[15px] font-medium text-accent-text">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
      <span>{state.message}</span>
    </p>
  )
}
