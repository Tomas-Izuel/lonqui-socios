import { cn } from '@/lib/cn'

function Block({ className }: { className: string }) {
  return <div aria-hidden="true" className={cn('rounded-card bg-[#efefec]', className)} />
}

/**
 * Esqueleto de carga genérico de las pantallas del socio: una frase grande, un
 * botón y una lista. Estático a propósito (sin pulso): no suma movimiento.
 */
export function ScreenSkeleton({ withAction = false }: { withAction?: boolean }) {
  return (
    <div role="status" aria-busy="true" className="px-5 pt-[calc(var(--safe-top)+20px)]">
      <span className="sr-only">Cargando</span>
      <Block className="h-5 w-28" />
      <Block className="mt-8 h-11 w-4/5" />
      <Block className="mt-3 h-5 w-3/5" />
      {withAction ? <Block className="mt-6 h-13 w-full rounded-full" /> : null}
      <Block className="mt-10 h-44 w-full" />
    </div>
  )
}
