/** "Vos" para el propio socio, el nombre de pila para el resto del grupo. */
export function memberLabel(member: { isSelf: boolean; firstName: string }): string {
  return member.isSelf ? 'Vos' : member.firstName
}
