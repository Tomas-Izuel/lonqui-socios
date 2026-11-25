import { ChevronDown } from 'lucide-react'
import type { ReactNode, SelectHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import { FieldShell, useFieldA11y } from './field-shell'

interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'className'> {
  label: string
  error?: string | undefined
  children: ReactNode
}

/** Lista desplegable nativa (en el celular abre el selector del sistema), con la misma cara que `Field`. */
export function SelectField({ label, error, children, ...select }: SelectFieldProps) {
  const field = useFieldA11y(false, error)

  return (
    <FieldShell field={field} label={label} error={error}>
      <div className="relative">
        <select
          {...select}
          {...field.control}
          className={cn(
            'block min-h-12 w-full appearance-none rounded-2xl border bg-surface pl-4 pr-12 text-base text-ink',
            field.borderClass,
          )}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-ink-soft"
          strokeWidth={1.75}
        />
      </div>
    </FieldShell>
  )
}
