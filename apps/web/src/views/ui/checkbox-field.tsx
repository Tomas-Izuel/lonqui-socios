import { Check } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { FieldMessages, useFieldA11y } from './field-shell'

interface CheckboxFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className' | 'type'> {
  children: ReactNode
  error?: string | undefined
}

/**
 * Casilla de aceptación. La fila entera es el target (44px o más) y la tilde se dice con forma,
 * no con color: vacía es cristal blanco con filo firme (3:1 o más) y marcada es naranja profundo con tilde blanca (5.2:1).
 */
export function CheckboxField({ children, error, ...input }: CheckboxFieldProps) {
  const field = useFieldA11y(false, error)

  return (
    <div>
      <label htmlFor={field.id} className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
        <span className="relative mt-px inline-flex size-6 shrink-0">
          <input
            {...input}
            {...field.control}
            type="checkbox"
            className={cn(
              'peer size-6 cursor-pointer appearance-none rounded-md border bg-white/80 transition-colors checked:border-accent-deep checked:bg-accent-deep',
              field.borderClass,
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
      <FieldMessages field={field} error={error} tight />
    </div>
  )
}
