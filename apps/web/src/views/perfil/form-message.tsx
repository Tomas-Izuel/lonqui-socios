import { Check } from 'lucide-react'
import { InlineAlert } from '@/views/ui/inline-alert'
import type { FormState } from './form-state'

/**
 * Resultado general de un formulario. El éxito va en una región `status` (se anuncia sin robar el foco) con tilde y
 * el error en `alert` con signo de alerta: se distinguen por ícono y texto, no por color. Los errores de campo van
 * en cada campo, esto es solo para lo que no es de un campo.
 */
export function FormMessage({ state }: { state: FormState }) {
  if (state.status === 'idle' || !state.message) return null

  if (state.status === 'info') return <InlineAlert tone="info">{state.message}</InlineAlert>

  if (state.status === 'success') {
    return (
      <InlineAlert tone="info" icon={Check}>
        {state.message}
      </InlineAlert>
    )
  }

  return <InlineAlert>{state.message}</InlineAlert>
}
