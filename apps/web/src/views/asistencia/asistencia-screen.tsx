'use client'

import { formatPeriod, type Attendance, type GroupMember } from '@lonqui/core'
import { CalendarDays } from 'lucide-react'
import { motion } from 'motion/react'
import { useId, useState } from 'react'
import { cn } from '@/lib/cn'
import { DURATION, EASE_OUT_EXPO } from '@/lib/motion'
import { countLabel } from '@/views/pago/payable'
import { useMotionPreference } from '@/views/shell/motion-preference'
import { memberLabel } from '@/views/ui/member-label'
import { Reveal } from '@/views/ui/reveal'
import { ScreenHeader } from '@/views/ui/screen-header'
import { Surface } from '@/views/ui/surface'
import { classState, MonthGrid } from './month-grid'

interface AsistenciaScreenProps {
  members: GroupMember[]
  /** Asistencia por integrante (clave: id). */
  attendance: Record<string, Attendance>
  /** Hoy en zona argentina, 'YYYY-MM-DD'. */
  todayIso: string
}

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
        <p className="px-5 text-base text-ink-soft">
          Todavía no hay socios vinculados a tu cuenta. Cuando el club los vincule, vas a ver sus clases acá.
        </p>
      </>
    )
  }

  const data = attendance[active.id]

  return (
    <>
      <ScreenHeader title="Mis días" backHref="/" />

      <div className="px-5">
        <Reveal>
          {members.length > 1 ? (
            <fieldset className="-mx-5 mb-6 min-w-0">
              <legend className="sr-only">Integrante</legend>
              <div className="flex gap-2 overflow-x-auto px-5 pb-1">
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
                          'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-5 text-[15px] font-semibold transition-colors duration-150',
                          'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink',
                          checked
                            ? 'border-ink bg-ink text-white'
                            : 'border-line-strong bg-surface text-ink hover:bg-hover',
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

          <motion.div
            key={active.id}
            initial={switched && !reduced ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT_EXPO }}
          >
            <MemberDays member={active} data={data} todayIso={todayIso} />
          </motion.div>
        </Reveal>
      </div>
    </>
  )
}

function MemberDays({ member, data, todayIso }: { member: GroupMember; data: Attendance | undefined; todayIso: string }) {
  const month = todayIso.slice(0, 7)
  const monthDays = (data?.recent ?? [])
    .filter((day) => day.scheduled && day.date.startsWith(month))
    .sort((a, b) => a.date.localeCompare(b.date))
  const held = monthDays.filter((day) => classState(day, todayIso) !== 'proxima')
  const came = held.filter((day) => day.attended).length

  const who = memberLabel(member)

  if (!data || data.recent.length === 0) {
    return (
      <p className="text-base text-ink-soft">
        {member.isSelf ? 'Todavía no hay clases registradas.' : `Todavía no hay clases registradas para ${member.firstName}.`}{' '}
        Cuando haya una, la racha empieza a contar.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="racha">
        <h2 id="racha" className="sr-only">
          Racha
        </h2>
        <p className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
          {data.currentStreak > 0 ? (
            <>
              {member.isSelf ? 'Venís con' : `${who} viene con`} <span className="num">{data.currentStreak}</span>{' '}
              {data.currentStreak === 1 ? 'clase seguida' : 'clases seguidas'}
            </>
          ) : (
            `${member.isSelf ? 'Tu' : 'La'} racha ${member.isSelf ? '' : `de ${who} `}arranca en la próxima clase`
          )}
        </p>
        <p className="mt-2 text-base text-ink-soft">
          {data.bestStreak > 0
            ? `${member.isSelf ? 'Tu' : 'La'} mejor racha ${member.isSelf ? '' : `de ${who} `}fue de ${countLabel(data.bestStreak, 'clase', 'clases')}.`
            : 'Todavía no hay una mejor racha para comparar.'}
        </p>
        <p className="mt-4 flex items-center gap-2 text-base text-ink">
          <CalendarDays aria-hidden="true" className="size-5 shrink-0 text-ink-soft" strokeWidth={1.75} />
          {data.nextClassLabel ? (
            <span>
              Próxima clase: <span className="font-semibold">{data.nextClassLabel}</span>
            </span>
          ) : (
            <span className="text-ink-soft">Todavía no hay una próxima clase cargada.</span>
          )}
        </p>
      </section>

      <section aria-labelledby="mes">
        <h2 id="mes" className="mb-1 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
          {formatPeriod(month)}
        </h2>
        <p className="mb-3 px-1 text-base text-ink-soft">
          {held.length === 0
            ? 'Este mes todavía no hubo clases.'
            : `${member.isSelf ? 'Viniste' : `${who} vino`} a ${came} de ${countLabel(held.length, 'clase', 'clases')} este mes.`}
        </p>
        {monthDays.length > 0 ? (
          <Surface>
            <MonthGrid days={monthDays} todayIso={todayIso} />
          </Surface>
        ) : null}
      </section>
    </div>
  )
}
