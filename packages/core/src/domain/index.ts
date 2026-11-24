// Tipos del dominio del socio. Dinero en centavos enteros, fechas ISO en
// America/Argentina/Buenos_Aires. Cuando exista la base real, estos tipos se
// derivan de database.types.ts; la forma que ven las pantallas no cambia.

/** Estado de cuenta de UN integrante del grupo familiar. */
export type AccountStatus = 'al_dia' | 'debe' | 'saldo_a_favor'

export type FeeStatus =
  | 'pagada' // pagada (a mano, en caja o por Mercado Pago)
  | 'debita' // la cubre el débito automático del mes en curso
  | 'debe' // vencida y sin pagar
  | 'futura'

export interface Fee {
  id: string
  /** Período 'YYYY-MM'. */
  period: string
  amountCents: number
  status: FeeStatus
  /** Si está pagada: fecha ISO (YYYY-MM-DD) y medio. */
  paidOn?: string
  paidWith?: 'mercado_pago' | 'efectivo' | 'debito_automatico'
}

export interface Subscription {
  active: boolean
  /** Monto mensual en centavos. */
  amountCents: number
  /** Próximo débito (YYYY-MM-DD) si está activa. */
  nextChargeOn?: string
  /** Medio, solo para mostrar ("Visa terminada en 4242"). */
  methodLabel?: string
}

export interface GroupMember {
  id: string
  firstName: string
  lastName: string
  initials: string
  categoryName: string
  /** Quien ve la app y gestiona pagos del grupo. */
  isSelf: boolean
  isMinor: boolean
  status: AccountStatus
  /** Deuda vencida total (centavos). 0 si no debe. */
  debtCents: number
  /** Saldo a favor (centavos). */
  creditCents: number
  subscription: Subscription
  /** Cuotas del año más recientes primero. */
  fees: Fee[]
}

export interface FamilyAccount {
  /** El responsable puede pagar y suscribir por el resto. */
  viewerIsGuardian: boolean
  members: GroupMember[]
  totalDebtCents: number
}

export interface ClassDay {
  /** YYYY-MM-DD */
  date: string
  /** Había clase de su categoría ese día. */
  scheduled: boolean
  attended: boolean
}

export interface Attendance {
  memberId: string
  currentStreak: number
  bestStreak: number
  /** Últimas clases, la más reciente primero. */
  recent: ClassDay[]
  /** Próxima clase, texto ya armado ("Mañana 20:00"). */
  nextClassLabel?: string
}

export interface Profile {
  firstName: string
  lastName: string
  initials: string
  memberNumber: string
  categoryName: string
  email: string
  phone: string
  /** DNI enmascarado para mostrar ("•• ••• 123"). */
  dniMasked: string
  hasPassword: boolean
}

export interface QrToken {
  token: string
  /** ISO del servidor. Informativo: no comparar contra el reloj del celular. */
  expiresAt: string
  /** Vida del token en ms (60 s). El vencimiento local se calcula desde la recepción: recibido + ttlMs. */
  ttlMs: number
}

export interface PortalSnapshot {
  profile: Profile
  account: FamilyAccount
  /** Asistencia por integrante (clave: GroupMember.id). */
  attendance: Record<string, Attendance>
}
