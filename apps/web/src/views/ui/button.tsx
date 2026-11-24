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
 * Contraste medido (WCAG): texto grafito #111 sobre naranja #F26A1B = 6.2:1;
 * blanco sobre ese mismo naranja daría 3.1:1 y no pasa AA para texto. Por eso
 * el botón primario lleva tinta, no blanco. Hover #E85F10 = 5.5:1, active
 * #DB560A = 4.8:1: los tres estados quedan sobre 4.5:1.
 */
const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-ink shadow-soft hover:bg-[#e85f10] active:bg-[#db560a] disabled:bg-line disabled:text-ink-soft disabled:shadow-none aria-disabled:bg-line aria-disabled:text-ink-soft aria-disabled:shadow-none',
  ink: 'bg-graphite text-white shadow-soft hover:bg-[#2a2a2a] active:bg-black disabled:bg-line disabled:text-ink-soft disabled:shadow-none aria-disabled:bg-line aria-disabled:text-ink-soft aria-disabled:shadow-none',
  quiet:
    'border border-line-strong bg-surface text-ink hover:bg-hover active:bg-hover disabled:text-ink-soft aria-disabled:text-ink-soft',
  link: 'rounded-md px-1 text-accent-text underline decoration-1 underline-offset-4 hover:decoration-2 disabled:text-ink-soft aria-disabled:text-ink-soft',
}

const SIZES: Record<ButtonSize, string> = {
  md: 'min-h-11 px-5 text-[15px]',
  lg: 'min-h-13 px-6 text-base',
}

/** Clases de un botón, para aplicarlas a un `<Link>` u otro elemento sin duplicar el estilo. */
export function buttonStyles({ variant = 'primary', size = 'md', fullWidth, className }: StyleOptions = {}): string {
  return cn(
    'inline-flex select-none items-center justify-center gap-2 font-semibold leading-none transition-[background-color,transform] duration-150 active:scale-[0.98]',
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
