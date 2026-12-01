import { cn } from '@/lib/cn'

type AvatarSize = 'sm' | 'md' | 'lg'

const SIZES: Record<AvatarSize, string> = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-lg',
}

interface AvatarProps {
  /** Iniciales ya armadas ("LE"). */
  initials: string
  size?: AvatarSize
  /** Nombre de la persona. Sin él, el avatar es decorativo (el nombre ya está al lado). */
  label?: string
  className?: string
}

/** Iniciales en tinta sobre un círculo durazno translúcido (12.9:1 como mínimo): ningún color por persona, el croma es del club. */
export function Avatar({ initials, size = 'md', label, className }: AvatarProps) {
  return (
    <span
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center rounded-full border border-white/70 bg-accent/20 font-semibold tracking-wide text-ink',
        SIZES[size],
        className,
      )}
    >
      {initials}
    </span>
  )
}
