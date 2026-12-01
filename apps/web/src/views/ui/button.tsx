import { LoaderCircle } from 'lucide-react'
import Link from 'next/link'
import type { ButtonHTMLAttributes, ComponentProps, ReactNode, Ref } from 'react'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'ink' | 'quiet' | 'link'
export type ButtonSize = 'md' | 'lg'

interface StyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
}

/*
 * Contraste medido (WCAG): el botón principal es una pastilla naranja profundo con texto BLANCO. El degradé va de
 * #C2410C (5.18:1, su punto más claro) a #AD3906 (6.24:1); hover #AD3906 a #8F2D04 (8.25:1) y active #8F2D04 plano:
 * todos los estados quedan sobre 4.5:1 en todo el botón. `ink` es blanco sobre tinta (18:1). `quiet` es cristal con
 * filo blanco y tinta (15.7:1 en el peor punto del fondo). Deshabilitado: tinta suave sobre blanco translúcido (7.2:1).
 */
const DISABLED =
  'disabled:bg-none disabled:bg-white/60 disabled:text-ink-soft disabled:shadow-none aria-disabled:bg-none aria-disabled:bg-white/60 aria-disabled:text-ink-soft aria-disabled:shadow-none'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: `bg-linear-to-b from-accent-deep to-accent-text text-white shadow-btn hover:from-accent-text hover:to-accent-dark active:bg-none active:bg-accent-dark ${DISABLED}`,
  ink: `bg-ink text-white shadow-soft hover:bg-ink-hover active:bg-black ${DISABLED}`,
  quiet:
    'lq-glass text-ink hover:bg-white/80 active:bg-white disabled:text-ink-soft disabled:shadow-none aria-disabled:text-ink-soft aria-disabled:shadow-none',
  link: 'rounded-md px-1 text-accent-text underline decoration-1 underline-offset-4 hover:decoration-2 disabled:text-ink-soft aria-disabled:text-ink-soft',
}

const SIZES: Record<ButtonSize, string> = {
  md: 'min-h-11 px-5 text-[15px]',
  lg: 'min-h-14 px-7 text-base',
}

/** Clases de un botón, para aplicarlas a un `<Link>` u otro elemento sin duplicar el estilo. */
export function buttonStyles({ variant = 'primary', size = 'md', fullWidth, className }: StyleOptions = {}): string {
  return cn(
    'inline-flex select-none items-center justify-center gap-2 font-semibold leading-none transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.98] active:shadow-none',
    variant !== 'link' && 'rounded-full',
    VARIANTS[variant],
    variant === 'link' ? 'min-h-11' : SIZES[size],
    fullWidth && 'w-full',
    className,
  )
}

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>, StyleOptions {
  /** Mientras guarda: queda `aria-disabled` (conserva el foco, ignora clicks) y muestra el indicador, pero conserva el texto. */
  loading?: boolean
  children: ReactNode
  /** Para quien necesita devolverle el foco al botón (por ejemplo, una hoja que se abre desde él). */
  ref?: Ref<HTMLButtonElement>
}

export function Button({ variant, size, fullWidth, className, loading = false, disabled, children, type = 'button', ref, onClick, ...rest }: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      // Durante `loading` no se usa `disabled`: un botón deshabilitado pierde el foco en Safari y Firefox y
      // la hoja que lo contiene quedaría sin foco. `aria-disabled` lo conserva; el click se corta acá.
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      className={buttonStyles({ variant, size, fullWidth, className })}
      onClick={(event) => {
        if (loading) {
          event.preventDefault()
          return
        }
        onClick?.(event)
      }}
      {...rest}
    >
      {loading && <LoaderCircle aria-hidden="true" className="lq-spin size-5 animate-spin" strokeWidth={1.75} />}
      {children}
    </button>
  )
}

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, 'className'>, StyleOptions {
  children: ReactNode
}

/** Un enlace con cara de botón (navegación, no acción). */
export function ButtonLink({ variant, size, fullWidth, className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonStyles({ variant, size, fullWidth, className })} {...rest}>
      {children}
    </Link>
  )
}
