import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Cristal } from '@/views/ui/cristal'

/** Barra de esqueleto: durazno sólido y quieto (sin pulso). */
export function Block({ className }: { className: string }) {
  return <div className={cn('rounded-card bg-peach-200', className)} />
}

/** Marco común: región de estado para lectores de pantalla; todo lo visible es decorativo. */
export function SkeletonFrame({ children }: { children: ReactNode }) {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Cargando</span>
      <div aria-hidden="true">{children}</div>
    </div>
  )
}

/** Fila superior de Inicio: círculo del escudo y saludo (44px), sobre el mismo aire superior que la real. */
function GreetingRow() {
  return (
    <div className="flex h-11 items-center gap-3">
      <div className="size-11 shrink-0 rounded-full bg-peach-200" />
      <Block className="h-6 w-32" />
    </div>
  )
}

/** Cabecera con volver (`ScreenHeader`): círculo de 44px y título. Con `avatar`, el círculo de iniciales de Cuotas. */
function HeaderRow({ avatar = false }: { avatar?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-5 pb-4 pt-[calc(var(--safe-top)+20px)]">
      <div className="size-11 shrink-0 rounded-full bg-peach-200" />
      <Block className="h-6 flex-1 max-w-40" />
      {avatar ? <div className="ml-auto size-14 shrink-0 rounded-full bg-peach-200" /> : null}
    </div>
  )
}

/** Lámina héroe (32px, `p-6`): estado en grande, línea de contexto y, si la pantalla tiene, el botón de 56px. */
function HeroSheet({ action }: { action: boolean }) {
  return (
    <Cristal variant="hero" still>
      <Block className="h-[42px] w-4/5" />
      <Block className="mt-3 h-6 w-3/5" />
      {action ? <div className="mt-6 h-14 w-full rounded-full bg-peach-200" /> : null}
    </Cristal>
  )
}

/** Lámina chica de la racha: llama + cifra, barra, tira de seis círculos y, en Inicio, la línea de próxima clase. */
function StreakSheet({ withLink }: { withLink: boolean }) {
  return (
    <Cristal still>
      <div className="flex items-center gap-3">
        <div className="size-11 shrink-0 rounded-full bg-peach-200" />
        <div className={cn('flex flex-1 flex-col justify-center gap-2', withLink ? 'h-[68px]' : 'h-[47px]')}>
          <Block className="h-6 w-3/5" />
          <Block className="h-4 w-4/5 bg-peach-100" />
        </div>
      </div>
      <div className="mt-4 h-2 rounded-full bg-peach-200" />
      {withLink ? (
        <>
          <div className="mt-5 flex h-[59px] items-end justify-between">
            {[0, 1, 2, 3, 4, 5].map((day) => (
              <div key={day} className="size-10 rounded-full bg-peach-200" />
            ))}
          </div>
          {/* A 390px la línea de próxima clase y «Ver mis días» no entran juntas y la real los apila: 20 + 44px. */}
          <div className="mt-5">
            <Block className="h-5 w-44 bg-peach-100" />
            <div className="flex h-11 items-center">
              <Block className="h-4 w-24 bg-peach-100" />
            </div>
          </div>
        </>
      ) : (
        <Block className="mt-4 h-5 w-44 bg-peach-100" />
      )}
    </Cristal>
  )
}

/** Título de sección con su `mt-2` y su `mb-3`, como `SectionHeading` dentro de las secciones reales. */
function SectionBlock({ children }: { children: ReactNode }) {
  return (
    <div className="mt-2">
      <Block className="mb-3 h-[23px] w-28" />
      {children}
    </div>
  )
}

/** Lámina de lista con filas de alto fijo (`rowHeight`: 68 la fila simple; más alto si lleva chip debajo). */
export function ListSheet({ rows, rowHeight = 'h-[68px]' }: { rows: number; rowHeight?: string }) {
  return (
    <Cristal variant="list" still>
      <div className="divide-y divide-line/70">
        {Array.from({ length: rows }, (_, row) => (
          <div key={row} className={cn('flex items-center gap-3 px-4', rowHeight)}>
            <div className="size-11 shrink-0 rounded-full bg-peach-200" />
            <div className="space-y-2">
              <Block className="h-4 w-28" />
              <Block className="h-3 w-40 bg-peach-100" />
            </div>
          </div>
        ))}
      </div>
    </Cristal>
  )
}

const COLUMN = 'flex flex-col gap-5 px-5'

type SkeletonScreen = 'inicio' | 'cuotas' | 'asistencia'

/**
 * Esqueleto de carga: calca la geometría de la pantalla v3 que viene (mismas `Cristal` sin entrada, mismos 20px de
 * margen, mismos radios y alturas de fila), así que al llegar los datos no hay saltos. Estático a propósito.
 * `inicio`: fila de 44px, héroe con botón, racha y grupo de tres. `cuotas`: volver + avatar, héroe con botón, lista.
 * `asistencia`: volver, selector de integrantes, racha y el mes.
 */
export function ScreenSkeleton({ screen }: { screen: SkeletonScreen }) {
  if (screen === 'cuotas') {
    return (
      <SkeletonFrame>
        <HeaderRow avatar />
        <div className={COLUMN}>
          <HeroSheet action />
          <SectionBlock>
            <ListSheet rows={2} rowHeight="h-[84px]" />
          </SectionBlock>
        </div>
      </SkeletonFrame>
    )
  }

  if (screen === 'asistencia') {
    return (
      <SkeletonFrame>
        <HeaderRow />
        <div className={COLUMN}>
          <div className="-mx-5 flex gap-2 px-5 py-2">
            <div className="h-11 w-24 shrink-0 rounded-full bg-peach-200" />
            <div className="h-11 w-28 shrink-0 rounded-full bg-peach-100" />
          </div>
          <StreakSheet withLink={false} />
          <SectionBlock>
            <Cristal still className="h-[300px]" />
          </SectionBlock>
        </div>
      </SkeletonFrame>
    )
  }

  return (
    <SkeletonFrame>
      <div className={cn(COLUMN, 'pt-[calc(var(--safe-top)+20px)]')}>
        <GreetingRow />
        <HeroSheet action />
        <StreakSheet withLink />
        <SectionBlock>
          <ListSheet rows={3} rowHeight="h-[104px]" />
        </SectionBlock>
      </div>
    </SkeletonFrame>
  )
}
