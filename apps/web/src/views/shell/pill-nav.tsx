'use client'

import type { QrToken } from '@lonqui/core'
import { House, QrCode, UserRound, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { SPRING_CAPSULE } from '@/lib/motion'
import { QrSheet, type QrMember } from './qr-sheet'

interface Destination {
  href: string
  label: string
  icon: LucideIcon
  /** Rutas que cuentan como "estar en este destino" (las hijas activan a su padre). */
  isActive: (pathname: string) => boolean
}

const startsWithSegment = (pathname: string, base: string) => pathname === base || pathname.startsWith(`${base}/`)

const HOME: Destination = {
  href: '/',
  label: 'Inicio',
  icon: House,
  isActive: (p) => p === '/' || startsWithSegment(p, '/cuotas') || startsWithSegment(p, '/asistencia'),
}

const PROFILE: Destination = {
  href: '/perfil',
  label: 'Perfil',
  icon: UserRound,
  isActive: (p) => startsWithSegment(p, '/perfil'),
}

interface PillNavProps {
  qr?: { member: QrMember; issue: () => Promise<QrToken> } | undefined
}

/**
 * Barra píldora flotante de cristal: Inicio · QR · Perfil. Íconos lucide en círculos de 52px; el activo es un círculo
 * blanco (la cápsula) que se estira con su etiqueta; el QR central es un disco naranja sin texto (ícono de tinta,
 * 5.88:1). Íconos inactivos en tinta suave (7.2:1 sobre el cristal en su peor punto). El QR no navega: abre la hoja
 * de ingreso desde cualquier pantalla. Va anclada al ancho de la columna del shell, no al del viewport.
 */
export function PillNav({ qr }: PillNavProps) {
  const pathname = usePathname()
  const [qrOpen, setQrOpen] = useState(false)
  const qrButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
        <div className="mx-auto flex w-full max-w-[480px] justify-center px-4 pb-[calc(var(--nav-gap)+var(--safe-bottom))]">
          <nav
            aria-label="Principal"
            className="lq-glass lq-glass-strong pointer-events-auto grid h-(--nav-height) w-full max-w-[360px] grid-cols-[1fr_auto_1fr] items-center rounded-full px-2 shadow-pill"
          >
            <NavLink destination={HOME} active={HOME.isActive(pathname)} className="justify-self-start" />

            <button
              ref={qrButtonRef}
              type="button"
              onClick={() => setQrOpen(true)}
              aria-label="Mostrar mi QR de ingreso"
              aria-haspopup="dialog"
              aria-expanded={qrOpen}
              className="inline-flex size-15 items-center justify-center rounded-full bg-accent text-ink shadow-btn transition-[filter,transform] duration-150 hover:brightness-105 active:scale-95 active:brightness-95"
            >
              <QrCode aria-hidden="true" className="size-7" strokeWidth={1.75} />
            </button>

            <NavLink destination={PROFILE} active={PROFILE.isActive(pathname)} className="justify-self-end" />
          </nav>
        </div>
      </div>

      <QrSheet open={qrOpen} onClose={() => setQrOpen(false)} qr={qr} returnFocusRef={qrButtonRef} />
    </>
  )
}

function NavLink({ destination, active, className }: { destination: Destination; active: boolean; className?: string }) {
  const { href, label, icon: Icon } = destination

  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      aria-label={label}
      className={cn(
        'relative inline-flex h-13 min-w-13 items-center justify-center rounded-full transition-colors duration-150 active:scale-95',
        active ? 'gap-2 pl-4 pr-5 text-ink' : 'text-ink-soft hover:bg-white/60 hover:text-ink',
        className,
      )}
    >
      {active ? (
        // La cápsula comparte layoutId entre destinos: al navegar se desliza de uno a otro.
        <motion.span
          layoutId="nav-capsule"
          transition={SPRING_CAPSULE}
          style={{ borderRadius: 999 }}
          className="absolute inset-0 bg-white shadow-soft"
        />
      ) : null}
      <motion.span layout="position" transition={SPRING_CAPSULE} className="relative flex">
        <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
      </motion.span>
      {active ? (
        // Sin entrada animada: el SSR la dejaría invisible hasta hidratar. La cápsula que se desliza ya marca el cambio.
        <span className="relative text-[15px] font-semibold leading-none">{label}</span>
      ) : null}
    </Link>
  )
}
