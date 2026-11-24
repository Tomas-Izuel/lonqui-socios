import { formatDayShort, formatPeriod, type Fee, type GroupMember } from '@lonqui/core'
import { ArrowRight } from 'lucide-react'
import { PayDebt } from '@/views/pago/pay-debt'
import { countLabel, joinMonths, overdueMonths, toPayableDebts } from '@/views/pago/payable'
import { Avatar } from '@/views/ui/avatar'
import { ButtonLink } from '@/views/ui/button'
import { Money } from '@/views/ui/money'
import { Reveal } from '@/views/ui/reveal'
import { ScreenHeader } from '@/views/ui/screen-header'
import { StatusMark } from '@/views/ui/status-mark'
import { Row, Surface, SurfaceList } from '@/views/ui/surface'
import { FeeMark } from './fee-mark'

interface MemberFeesScreenProps {
  member: GroupMember
  /** El responsable paga por todo el grupo; quien no lo es paga solo lo propio (la page lo resuelve). */
  canPay: boolean
  onStartPayment: (memberIds: string[]) => Promise<{ ok: boolean }>
}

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

  return (
    <>
      <ScreenHeader
        backHref="/"
        title={member.isSelf ? 'Mis cuotas' : `Cuotas de ${member.firstName}`}
        trailing={<Avatar initials={member.initials} size="lg" />}
      />

      <div className="px-5">
        <Reveal>
          <section aria-label="Estado" className="flex flex-col gap-1">
            <StatusMark
              status={member.status}
              amountCents={member.status === 'debe' ? member.debtCents : member.status === 'saldo_a_favor' ? member.creditCents : undefined}
              className="text-xl"
            />
            <p className="text-base text-ink-soft">
              {owes
                ? `${countLabel(months.length, 'cuota vencida', 'cuotas vencidas')}: ${joinMonths(months)}.`
                : member.categoryName}
            </p>
          </section>

          {owes && canPay ? (
            <div className="mt-5">
              <PayDebt debts={debts} triggerLabel={triggerLabel} onStart={onStartPayment} />
            </div>
          ) : null}
        </Reveal>

        <section aria-labelledby="suscripcion" className="mt-10">
          <h2 id="suscripcion" className="mb-3 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
            Débito automático
          </h2>
          <Surface>
            <SubscriptionBody member={member} owes={owes} />
            <ButtonLink href="/perfil/suscripciones" variant="quiet" fullWidth className="mt-4">
              Gestionar suscripción
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </ButtonLink>
          </Surface>
        </section>

        <section aria-labelledby="cuotas" className="mt-10">
          <h2 id="cuotas" className="mb-3 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
            Cuotas
          </h2>
          {member.fees.length === 0 ? (
            <Surface>
              <p className="text-base text-ink-soft">
                Todavía no hay cuotas registradas. Cuando el club las genere, las vas a ver acá.
              </p>
            </Surface>
          ) : (
            <SurfaceList>
              {member.fees.map((fee) => (
                <Row
                  key={fee.id}
                  title={formatPeriod(fee.period)}
                  description={feeDetail(fee)}
                  trailing={
                    <span className="flex flex-col items-end gap-1.5">
                      <Money cents={fee.amountCents} className="text-base font-semibold text-ink" />
                      <FeeMark status={fee.status} />
                    </span>
                  }
                />
              ))}
            </SurfaceList>
          )}
        </section>
      </div>
    </>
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
    case 'debe':
      return 'Vencida, sin pagar'
    case 'futura':
      return 'Todavía no vence'
  }
}

function SubscriptionBody({ member, owes }: { member: GroupMember; owes: boolean }) {
  const { subscription } = member

  if (!subscription.active) {
    return (
      <p className="text-base text-ink">
        {member.isSelf ? 'No tenés' : `${member.firstName} no tiene`} el débito automático activado.
      </p>
    )
  }

  return (
    <div>
      <p className="text-base font-semibold text-ink">
        Activo · <Money cents={subscription.amountCents} /> por mes
      </p>
      {subscription.nextChargeOn ? (
        <p className="mt-1 text-sm text-ink-soft">Próximo débito: {formatDayShort(subscription.nextChargeOn)}</p>
      ) : null}
      {subscription.methodLabel ? <p className="text-sm text-ink-soft">{subscription.methodLabel}</p> : null}
      {owes ? (
        <p className="mt-2 text-sm text-ink-soft">La suscripción no cancela la deuda anterior: se paga aparte.</p>
      ) : null}
    </div>
  )
}
