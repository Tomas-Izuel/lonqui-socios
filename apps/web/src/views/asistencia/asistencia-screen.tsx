'use client'

import { formatPeriod, type Attendance, type GroupMember } from '@lonqui/core'
import { motion } from 'motion/react'
import { useId, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { DURATION, EASE_OUT_EXPO } from '@/lib/motion'
import { FlameBadge, NextClassLine, StreakMeter } from '@/views/inicio/streak-strip'
import { countLabel } from '@/views/pago/payable'
import { useMotionPreference } from '@/views/shell/motion-preference'
import { buttonStyles } from '@/views/ui/button'
import { Cristal } from '@/views/ui/cristal'
import { memberLabel } from '@/views/ui/member-label'
import { ScreenHeader } from '@/views/ui/screen-header'
import { SectionHeading } from '@/views/ui/section-heading'
import { classState, MonthGrid } from './month-grid'

interface AsistenciaScreenProps {
  members: GroupMember[]
  /** Asistencia por integrante (clave: id). */
  attendance: Record<string, Attendance>
  /** Hoy en zona argentina, 'YYYY-MM-DD'. */
  todayIso: string
}

/** La lámina de la racha entra sola; el mes entra un escalón después. */
const FOLLOW_DELAY = 120

export function AsistenciaScreen({ members, attendance, todayIso }: AsistenciaScreenProps) {
  const { reduced } = useMotionPreference()
  const groupName = useId()
  const initial = members.find((member) => member.isSelf) ?? members[0]
  const [activeId, setActiveId] = useState(initial?.id)
  // El cross-fade es solo para el cambio de integrante: la primera vez ya está visible.
  const [switched, setSwitched] = useState(false)

  const active = members.find((member) => member.id === activeId) ?? initial

  if (!active) {
    return (
      <>
        <ScreenHeader title="Mis días" backHref="/" />
        <div className="px-5">
          <Cristal>
            <p className="text-base text-ink-soft">
              Todavía no hay socios vinculados a tu cuenta. Cuando el club los vincule, vas a ver sus clases acá.
            </p>
          </Cristal>
        </div>
      </>
    )
  }

  const data = attendance[active.id]
  const hasData = Boolean(data && data.recent.length > 0)

  return (
    <>
      <ScreenHeader title="Mis días" backHref="/" />

      <div className="flex flex-col gap-5 px-5">
        {members.length > 1 ? (
          <fieldset className="-mx-5 min-w-0">
            <legend className="sr-only">Integrante</legend>
            {/* El padding vertical deja lugar a la sombra y al foco, que el scroll horizontal recortaría. */}
            <div className="flex gap-2 overflow-x-auto px-5 py-2">
              {members.map((member) => {
                const checked = member.id === active.id
                return (
                  <label key={member.id} className="shrink-0">
                    <input
                      type="radio"
                      name={groupName}
                      value={member.id}
                      checked={checked}
                      onChange={() => {
                        setSwitched(true)
                        setActiveId(member.id)
                      }}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        buttonStyles({ variant: checked ? 'primary' : 'quiet' }),
                        // Sin desenfoque: el backdrop-filter dentro del scroller horizontal dibuja un rectángulo.
                        !checked && 'backdrop-filter-none bg-white/70',
                        'cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink',
                      )}
                    >
                      {memberLabel(member)}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        ) : null}

        <Swap id={active.id} animate={switched && !reduced}>
          <MemberStreak member={active} data={data} />
        </Swap>

        {hasData && data ? (
          <Swap id={active.id} animate={switched && !reduced}>
            <MemberMonth member={active} data={data} todayIso={todayIso} />
          </Swap>
        ) : null}
      </div>
    </>
  )
}

/** El cross-fade es solo para el cambio de integrante: la primera vez ya está visible. */
function Swap({ id, animate, children }: { id: string; animate: boolean; children: ReactNode }) {
  return (
    <motion.div
      key={id}
      initial={animate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION.base, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  )
}

/** La racha es el estado de esta pantalla: una frase en una línea (donde cabe), la mejor racha y la barra hacia ella. */
function MemberStreak({ member, data }: { member: GroupMember; data: Attendance | undefined }) {
  const who = memberLabel(member)

  if (!data || data.recent.length === 0) {
    return (
      <Cristal>
        <p className="text-base text-ink-soft">
          {member.isSelf ? 'Todavía no hay clases registradas.' : `Todavía no hay clases registradas para ${member.firstName}.`}{' '}
          Cuando haya una, la racha empieza a contar.
        </p>
      </Cristal>
    )
  }

  const { currentStreak, bestStreak, nextClassLabel } = data

  return (
    <Cristal aria-labelledby="racha">
      <div className="flex items-center gap-3">
        <FlameBadge />
        <div className="min-w-0">
          <h2 id="racha" className="text-balance text-heading">
            {currentStreak > 0
              ? `${member.isSelf ? 'Venís con' : `${who} viene con`} ${countLabel(currentStreak, 'clase seguida', 'clases seguidas')}`
              : `${member.isSelf ? 'Tu' : 'La'} racha ${member.isSelf ? '' : `de ${who} `}arranca en la próxima clase`}
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            {bestStreak > 0
              ? `${member.isSelf ? 'Tu' : 'La'} mejor racha ${member.isSelf ? '' : `de ${who} `}fue de ${countLabel(bestStreak, 'clase', 'clases')}`
              : 'Todavía no hay una mejor racha para comparar'}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <StreakMeter current={currentStreak} best={bestStreak} />
      </div>

      <div className="mt-4">
        {nextClassLabel ? (
          <NextClassLine label={nextClassLabel} />
        ) : (
          <p className="text-sm text-ink-soft">Todavía no hay una próxima clase cargada.</p>
        )}
      </div>
    </Cristal>
  )
}

function MemberMonth({ member, data, todayIso }: { member: GroupMember; data: Attendance; todayIso: string }) {
  const month = todayIso.slice(0, 7)
  const monthDays = data.recent
    .filter((day) => day.scheduled && day.date.startsWith(month))
    .sort((a, b) => a.date.localeCompare(b.date))
  const held = monthDays.filter((day) => classState(day, todayIso) !== 'proxima')
  const came = held.filter((day) => day.attended).length
  const who = memberLabel(member)

  return (
    <section aria-labelledby="mes" className="mt-2">
      <SectionHeading id="mes">{formatPeriod(month)}</SectionHeading>
      <Cristal delay={FOLLOW_DELAY}>
        <p className="mb-5 text-base text-ink-soft">
          {held.length === 0
            ? 'Este mes todavía no hubo clases.'
            : `${member.isSelf ? 'Viniste' : `${who} vino`} a ${came} de ${countLabel(held.length, 'clase', 'clases')} este mes.`}
        </p>
        {monthDays.length > 0 ? (
          <>
            <MonthGrid days={monthDays} todayIso={todayIso} />
            <p className="mt-5 text-sm text-ink-soft">Con tilde, vino. Con reloj, próxima clase. Con anillo, hoy. Vacío, no vino.</p>
          </>
        ) : null}
      </Cristal>
    </section>
  )
}
