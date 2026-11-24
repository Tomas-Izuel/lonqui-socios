import type { Attendance, FamilyAccount, GroupMember } from '@lonqui/core'
import { ArrowRight, Check } from 'lucide-react'
import { PayDebt } from '@/views/pago/pay-debt'
import { countLabel, toPayableDebts } from '@/views/pago/payable'
import { Avatar } from '@/views/ui/avatar'
import { ButtonLink } from '@/views/ui/button'
import { Escudo } from '@/views/ui/escudo'
import { Money } from '@/views/ui/money'
import { Reveal } from '@/views/ui/reveal'
import { Row, Surface, SurfaceList } from '@/views/ui/surface'
import { StatusMark } from '@/views/ui/status-mark'
import { StreakStrip } from './streak-strip'

interface InicioScreenProps {
  firstName: string
  account: FamilyAccount
  /** Asistencia por integrante (clave: id). */
  attendance: Record<string, Attendance>
  /** Solo el responsable del grupo paga por los demás; el resto paga lo suyo. */
  viewerIsGuardian: boolean
  onStartPayment: (memberIds: string[]) => Promise<{ ok: boolean }>
}

const STRIP_LENGTH = 8

export function InicioScreen({ firstName, account, attendance, viewerIsGuardian, onStartPayment }: InicioScreenProps) {
  const { members, totalDebtCents } = account
  const owes = totalDebtCents > 0
  const debts = toPayableDebts(viewerIsGuardian ? members : members.filter((member) => member.isSelf))
  const self = members.find((member) => member.isSelf) ?? members[0]
  const selfAttendance = self ? attendance[self.id] : undefined

  return (
    <div className="px-5 pt-[calc(var(--safe-top)+20px)]">
      <Reveal>
        <div className="flex items-center justify-between gap-4">
          <p className="text-base font-medium text-ink-soft">Hola, {firstName}</p>
          <Escudo size="sm" />
        </div>

        <section aria-labelledby="estado" className="mt-8">
          <h1
            id="estado"
            className="text-[40px] font-bold leading-[1.04] tracking-[-0.035em] text-ink"
          >
            {owes ? (
              <>
                Debés <Money cents={totalDebtCents} />
              </>
            ) : (
              <>
                <Check aria-hidden="true" className="mr-2 inline size-9 align-[-0.1em]" strokeWidth={2.25} />
                Estás al día
              </>
            )}
          </h1>
          <p className="mt-3 text-base text-ink-soft">{statusDescription(members, owes)}</p>
          {owes && debts.length > 0 ? (
            <div className="mt-6">
              <PayDebt debts={debts} triggerLabel="Pagar lo que debo" onStart={onStartPayment} />
            </div>
          ) : null}
        </section>
      </Reveal>

      <Reveal delay={90} distance={10}>
        <section aria-labelledby="grupo" className="mt-10">
          <h2 id="grupo" className="mb-3 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
            {members.length > 1 ? 'Tu grupo familiar' : 'Tu cuenta'}
          </h2>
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
                  key={member.id}
                  href={`/cuotas/${member.id}`}
                  leading={<Avatar initials={member.initials} />}
                  title={member.firstName}
                  description={member.isSelf ? `${member.categoryName} · vos` : member.categoryName}
                  trailing={
                    <StatusMark
                      status={member.status}
                      amountCents={member.status === 'debe' ? member.debtCents : member.status === 'saldo_a_favor' ? member.creditCents : undefined}
                    />
                  }
                />
              ))}
            </SurfaceList>
          )}
        </section>

        <section aria-labelledby="racha" className="mt-10">
          <h2 id="racha" className="mb-3 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
            Tu racha
          </h2>
          <Surface>
            <StreakBody attendance={selfAttendance} />
          </Surface>
        </section>
      </Reveal>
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

function StreakBody({ attendance }: { attendance: Attendance | undefined }) {
  if (!attendance || attendance.recent.length === 0) {
    return (
      <p className="text-base text-ink-soft">
        Todavía no hay clases registradas. Cuando vayas a la primera, empieza tu racha.
      </p>
    )
  }

  const { currentStreak, bestStreak, nextClassLabel } = attendance
  const days = attendance.recent.slice(0, STRIP_LENGTH).reverse()

  return (
    <>
      <p className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
        {currentStreak > 0 ? (
          <>
            <span className="num">{currentStreak}</span> {currentStreak === 1 ? 'clase seguida' : 'clases seguidas'}
          </>
        ) : (
          'Tu racha arranca en la próxima clase'
        )}
      </p>
      <p className="mt-1 text-sm text-ink-soft">
        {bestStreak > 0 ? `Tu mejor racha fue de ${countLabel(bestStreak, 'clase', 'clases')}.` : 'Todavía no tenés una mejor racha.'}
      </p>

      <div className="mt-5">
        <StreakStrip days={days} />
      </div>

      {nextClassLabel ? <p className="mt-5 text-sm text-ink-soft">Próxima clase: {nextClassLabel}</p> : null}

      <ButtonLink href="/asistencia" variant="link" className="mt-1 -ml-1">
        Ver mis días
        <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
      </ButtonLink>
    </>
  )
}
