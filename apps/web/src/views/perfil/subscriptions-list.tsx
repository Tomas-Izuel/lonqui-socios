'use client'

import type { GroupMember } from '@lonqui/core'
import { formatDayShort } from '@lonqui/core'
import { Check } from 'lucide-react'
import { useRef, useState } from 'react'
import { Avatar } from '@/views/ui/avatar'
import { Sheet } from '@/views/ui/sheet'
import { Row, SurfaceList } from '@/views/ui/surface'
import type { FormAction } from './form-state'
import { StatusMark } from '@/views/ui/status-mark'
import { SubscriptionSheetBody } from './subscription-sheet-body'

interface SubscriptionsListProps {
  members: GroupMember[]
  subscribe: FormAction
  cancel: FormAction
}

/** Un integrante por fila; cada una abre su propia hoja: la suscripción es un proceso aparte por persona. */
export function SubscriptionsList({ members, subscribe, cancel }: SubscriptionsListProps) {
  // `open` y `activeId` van separados para que el contenido siga ahí mientras la hoja se cierra.
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const active = members.find((member) => member.id === activeId) ?? null

  const close = () => setOpen(false)
  // Fila que abrió la hoja: el foco vuelve a ella aunque el navegador no la haya enfocado al tocarla.
  const openerRef = useRef<HTMLElement | null>(null)

  return (
    <>
      <SurfaceList>
        {members.map((member) => (
          <Row
            key={member.id}
            leading={<Avatar initials={member.initials} />}
            title={`${member.firstName} ${member.lastName}`}
            description={
              <>
                <span className="block">
                  {member.subscription.active
                    ? member.subscription.nextChargeOn
                      ? `Próximo débito: ${formatDayShort(member.subscription.nextChargeOn)}`
                      : 'Suscripción activa'
                    : 'Sin suscripción'}
                </span>
                {member.status === 'debe' ? (
                  <StatusMark status="debe" amountCents={member.debtCents} className="mt-1" />
                ) : null}
              </>
            }
            trailing={
              member.subscription.active ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <Check aria-hidden="true" className="size-4" strokeWidth={2} />
                  Activa
                </span>
              ) : undefined
            }
            chevron
            onClick={(event) => {
              openerRef.current = event.currentTarget
              setActiveId(member.id)
              setOpen(true)
            }}
          />
        ))}
      </SurfaceList>

      <Sheet
        open={open && active !== null}
        onClose={close}
        title={
          active ? (active.subscription.active ? `Suscripción de ${active.firstName}` : `Suscribir a ${active.firstName}`) : ''
        }
        closeLabel="Cerrar"
        returnFocusRef={openerRef}
      >
        {active ? <SubscriptionSheetBody key={active.id} member={active} subscribe={subscribe} cancel={cancel} onClose={close} /> : null}
      </Sheet>
    </>
  )
}
