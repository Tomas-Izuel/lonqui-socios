import type { FamilyAccount } from '@lonqui/core'
import { Reveal } from '@/views/ui/reveal'
import { ScreenHeader } from '@/views/ui/screen-header'
import { Surface } from '@/views/ui/surface'
import type { FormAction } from './form-state'
import { manageableMembers } from './subscription-summary'
import { SubscriptionsList } from './subscriptions-list'

interface SuscripcionesScreenProps {
  account: FamilyAccount
  subscribe: FormAction
  cancel: FormAction
}

/**
 * Suscripciones. El responsable ve a todo el grupo; quien no lo es, solo la suya.
 * La regla de pagos va arriba, en una frase: es lo que más se malentiende.
 */
export function SuscripcionesScreen({ account, subscribe, cancel }: SuscripcionesScreenProps) {
  const members = manageableMembers(account)
  const single = members.length === 1

  return (
    <>
      <ScreenHeader title="Suscripciones" backHref="/perfil" />
      <Reveal className="space-y-5 px-5">
        <p className="text-base text-ink-soft">
          La suscripción se encarga de la cuota mensual. La deuda anterior se paga aparte.
          {single ? '' : ' Cada integrante se suscribe por separado.'}
        </p>
        {members.length > 0 ? (
          <SubscriptionsList members={members} subscribe={subscribe} cancel={cancel} />
        ) : (
          <Surface>
            <p className="text-base text-ink-soft">
              Todavía no hay integrantes para suscribir. Si falta alguien, hablá con la Comisión.
            </p>
          </Surface>
        )}
      </Reveal>
    </>
  )
}
