import { formatDayShort, formatPeriod, type Fee, type GroupMember } from '@lonqui/core'
import { ArrowRight } from 'lucide-react'
import { PayDebt, type StartPayment } from '@/views/pago/pay-debt'
import { countLabel, joinMonths, monthName, overdueMonths, toPayableDebts } from '@/views/pago/payable'
import { Avatar } from '@/views/ui/avatar'
import { ButtonLink } from '@/views/ui/button'
import { Cristal } from '@/views/ui/cristal'
import { Money } from '@/views/ui/money'
import { ScreenHeader } from '@/views/ui/screen-header'
import { SectionHeading } from '@/views/ui/section-heading'
import { Row, SurfaceList } from '@/views/ui/surface'
import { FeeMark } from './fee-mark'

interface MemberFeesScreenProps {
  member: GroupMember
  /** El responsable paga por todo el grupo; quien no lo es paga solo lo propio (la page lo resuelve). */
  canPay: boolean
  onStartPayment: StartPayment
}

/** Las láminas de abajo entran juntas, un escalón después de la héroe. */
const FOLLOW_DELAY = 120

const PAID_WITH: Record<NonNullable<Fee['paidWith']>, string> = {
  mercado_pago: 'Mercado Pago',
  efectivo: 'Efectivo en el club',
  debito_automatico: 'Débito automático',
}

export function MemberFeesScreen({ member, canPay, onStartPayment }: MemberFeesScreenProps) {
  const debts = toPayableDebts([member])
  const owes = member.debtCents > 0
  const months = overdueMonths(member)
  const triggerLabel = member.isSelf ? 'Pagar lo que debo' : `Pagar lo que debe ${member.firstName}`
  // Lo vencido va aparte, con su total, para que nadie sume de cabeza; el resto sigue en su orden.
  const dueFees = member.fees.filter((fee) => fee.status === 'debe')
  const otherFees = owes ? member.fees.filter((fee) => fee.status !== 'debe') : member.fees

  return (
    <>
      <ScreenHeader
        backHref="/"
        // El título baja a la escala de sección: el que manda en la pantalla es el estado.
        secondary
        title={member.isSelf ? 'Mis cuotas' : `Cuotas de ${member.firstName}`}
        trailing={<Avatar initials={member.initials} size="lg" />}
      />

      <div className="flex flex-col gap-5 px-5">
        <Cristal variant="hero" aria-label="Estado">
          <p className="text-display text-balance">{statusLine(member)}</p>
          <p className="mt-3 text-base text-ink-soft">
            {owes ? `${countLabel(months.length, 'cuota vencida', 'cuotas vencidas')}: ${joinMonths(months)}.` : member.categoryName}
          </p>
          {owes && canPay ? <PayDebt debts={debts} triggerLabel={triggerLabel} onStart={onStartPayment} className="mt-6" /> : null}
        </Cristal>

        {owes ? (
          <section aria-labelledby="vencidas" className="mt-2">
            <SectionHeading id="vencidas">Lo que se debe</SectionHeading>
            <SurfaceList still={false} delay={FOLLOW_DELAY}>
              {dueFees.map((fee) => (
                <FeeRow key={fee.id} fee={fee} />
              ))}
              <li className="flex items-center justify-between gap-4 bg-peach-100/80 px-4 py-4">
                <span className="text-base font-semibold text-ink">Total que se debe</span>
                <Money cents={member.debtCents} className="text-xl font-bold text-ink" />
              </li>
            </SurfaceList>
          </section>
        ) : null}

        <section aria-labelledby="suscripcion" className={owes ? undefined : 'mt-2'}>
          <SectionHeading id="suscripcion">Débito automático</SectionHeading>
          <Cristal still={false} delay={FOLLOW_DELAY}>
            <SubscriptionBody member={member} owes={owes} />
            <ButtonLink href="/perfil/suscripciones" variant="quiet" fullWidth className="mt-4">
              Gestionar suscripción
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </ButtonLink>
          </Cristal>
        </section>

        <section aria-labelledby="cuotas">
          <SectionHeading id="cuotas">{owes ? 'Las demás cuotas' : 'Cuotas'}</SectionHeading>
          {otherFees.length === 0 ? (
            <Cristal still={false} delay={FOLLOW_DELAY}>
              <p className="text-base text-ink-soft">
                {owes
                  ? 'No hay otras cuotas registradas.'
                  : 'Todavía no hay cuotas registradas. Cuando el club las genere, las vas a ver acá.'}
              </p>
            </Cristal>
          ) : (
            <SurfaceList still={false} delay={FOLLOW_DELAY}>
              {otherFees.map((fee) => (
                <FeeRow key={fee.id} fee={fee} />
              ))}
            </SurfaceList>
          )}
        </section>
      </div>
    </>
  )
}

