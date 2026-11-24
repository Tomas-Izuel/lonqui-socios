import type { FamilyAccount, Profile } from '@lonqui/core'
import { KeyRound, Repeat, UserRound, type LucideIcon } from 'lucide-react'
import { MotionToggle } from '@/views/shell/motion-preference'
import { Avatar } from '@/views/ui/avatar'
import { initialsOf } from '@/views/ui/initials'
import { Reveal } from '@/views/ui/reveal'
import { Row, Surface, SurfaceList } from '@/views/ui/surface'
import { LogoutControl } from './logout-control'
import { manageableMembers, summarizeSubscriptions } from './subscription-summary'

interface PerfilScreenProps {
  firstName: string
  lastName: string
  hasPassword: boolean
  hasVerifiedEmail: boolean
  /**
   * Datos de muestra (solo desarrollo): N° de socio, categoría y las opciones que todavía leen
   * datos inventados. Con una cuenta real no llega, y Perfil muestra solo lo que ya es verdad.
   */
  sample?: { profile: Profile; account: FamilyAccount } | undefined
  signOut: () => Promise<void>
}

interface NavRow {
  href: string
  icon: LucideIcon
  title: string
  description: string
}

/**
 * Perfil (inicio de la sección). El nombre es el h1: es lo que el socio reconoce
 * como "mi perfil". Las opciones son filas dentro de una sola superficie, no una
 * grilla de tarjetas. Una sola entrada (`Reveal`) para todo el bloque.
 */
export function PerfilScreen({ firstName, lastName, hasPassword, hasVerifiedEmail, sample, signOut }: PerfilScreenProps) {
  const rows: NavRow[] = sample
    ? [
        { href: '/perfil/datos', icon: UserRound, title: 'Mis datos', description: 'Teléfono, email y datos del club' },
        {
          href: '/perfil/suscripciones',
          icon: Repeat,
          title: 'Suscripciones',
          description: summarizeSubscriptions(manageableMembers(sample.account)),
        },
        {
          href: '/perfil/contrasena',
          icon: KeyRound,
          title: 'Contraseña',
          description: hasPassword ? 'Configurada' : 'Sin contraseña — ingresás con código',
        },
      ]
    : []

  return (
    <Reveal>
      <header className="flex items-center gap-4 px-5 pb-6 pt-[calc(var(--safe-top)+28px)]">
        <Avatar initials={initialsOf(firstName, lastName)} size="lg" />
        <div className="min-w-0">
          <h1 className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
            {firstName} {lastName}
          </h1>
          {sample ? (
            <p className="mt-1 text-[15px] text-ink-soft">
              Socio <span className="num">N° {sample.profile.memberNumber}</span> · {sample.profile.categoryName}
            </p>
          ) : null}
        </div>
      </header>

      <div className="space-y-8 px-5">
        {rows.length > 0 ? (
          <SurfaceList>
            {rows.map(({ href, icon: Icon, title, description }) => (
              <Row
                key={href}
                href={href}
                title={title}
                description={description}
                leading={<Icon aria-hidden="true" className="size-6 text-ink" strokeWidth={1.75} />}
              />
            ))}
          </SurfaceList>
        ) : null}

        <section aria-labelledby="animaciones-titulo">
          <h2 id="animaciones-titulo" className="mb-2 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
            Animaciones
          </h2>
          <Surface padded={false} className="overflow-hidden">
            <MotionToggle />
          </Surface>
        </section>

        <LogoutControl signOut={signOut} hasPassword={hasPassword} hasVerifiedEmail={hasVerifiedEmail} />
      </div>
    </Reveal>
  )
}
