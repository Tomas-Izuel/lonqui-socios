import { CircleAlert } from 'lucide-react'
import { useId, type ReactNode } from 'react'

/**
 * Andamiaje común de los campos de formulario: ids, `aria-*` y borde según haya error, el label
 * y las líneas de ayuda y error. `Field`, `TextAreaField`, `SelectField` y `CheckboxField` solo
 * ponen el control; esto evita que cada uno repita (y desafine) la accesibilidad.
 */
export function useFieldA11y(hasHint: boolean, error: string | undefined) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hasHint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined

  return {
    id,
    hintId,
    errorId,
    /** Props del control (input, textarea, select). */
    control: {
      id,
      'aria-invalid': error ? (true as const) : undefined,
      'aria-describedby': describedBy,
    },
    /** El filo del control: el naranja quemado del error (doble filo, no solo color), o el filo fuerte del tema. */
    borderClass: error ? 'border-accent-text ring-1 ring-accent-text' : 'border-line-strong',
  }
}

/** Cara común de los controles de texto: blanco translúcido con filo (el cristal se ve detrás), radio de control. */
export const CONTROL_BASE = 'block w-full rounded-card border bg-white/80 text-base text-ink transition-colors'

type FieldA11y = ReturnType<typeof useFieldA11y>

interface FieldMessagesProps {
  field: FieldA11y
  hint?: ReactNode
  error?: string | undefined
  /** Margen superior más chico (casilla: la fila ya tiene su propio aire). */
  tight?: boolean
}

/** Ayuda permanente y mensaje de error, enlazados al control por `aria-describedby`. */
export function FieldMessages({ field, hint, error, tight = false }: FieldMessagesProps) {
  return (
    <>
      {hint ? (
        <p id={field.hintId} className="mt-1.5 text-sm text-ink-soft">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={field.errorId}
          className={`${tight ? 'mt-1' : 'mt-1.5'} flex items-start gap-1.5 text-sm font-semibold text-accent-text`}
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          <span>{error}</span>
        </p>
      ) : null}
    </>
  )
}

interface FieldShellProps extends Omit<FieldMessagesProps, 'tight'> {
  label: string
  /** El control, con lo que lo envuelva (el ícono del select, el botón de la contraseña). */
  children: ReactNode
}

/** Label asociado + control + mensajes: la estructura de todo campo que no es una casilla. */
export function FieldShell({ field, label, hint, error, children }: FieldShellProps) {
  return (
    <div>
      <label htmlFor={field.id} className="mb-1.5 block text-[15px] font-bold text-ink">
        {label}
      </label>
      {children}
      <FieldMessages field={field} hint={hint} error={error} />
    </div>
  )
}
