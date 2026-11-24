import Image from 'next/image'
import { cn } from '@/lib/cn'

const SIZES = {
  sm: 'h-8',
  md: 'h-12',
} as const

interface EscudoProps {
  size?: keyof typeof SIZES
  className?: string
}

/** Escudo del club. Hoy es un placeholder (public/escudo.png); al llegar el definitivo solo se cambia el archivo. */
export function Escudo({ size = 'sm', className }: EscudoProps) {
  return (
    <Image
      src="/escudo.png"
      width={465}
      height={512}
      alt="Escudo del Club Naranja y Blanco"
      className={cn('w-auto select-none', SIZES[size], className)}
    />
  )
}
