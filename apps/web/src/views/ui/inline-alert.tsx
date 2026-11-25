import { CircleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Error general de un formulario o de una verificación (no de un campo): ícono + mensaje, anunciado como alerta. */
export function InlineAlert({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p role="alert" className={cn('flex items-start gap-2 text-[15px] font-medium text-accent-text', className)}>
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
      <span>{children}</span>
    </p>
  )
}
