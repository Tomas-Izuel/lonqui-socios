import type { PortalMe } from '../domain/access'

/**
 * Mapeo puro de lo que devuelve `portal_me` (jsonb, snake_case) a `PortalMe` (camelCase).
 *
 * Dos casos que NO se mezclan:
 * - `raw === null`: la RPC devolvió null SQL, o sea "esta sesión no es una cuenta activa" -> `null`.
 * - cualquier otra forma que no sea la esperada (un desfase de tipos con la base, por ejemplo): se LANZA
 *   `PortalMeShapeError`. Devolver null ahí expulsaría a todos los logueados a /entrar sin dejar rastro.
 * El error lleva solo un código fijo, nunca el contenido (son datos de menores).
 */
export class PortalMeShapeError extends Error {
  readonly code = 'portal_me_shape'
  constructor() {
    super('portal_me_shape')
    this.name = 'PortalMeShapeError'
  }
}

type Obj = Record<string, unknown>
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v)

const RELATIONSHIPS = ['self', 'guardian', 'family'] as const
type Relationship = (typeof RELATIONSHIPS)[number]
const isRelationship = (v: unknown): v is Relationship => RELATIONSHIPS.includes(v as Relationship)

export function mapPortalMe(raw: unknown): PortalMe | null {
  if (raw === null) return null
  if (!isObj(raw)) throw new PortalMeShapeError()
  const { first_name, last_name, has_password, has_verified_email, members } = raw
  if (typeof first_name !== 'string' || typeof last_name !== 'string' || !Array.isArray(members)) {
    throw new PortalMeShapeError()
  }

  const mapped: PortalMe['members'] = []
  for (const m of members) {
    if (!isObj(m)) throw new PortalMeShapeError()
    if (
      typeof m.member_id !== 'number' ||
      typeof m.first_name !== 'string' ||
      typeof m.last_name !== 'string' ||
      !isRelationship(m.relationship)
    ) {
      throw new PortalMeShapeError()
    }
    mapped.push({
      memberId: m.member_id,
      firstName: m.first_name,
      lastName: m.last_name,
      isActive: m.is_active === true,
      familyGroupId: typeof m.family_group_id === 'number' ? m.family_group_id : null,
      relationship: m.relationship,
    })
  }

  return {
    firstName: first_name,
    lastName: last_name,
    hasPassword: has_password === true,
    hasVerifiedEmail: has_verified_email === true,
    members: mapped,
  }
}
