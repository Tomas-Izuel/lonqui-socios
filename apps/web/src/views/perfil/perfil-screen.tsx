import type { FamilyAccount, Profile } from '@lonqui/core'
import { KeyRound, Repeat, UserRound, type LucideIcon } from 'lucide-react'
import { Cristal } from '@/views/ui/cristal'
import { Escudo } from '@/views/ui/escudo'
import { Reveal } from '@/views/ui/reveal'
import { ScreenHeader } from '@/views/ui/screen-header'
import { SectionHeading } from '@/views/ui/section-heading'
import { Row, SurfaceList } from '@/views/ui/surface'
import { LogoutControl } from './logout-control'
import { MotionSwitch } from './motion-switch'
import { OptionIcon } from './option-icon'
import { manageableMembers, summarizeSubscriptions } from './subscription-summary'

interface PerfilScreenProps {
  firstName: string
  lastName: string
  hasPassword: boolean
  hasVerifiedEmail: boolean
  /**
   * Datos de muestra (solo dev o demo): N° de socio, categoría y las opciones que todavía leen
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
 * Perfil (inicio de la sección). Arriba la fila de título sobre el campo de luz; después una lámina héroe con el
 * escudo (círculo blanco) y el nombre, y las opciones como filas dentro de UNA lámina de lista
 * (no una grilla de tarjetas). La lámina héroe entra con su fundido; el resto aparece un escalón después.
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
    <>
      <ScreenHeader title="Perfil" />

      <div className="space-y-6 px-5">
        <Cristal variant="hero" aria-labelledby="perfil-nombre">
          <div className="flex items-center gap-4">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/80">
              <Escudo size="md" />
            </span>
            <div className="min-w-0">
              <p id="perfil-nombre" className="text-title text-balance break-words text-ink">
                {firstName} {lastName}
              </p>
              <p className="mt-1 text-base font-medium text-ink-soft">
                {sample ? (
                  <>
                    Socio <span className="num">N° {sample.profile.memberNumber}</span> · {sample.profile.categoryName}
                  </>
                ) : (
                  'Club Naranja y Blanco'
                )}
              </p>
            </div>
          </div>
        </Cristal>

        <Reveal delay={120} className="space-y-6">
          {rows.length > 0 ? (
            <SurfaceList>
              {rows.map(({ href, icon, title, description }) => (
                <Row key={href} href={href} title={title} description={description} leading={<OptionIcon icon={icon} />} />
              ))}
            </SurfaceList>
          ) : null}

          <section aria-labelledby="animaciones-titulo">
            <SectionHeading id="animaciones-titulo">Animaciones</SectionHeading>
            <Cristal variant="list" still>
              <MotionSwitch />
            </Cristal>
          </section>

          <LogoutControl signOut={signOut} hasPassword={hasPassword} hasVerifiedEmail={hasVerifiedEmail} />
        </Reveal>
      </div>
    </>
  )
}
