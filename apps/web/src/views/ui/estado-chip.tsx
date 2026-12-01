import { Ban, Check, Clock, Minus, Plus, TriangleAlert, type LucideIcon } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type EstadoChipKind = 'pagada' | 'debe' | 'vencida' | 'saldo_a_favor' | 'anulada' | 'neutral'

interface ChipSpec {
  label: string
  icon: LucideIcon
  /** Relleno translúcido: tinta encima, medida sobre el cristal en su peor punto (10.1:1 o más; tinta suave no se usa). */
  tone: string
}

/*
 * Cada estado se distingue por ícono, texto y tono, nunca por verde ni rojo (el croma de la app es solo el
 * naranja): al día = durazno tenue con tilde, debe = durazno con reloj, vencida = naranja más cálido con
 * alerta, saldo a favor = blanco translúcido con signo +, anulada = tachada, neutral = blanco suave. Todo en tinta, 14px.
 */
const CHIPS: Record<EstadoChipKind, ChipSpec> = {
  pagada: { label: 'Al día', icon: Check, tone: 'bg-accent/20' },
  debe: { label: 'Debe', icon: Clock, tone: 'bg-accent/30' },
  vencida: { label: 'Vencida', icon: TriangleAlert, tone: 'bg-accent/45' },
  saldo_a_favor: { label: 'Saldo a favor', icon: Plus, tone: 'bg-white/70' },
  anulada: { label: 'Anulada', icon: Ban, tone: 'bg-white/50' },
  // Sin significado de deuda (p. ej. «Sin suscripción»): pastilla blanca suave; el texto lo pone quien la usa.
  neutral: { label: 'Sin datos', icon: Minus, tone: 'bg-white/60' },
}

interface EstadoChipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  estado: EstadoChipKind
  /** Reemplaza el texto por defecto ("Debe $ 20.000"). */
  children?: ReactNode
  /** Ícono propio cuando el del estado no calza (p. ej. débito automático). */
  icon?: LucideIcon
}

/**
 * Chip de estado: pastilla translúcida de 14px con ícono y texto en tinta y un filo blanco de 1px (como el cristal
 * de las láminas). Sin relleno oscuro, sin rotación. Si no entra en la fila el texto baja de línea sin desbordar
 * (320px); el monto no se parte.
 */
export function EstadoChip({ estado, children, icon, className, ...rest }: EstadoChipProps) {
  const { label, icon: DefaultIcon, tone } = CHIPS[estado]
  const Icon = icon ?? DefaultIcon

  return (
    <span
      className={cn(
        'inline-flex min-h-8 max-w-full select-none items-center gap-1.5 rounded-full border border-white/70 px-3 py-1 text-left text-sm font-semibold leading-tight text-ink',
        tone,
        className,
      )}
      {...rest}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
      {/* El tachado de "anulada" solo en el texto: el ícono queda legible. */}
      <span className={estado === 'anulada' ? 'line-through decoration-2' : undefined}>{children ?? label}</span>
    </span>
  )
}
