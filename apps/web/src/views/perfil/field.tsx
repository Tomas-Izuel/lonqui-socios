import { CircleAlert } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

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
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        <input
          {...input}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'block min-h-12 w-full rounded-2xl border bg-surface px-4 text-base text-ink transition-colors read-only:bg-ground',
            error ? 'border-accent-text' : 'border-line-strong',
            trailing ? 'pr-14' : null,
          )}
        />
        {trailing ? <div className="absolute inset-y-0 right-1 flex items-center">{trailing}</div> : null}
      </div>
      {hint ? (
        <p id={hintId} className="mt-1.5 text-sm text-ink-soft">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-accent-text">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  )
}
