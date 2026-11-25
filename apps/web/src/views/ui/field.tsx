import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { FieldShell, useFieldA11y } from './field-shell'

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> {
  label: string
  /** Ayuda corta y permanente: qué escribir o para qué sirve. */
  hint?: ReactNode
  /** Mensaje de error: nombra el problema y la salida. */
  error?: string
  /** Control pegado al borde derecho del input (ver/ocultar contraseña). Mide hasta 44px. */
  trailing?: ReactNode
}

/**
 * Campo de formulario del socio: label siempre visible y asociado, ayuda y error
 * enlazados con `aria-describedby`, target de 48px. El filo y el anillo de foco
 * salen del tema (line-strong y el `:focus-visible` global); el error usa el
 * naranja quemado, el mismo que ya significa "atención" en toda la app.
 */
export function Field({ label, hint, error, trailing, ...input }: FieldProps) {
  const field = useFieldA11y(Boolean(hint), error)

  return (
    <FieldShell field={field} label={label} hint={hint} error={error}>
      <div className="relative">
        <input
          {...input}
          {...field.control}
          className={cn(
            'block min-h-12 w-full rounded-2xl border bg-surface px-4 text-base text-ink transition-colors read-only:bg-ground',
            field.borderClass,
            trailing ? 'pr-14' : null,
          )}
        />
        {trailing ? <div className="absolute inset-y-0 right-1 flex items-center">{trailing}</div> : null}
      </div>
    </FieldShell>
  )
}
