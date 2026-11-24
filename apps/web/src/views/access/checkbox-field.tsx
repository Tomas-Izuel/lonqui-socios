import { Check, CircleAlert } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface CheckboxFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className' | 'type'> {
  children: ReactNode
  error?: string | undefined
}

/**
 * Casilla de aceptación. La fila entera es el target (44px o más) y la tilde se dice con forma,
 * no con color: marcada es grafito con tilde blanca, igual que el interruptor de Perfil.
 */
export function CheckboxField({ children, error, ...input }: CheckboxFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div>
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
        <span className="relative mt-px inline-flex size-6 shrink-0">
          <input
            {...input}
            id={id}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              'peer size-6 cursor-pointer appearance-none rounded-md border bg-surface transition-colors checked:border-ink checked:bg-ink',
              error ? 'border-accent-text' : 'border-line-strong',
            )}
          />
          <Check
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto size-4 text-white opacity-0 peer-checked:opacity-100"
            strokeWidth={2.5}
          />
        </span>
        <span className="min-w-0 text-base text-ink">{children}</span>
      </label>
      {error ? (
        <p id={errorId} className="mt-1 flex items-start gap-1.5 text-sm font-medium text-accent-text">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  )
}
