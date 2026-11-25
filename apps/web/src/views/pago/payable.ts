import { formatPeriod, type GroupMember } from '@lonqui/core'
import { memberLabel } from '@/views/ui/member-label'

/** Lo que se puede pagar de un integrante: solo deuda vencida, nunca un monto libre. */
export interface PayableDebt {
  memberId: string
  /** "Vos" para el propio socio, el nombre de pila para el resto del grupo. */
  name: string
  amountCents: number
  /** Meses vencidos, del más viejo al más nuevo, ya escritos ("Octubre", "Noviembre"). */
  months: string[]
  hasSubscription: boolean
}

const list = new Intl.ListFormat('es-AR', { style: 'long', type: 'conjunction' })

/** "Octubre y Noviembre". */
export function joinMonths(months: string[]): string {
  return list.format(months)
}

/** Nombre del mes sin el año ("Noviembre 2026" -> "Noviembre"). */
export function monthName(period: string): string {
  return formatPeriod(period).split(' ')[0] ?? ''
}

export function overdueMonths(member: GroupMember): string[] {
  return member.fees
    .filter((fee) => fee.status === 'debe')
    .map((fee) => fee.period)
    .sort()
    .map(monthName)
}

export function toPayableDebts(members: GroupMember[]): PayableDebt[] {
  return members
    .filter((member) => member.debtCents > 0)
    .map((member) => ({
      memberId: member.id,
      name: memberLabel(member),
      amountCents: member.debtCents,
      months: overdueMonths(member),
      hasSubscription: member.subscription.active,
    }))
}

export function countLabel(n: number, one: string, many: string): string {
  return n === 1 ? `1 ${one}` : `${n} ${many}`
}
