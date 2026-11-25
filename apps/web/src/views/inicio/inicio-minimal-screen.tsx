import type { PortalMe } from '@lonqui/core'
import { Avatar } from '@/views/ui/avatar'
import { Escudo } from '@/views/ui/escudo'
import { initialsOf } from '@/views/ui/initials'
import { Reveal } from '@/views/ui/reveal'
import { SectionHeading } from '@/views/ui/section-heading'
import { Row, Surface, SurfaceList } from '@/views/ui/surface'

interface InicioMinimalScreenProps {
  firstName: string
  members: PortalMe['members']
}

const RELATIONSHIP_LABEL: Record<PortalMe['members'][number]['relationship'], string> = {
  self: 'Vos',
  guardian: 'Hijo/a o menor a tu cargo',
  family: 'Familia',
}

/**
 * Inicio con lo único que hoy existe de verdad: quién sos y a qué socios estás vinculado.
 * Cuotas, deuda y asistencias todavía no tienen datos reales, y no se inventan: un monto o una
 * racha de muestra parecería cierto. Lo que falta se dice con todas las letras.
 */
export function InicioMinimalScreen({ firstName, members }: InicioMinimalScreenProps) {
  return (
    <div className="px-5 pt-[calc(var(--safe-top)+20px)]">
      <Reveal>
        <div className="flex items-center justify-between gap-4">
          <p className="text-base font-medium text-ink-soft">Hola, {firstName}</p>
          <Escudo size="sm" />
        </div>

        <section aria-labelledby="estado" className="mt-8">
          <h1 id="estado" className="text-[40px] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
            Estás adentro
          </h1>
          <p className="mt-3 text-base text-ink-soft">Muy pronto vas a ver acá tus cuotas y tus asistencias.</p>
        </section>
      </Reveal>

      <Reveal delay={90} distance={10}>
        <section aria-labelledby="grupo" className="mt-10">
          <SectionHeading id="grupo">
            {members.length > 1 ? 'Tu grupo familiar' : 'Tu cuenta'}
          </SectionHeading>
          {members.length === 0 ? (
            <Surface>
              <p className="text-base text-ink-soft">
                Todavía no hay socios vinculados a tu cuenta. Cuando el club los vincule, los vas a ver acá.
              </p>
            </Surface>
          ) : (
            <SurfaceList>
              {members.map((member) => (
                <Row
                  key={member.memberId}
                  leading={<Avatar initials={initialsOf(member.firstName, member.lastName)} />}
                  title={`${member.firstName} ${member.lastName}`}
                  description={
                    member.isActive ? RELATIONSHIP_LABEL[member.relationship] : `${RELATIONSHIP_LABEL[member.relationship]} · Dado de baja`
                  }
                />
              ))}
            </SurfaceList>
          )}
        </section>
      </Reveal>
    </div>
  )
}