/** El estado en la escala display, hablado en la persona que corresponde (vos / el nombre). */
function statusLine(member: GroupMember) {
  switch (member.status) {
    case 'debe':
      return (
        <>
          {member.isSelf ? 'Debés' : 'Debe'} <Money cents={member.debtCents} />
        </>
      )
    case 'saldo_a_favor':
      return (
        <>
          {member.isSelf ? 'Tenés' : 'Tiene'} <Money cents={member.creditCents} /> a favor
        </>
      )
    case 'al_dia':
      return member.isSelf ? 'Estás al día' : 'Está al día'
  }
}

function FeeRow({ fee }: { fee: Fee }) {
  const detail = feeDetail(fee)

  return (
    <Row
      title={formatPeriod(fee.period)}
      // El estado va debajo del período y no a la derecha: junto al monto le quita el lugar al título en 320px.
      description={
        <>
          {detail ? <span className="num block">{detail}</span> : null}
          <FeeMark status={fee.status} className="mt-1.5" />
        </>
      }
      trailing={<Money cents={fee.amountCents} className="text-xl font-bold text-ink" />}
    />
  )
}

function feeDetail(fee: Fee): string | undefined {
  switch (fee.status) {
    case 'pagada': {
      const when = fee.paidOn ? `el ${formatDayShort(fee.paidOn)}` : ''
      const how = fee.paidWith ? PAID_WITH[fee.paidWith] : ''
      return [`Pagada ${when}`.trim(), how].filter(Boolean).join(' · ')
    }
    case 'debita':
      return 'La cubre el débito automático'
    // Sin detalle: el estado "Vencida" ya lo dice.
    case 'debe':
      return undefined
    case 'futura':
      return 'Todavía no vence'
  }
}

function SubscriptionBody({ member, owes }: { member: GroupMember; owes: boolean }) {
  const { subscription } = member

  if (!subscription.active) {
    return (
      <p className="text-base font-medium text-ink">
        {member.isSelf ? 'No tenés' : `${member.firstName} no tiene`} el débito automático activado.
      </p>
    )
  }

  // Qué cuota cubre el débito: se lee en la fila de la lista, pero acá se dice con todas las letras.
  const covered = member.fees.filter((fee) => fee.status === 'debita').map((fee) => monthName(fee.period))

  return (
    <div>
      <p className="text-base font-bold text-ink">
        Activo · <Money cents={subscription.amountCents} /> por mes
      </p>
      {covered.length > 0 ? <p className="mt-1 text-sm font-medium text-ink">Cubre la cuota de {joinMonths(covered)}.</p> : null}
      {subscription.nextChargeOn ? (
        <p className="mt-1 text-sm text-ink-soft">
          Próximo débito: <span className="num">{formatDayShort(subscription.nextChargeOn)}</span>
        </p>
      ) : null}
      {subscription.methodLabel ? <p className="text-sm text-ink-soft">{subscription.methodLabel}</p> : null}
      {owes ? (
        <p className="mt-2 text-sm font-medium text-ink">La suscripción no cancela la deuda anterior: se paga aparte.</p>
      ) : null}
    </div>
  )
}
