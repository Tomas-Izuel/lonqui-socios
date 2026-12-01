import type { PortalMe } from '@lonqui/core'
import { Avatar } from '@/views/ui/avatar'
import { initialsOf } from '@/views/ui/initials'
import { SectionHeading } from '@/views/ui/section-heading'
import { Cristal } from '@/views/ui/cristal'
import { Row, SurfaceList } from '@/views/ui/surface'
import { EstadoCristal } from './estado-cristal'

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
    <div className="flex flex-col gap-5 px-5 pt-[calc(var(--safe-top)+20px)]">
      <EstadoCristal
        firstName={firstName}
        title="Estás adentro"
        description="Muy pronto vas a ver acá tus cuotas y tus asistencias."
      />

      <section aria-labelledby="grupo" className="mt-2">
        <SectionHeading id="grupo">{members.length > 1 ? 'Tu grupo' : 'Tu cuenta'}</SectionHeading>
        {members.length === 0 ? (
          <Cristal delay={120}>
            <p className="text-base text-ink-soft">
              Todavía no hay socios vinculados a tu cuenta. Cuando el club los vincule, los vas a ver acá.
            </p>
          </Cristal>
        ) : (
          <SurfaceList still={false} delay={120}>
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
    </div>
  )
}
