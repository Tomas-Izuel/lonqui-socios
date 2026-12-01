import type { Attendance, ClassDay, Fee, FamilyAccount, GroupMember, Profile, QrToken } from '../domain'
import type { PortalData } from './port'

// DATOS SINTÉTICOS. Nombres y números inventados, claramente falsos.

/** "Hoy" en zona argentina, para que la muestra siga vigente al cambiar el mes. */
const TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }).format(new Date())

function fee(period: string, status: Fee['status'], amountCents = 2_000_000, extra: Partial<Fee> = {}): Fee {
  return { id: `fee-${period}`, period, amountCents, status, ...extra }
}

const paid = (period: string, day: string, with_: Fee['paidWith'] = 'mercado_pago') =>
  fee(period, 'pagada', 2_000_000, { paidOn: `${period}-${day}`, paidWith: with_ })

const members: GroupMember[] = [
  {
    id: 'm-ejemplo-1',
    firstName: 'Laura',
    lastName: 'Ejemplo',
    initials: 'LE',
    categoryName: 'Adultos',
    isSelf: true,
    isMinor: false,
    status: 'al_dia',
    debtCents: 0,
    creditCents: 0,
    subscription: { active: true, amountCents: 2_000_000, nextChargeOn: '2026-12-05', methodLabel: 'Visa terminada en 0000' },
    fees: [
      fee('2026-12', 'futura'),
      fee('2026-11', 'debita'),
      paid('2026-10', '04', 'debito_automatico'),
      paid('2026-09', '04', 'debito_automatico'),
      paid('2026-08', '06', 'debito_automatico'),
    ],
  },
  {
    id: 'm-ejemplo-2',
    firstName: 'Mateo',
    lastName: 'Ejemplo',
    initials: 'ME',
    categoryName: 'Sub-13',
    isSelf: false,
    isMinor: true,
    status: 'debe',
    debtCents: 4_000_000,
    creditCents: 0,
    subscription: { active: false, amountCents: 2_000_000 },
    fees: [
      fee('2026-12', 'futura'),
      fee('2026-11', 'debe'),
      fee('2026-10', 'debe'),
      paid('2026-09', '12', 'efectivo'),
      paid('2026-08', '09', 'efectivo'),
    ],
  },
  {
    id: 'm-ejemplo-3',
    firstName: 'Sofía',
    lastName: 'Ejemplo',
    initials: 'SE',
    categoryName: 'Sub-16',
    isSelf: false,
    isMinor: true,
    status: 'saldo_a_favor',
    debtCents: 0,
    creditCents: 1_000_000,
    subscription: { active: false, amountCents: 2_000_000 },
    fees: [
      fee('2026-12', 'futura'),
      paid('2026-11', '02'),
      paid('2026-10', '03'),
      paid('2026-09', '03'),
      paid('2026-08', '05'),
    ],
  },
]

const account: FamilyAccount = {
  viewerIsGuardian: true,
  members,
  totalDebtCents: members.reduce((n, m) => n + m.debtCents, 0),
}

const profile: Profile = {
  firstName: 'Laura',
  lastName: 'Ejemplo',
  initials: 'LE',
  memberNumber: '000123',
  categoryName: 'Adultos',
  email: 'laura@ejemplo.test',
  phone: '+54 9 11 0000 0000',
  dniMasked: '•• ••• 123',
  hasPassword: false,
}

function addDays(iso: string, delta: number): string {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number]
  return new Date(Date.UTC(y, m - 1, d + delta)).toISOString().slice(0, 10)
}

const CLASS_WEEKDAYS = [1, 3, 5]
const isClassDay = (iso: string) => CLASS_WEEKDAYS.includes(new Date(`${iso}T00:00:00Z`).getUTCDay())

/** "Mañana 20:00" / "Miércoles 20:00": sale de la misma grilla lun/mié/vie, así que coincide con el día que marca la tira. */
function nextClassLabelFrom(today: string): string {
  let offset = 1
  while (!isClassDay(addDays(today, offset))) offset++
  const weekday = new Intl.DateTimeFormat('es-AR', { weekday: 'long', timeZone: 'UTC' }).format(new Date(`${addDays(today, offset)}T00:00:00Z`))
  return `${offset === 1 ? 'Mañana' : weekday.charAt(0).toUpperCase() + weekday.slice(1)} 20:00`
}

/** Lun/mié/vie hacia atrás desde hoy. `pattern` marca asistencia (true) o falta (false) de la más reciente a la más vieja. */
function buildRecent(pattern: boolean[]): ClassDay[] {
  const out: ClassDay[] = []
  let cursor = addDays(TODAY, -1)
  for (const attended of pattern) {
    while (!isClassDay(cursor)) cursor = addDays(cursor, -1)
    out.push({ date: cursor, scheduled: true, attended })
    cursor = addDays(cursor, -1)
  }
  return out
}

function streakOf(recent: ClassDay[]): number {
  let n = 0
  for (const d of recent) {
    if (!d.attended) break
    n++
  }
  return n
}

function attendanceFor(memberId: string, pattern: boolean[], best: number): Attendance {
  const recent = buildRecent(pattern)
  return {
    memberId,
    currentStreak: streakOf(recent),
    bestStreak: best,
    recent,
    nextClassLabel: nextClassLabelFrom(TODAY),
  }
}

const attendance: Record<string, Attendance> = {
  'm-ejemplo-1': attendanceFor('m-ejemplo-1', [true, true, true, true, true, false, true, true, true, true, false, true], 9),
  'm-ejemplo-2': attendanceFor('m-ejemplo-2', [true, false, true, true, false, true, true, true, false, true, true, true], 6),
  'm-ejemplo-3': attendanceFor('m-ejemplo-3', [false, true, true, true, true, true, true, true, true, true, false, true], 11),
}

const delay = <T,>(value: T, ms = 120) => new Promise<T>((r) => setTimeout(() => r(value), ms))

export const sampleData: PortalData = {
  getProfile: () => delay(profile),
  getAccount: () => delay(account),
  getAttendance: (memberId) => delay(attendance[memberId] ?? attendance['m-ejemplo-1']!),
  issueQr: () => {
    const token: QrToken = {
      token: `MUESTRA-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
      expiresAt: new Date(Date.now() + 60_000).toISOString(),
      ttlMs: 60_000,
    }
    return delay(token, 60)
  },
}
