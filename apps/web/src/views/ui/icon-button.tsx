import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import type { ButtonHTMLAttributes, ComponentProps, Ref } from 'react'
import { cn } from '@/lib/cn'

/** Clases de un botón de ícono: círculo de cristal de 44px (target mínimo) con filo blanco. Sirve para `<button>` y `<Link>`. */
const iconButtonStyles = (className?: string) =>
  cn(
    'lq-glass inline-flex size-11 shrink-0 select-none items-center justify-center rounded-full text-ink transition-[background-color,transform] duration-150 hover:bg-white/80 active:scale-95 active:bg-white disabled:text-ink-soft disabled:shadow-none aria-disabled:text-ink-soft',
    className,
  )

interface IconProps {
  icon: LucideIcon
  /** Nombre accesible: el botón no tiene texto visible. */
  label: string
}

type IconButtonProps = IconProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children'> & { ref?: Ref<HTMLButtonElement> }

/** Botón circular de cristal con un ícono lucide (cerrar, más). */
export function IconButton({ icon: Icon, label, className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button type={type} aria-label={label} className={iconButtonStyles(className)} {...rest}>
      <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
    </button>
  )
}

type IconButtonLinkProps = IconProps & Omit<ComponentProps<typeof Link>, 'aria-label' | 'children'>

/** El mismo círculo de cristal como enlace (volver). */
export function IconButtonLink({ icon: Icon, label, className, ...rest }: IconButtonLinkProps) {
  return (
    <Link aria-label={label} className={iconButtonStyles(className)} {...rest}>
      <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
    </Link>
  )
}
