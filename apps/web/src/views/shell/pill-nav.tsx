'use client'

import type { QrToken } from '@lonqui/core'
import { House, QrCode, UserRound, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { DURATION, EASE_OUT_EXPO, SPRING_CAPSULE } from '@/lib/motion'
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
  member: QrMember
  issueQr: () => Promise<QrToken>
}

/**
 * Barra píldora flotante: Inicio · QR · Perfil. El QR no navega: abre la hoja de
 * ingreso desde cualquier pantalla. Va anclada al ancho de la columna del shell,
 * no al del viewport.
 */
export function PillNav({ member, issueQr }: PillNavProps) {
  const pathname = usePathname()
  const [qrOpen, setQrOpen] = useState(false)
  const qrButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
        <div className="mx-auto flex w-full max-w-[480px] justify-center px-4 pb-[calc(var(--nav-gap)+var(--safe-bottom))]">
          <nav
            aria-label="Principal"
            className="on-dark pointer-events-auto grid h-(--nav-height) w-full max-w-[360px] grid-cols-[1fr_auto_1fr] items-center rounded-full bg-graphite px-2 shadow-pill"
          >
            <NavLink destination={HOME} active={HOME.isActive(pathname)} className="justify-self-start" />

            <button
              ref={qrButtonRef}
              type="button"
              onClick={() => setQrOpen(true)}
              aria-label="Mostrar mi QR de ingreso"
              aria-haspopup="dialog"
              aria-expanded={qrOpen}
              className="inline-flex size-15 items-center justify-center rounded-full bg-accent text-ink shadow-[0_2px_6px_rgb(0_0_0/0.35)] transition-[background-color,transform] duration-150 hover:bg-[#ff7a2b] active:scale-95 active:bg-[#e85f10]"
            >
              <QrCode aria-hidden="true" className="size-7" strokeWidth={1.75} />
            </button>

            <NavLink destination={PROFILE} active={PROFILE.isActive(pathname)} className="justify-self-end" />
          </nav>
        </div>
      </div>

      <QrSheet open={qrOpen} onClose={() => setQrOpen(false)} issue={issueQr} member={member} returnFocusRef={qrButtonRef} />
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
        active ? 'gap-2 pl-4 pr-5 text-ink' : 'text-graphite-soft hover:text-white',
        className,
      )}
    >
      {active ? (
        // La cápsula comparte layoutId entre destinos: al navegar se desliza de uno a otro.
        <motion.span
          layoutId="nav-capsule"
          transition={SPRING_CAPSULE}
          style={{ borderRadius: 999 }}
          className="absolute inset-0 bg-white"
        />
      ) : null}
      <motion.span layout="position" transition={SPRING_CAPSULE} className="relative flex">
        <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
      </motion.span>
      {active ? (
        <motion.span
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: DURATION.base, ease: EASE_OUT_EXPO, delay: 0.06 }}
          className="relative text-[15px] font-semibold leading-none"
        >
          {label}
        </motion.span>
      ) : null}
    </Link>
  )
}
