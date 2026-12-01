'use client'

import type { GroupMember } from '@lonqui/core'
import { formatDayShort } from '@lonqui/core'
import { CircleOff, Repeat } from 'lucide-react'
import { useRef, useState } from 'react'
import { Avatar } from '@/views/ui/avatar'
import { EstadoChip } from '@/views/ui/estado-chip'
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
                {member.subscription.active && member.subscription.nextChargeOn ? (
                  <span className="block">Próximo débito: {formatDayShort(member.subscription.nextChargeOn)}</span>
                ) : null}
                {/* Chips debajo del nombre, en una fila que baja entera si no entran (320px); cada chip es un bloque que no se parte. */}
                <span className="mt-1.5 flex flex-wrap gap-1.5">
                  {member.subscription.active ? (
                    <EstadoChip estado="pagada" icon={Repeat} className="whitespace-nowrap">
                      Activa
                    </EstadoChip>
                  ) : (
                    <EstadoChip estado="neutral" icon={CircleOff} className="whitespace-nowrap">
                      Sin suscripción
                    </EstadoChip>
                  )}
                  {member.status === 'debe' ? (
                    <StatusMark status="debe" amountCents={member.debtCents} className="whitespace-nowrap" />
                  ) : null}
                </span>
              </>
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
