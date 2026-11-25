import type { ReactNode, TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import { FieldShell, useFieldA11y } from './field-shell'

interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'> {
  label: string
  hint?: ReactNode
  error?: string | undefined
}

/** Texto largo con la misma cara que `Field`. */
export function TextAreaField({ label, hint, error, ...area }: TextAreaFieldProps) {
  const field = useFieldA11y(Boolean(hint), error)

  return (
    <FieldShell field={field} label={label} hint={hint} error={error}>
      <textarea
        {...area}
        {...field.control}
        className={cn(
          'block min-h-28 w-full resize-y rounded-2xl border bg-surface px-4 py-3 text-base text-ink',
          field.borderClass,
        )}
      />
    </FieldShell>
  )
}
