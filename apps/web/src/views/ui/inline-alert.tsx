import { CircleAlert, Info, type LucideIcon } from 'lucide-react'
import type { AriaRole, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'error' | 'info'

/** Por tono: el ícono y cómo se anuncia. Un error se anuncia ya (`alert`); una información, sin interrumpir (`status`). */
const TONES: Record<Tone, { icon: LucideIcon; role: AriaRole }> = {
  error: { icon: CircleAlert, role: 'alert' },
  info: { icon: Info, role: 'status' },
}

interface InlineAlertProps {
  children: ReactNode
  /** `error` (por defecto): algo falló. `info`: un aviso que no es una falla (p. ej. la demo todavía no cobra). */
  tone?: Tone
  /** Ícono propio cuando el del tono no calza. */
  icon?: LucideIcon
  /** Rol propio cuando el del tono no calza. */
  role?: AriaRole
  className?: string
}

/** Aviso general de un formulario o de una verificación (no de un campo): tinta sobre durazno translúcido con filo blanco (12.9:1 como mínimo), ícono + mensaje. */
export function InlineAlert({ children, tone = 'error', icon, role, className }: InlineAlertProps) {
  const Icon = icon ?? TONES[tone].icon

  return (
    <p role={role ?? TONES[tone].role} className={cn('flex items-start gap-2 rounded-card border border-white/70 bg-accent/20 px-4 py-3 text-[15px] font-semibold text-ink', className)}>
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-text" strokeWidth={1.75} />
      <span>{children}</span>
    </p>
  )
}
