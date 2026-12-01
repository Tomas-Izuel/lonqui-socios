import type { Attendance, FamilyAccount, GroupMember } from '@lonqui/core'
import { ArrowRight } from 'lucide-react'
import { PayDebt, type StartPayment } from '@/views/pago/pay-debt'
import { countLabel, toPayableDebts } from '@/views/pago/payable'
import { Avatar } from '@/views/ui/avatar'
import { ButtonLink } from '@/views/ui/button'
import { Cristal } from '@/views/ui/cristal'
import { Money } from '@/views/ui/money'
import { SectionHeading } from '@/views/ui/section-heading'
import { Row, SurfaceList } from '@/views/ui/surface'
import { StatusMark } from '@/views/ui/status-mark'
import { EstadoCristal } from './estado-cristal'
import { FlameBadge, NextClassLine, StreakMeter, StreakStrip } from './streak-strip'

interface InicioScreenProps {
  firstName: string
  account: FamilyAccount
  /** Asistencia por integrante (clave: id). */
  attendance: Record<string, Attendance>
  /** Solo el responsable del grupo paga por los demás; el resto paga lo suyo. */
  viewerIsGuardian: boolean
  onStartPayment: StartPayment
}

/** La hero entra sola; el resto de las láminas entra junto, un escalón después. */
const FOLLOW_DELAY = 120

export function InicioScreen({ firstName, account, attendance, viewerIsGuardian, onStartPayment }: InicioScreenProps) {
  const { members, totalDebtCents } = account
  const owes = totalDebtCents > 0
  const debts = toPayableDebts(viewerIsGuardian ? members : members.filter((member) => member.isSelf))
  const self = members.find((member) => member.isSelf) ?? members[0]
  const selfAttendance = self ? attendance[self.id] : undefined

  return (
    <div className="flex flex-col gap-5 px-5 pt-[calc(var(--safe-top)+20px)]">
      <EstadoCristal
        firstName={firstName}
        title={
          owes ? (
            <>
              Debés <Money cents={totalDebtCents} />
            </>
          ) : (
            'Estás al día'
          )
        }
        description={statusDescription(members, owes)}
      >
        {owes && debts.length > 0 ? <PayDebt debts={debts} triggerLabel="Pagar lo que debo" onStart={onStartPayment} /> : null}
      </EstadoCristal>

      <StreakCard attendance={selfAttendance} />

      <section aria-labelledby="grupo" className="mt-2">
        <SectionHeading id="grupo">{members.length > 1 ? 'Tu grupo' : 'Tu cuenta'}</SectionHeading>
        {members.length === 0 ? (
          <Cristal delay={FOLLOW_DELAY}>
            <p className="text-base text-ink-soft">
              Todavía no hay socios vinculados a tu cuenta. Cuando el club los vincule, los vas a ver acá.
            </p>
          </Cristal>
        ) : (
          <SurfaceList still={false} delay={FOLLOW_DELAY}>
            {members.map((member) => (
              <Row
                key={member.id}
                href={`/cuotas/${member.id}`}
                leading={<Avatar initials={member.initials} />}
                title={member.firstName}
                // El chip va debajo del nombre y no a la derecha: "Saldo a favor $ 20.000" no le deja lugar al título en 320px.
                description={
                  <>
                    <span className="block">{member.isSelf ? `${member.categoryName} · vos` : member.categoryName}</span>
                    <StatusMark
                      status={member.status}
                      amountCents={member.status === 'debe' ? member.debtCents : member.status === 'saldo_a_favor' ? member.creditCents : undefined}
                      className="mt-1.5"
                    />
                  </>
                }
              />
            ))}
          </SurfaceList>
        )}
      </section>
    </div>
  )
}

function statusDescription(members: GroupMember[], owes: boolean): string {
  if (!owes) {
    return members.length > 1 ? 'Vos y tu grupo familiar no deben nada.' : 'No tenés cuotas vencidas.'
  }
  const debtors = members.filter((member) => member.debtCents > 0)
  const overdue = debtors.reduce((n, member) => n + member.fees.filter((fee) => fee.status === 'debe').length, 0)
  const cuotas = countLabel(overdue, 'cuota vencida', 'cuotas vencidas')
  if (members.length === 1) return `Tenés ${cuotas}.`
  if (debtors.length === 1) {
    const [debtor] = debtors
    return `${debtor?.isSelf ? 'Son tuyas' : `Son de ${debtor?.firstName}`}: ${cuotas}.`
  }
  return `${cuotas} de ${debtors.length} integrantes del grupo.`
}

/** La racha: ícono, cifra y mejor racha, la barra hacia la mejor y la tira de la semana. Sin título propio: la cifra lo es. */
function StreakCard({ attendance }: { attendance: Attendance | undefined }) {
  if (!attendance || attendance.recent.length === 0) {
    return (
      <Cristal aria-label="Tu racha" delay={FOLLOW_DELAY}>
        <p className="text-base text-ink-soft">Todavía no hay clases registradas. Cuando vayas a la primera, empieza tu racha.</p>
      </Cristal>
    )
  }

  const { currentStreak, bestStreak, nextClassLabel } = attendance

  return (
    <Cristal aria-labelledby="racha" delay={FOLLOW_DELAY}>
      <div className="flex items-center gap-3">
        <FlameBadge />
        <div className="min-w-0">
          {currentStreak > 0 ? (
            <h2 id="racha" className="flex flex-wrap items-baseline gap-x-2">
              <span className="figure-hero">{currentStreak}</span>
              <span className="text-heading">{currentStreak === 1 ? 'clase seguida' : 'clases seguidas'}</span>
            </h2>
          ) : (
            <h2 id="racha" className="text-heading">
              Tu racha arranca en la próxima clase
            </h2>
          )}
          <p className="mt-1 text-sm text-ink-soft">
            {bestStreak > 0 ? `Tu mejor racha fue de ${countLabel(bestStreak, 'clase', 'clases')}` : 'Todavía no tenés una mejor racha'}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <StreakMeter current={currentStreak} best={bestStreak} />
      </div>

      <div className="mt-5">
        <StreakStrip attendance={attendance} />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4">
        {nextClassLabel ? <NextClassLine label={nextClassLabel} /> : <span />}
        <ButtonLink href="/asistencia" variant="link">
          Ver mis días
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </ButtonLink>
      </div>
    </Cristal>
  )
}
