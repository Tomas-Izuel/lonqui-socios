'use client'

import { LogOut } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button } from '@/views/ui/button'
import { useIsDemo } from '@/views/shell/demo-context'
import { Sheet } from '@/views/ui/sheet'
import { SubmitButton } from './submit-button'

interface LogoutControlProps {
  /** Server Action que cierra la sesión. */
  signOut: () => Promise<void>
  /** El aviso nombra solo las formas de volver a entrar que esta cuenta realmente tiene. */
  hasPassword: boolean
  hasVerifiedEmail: boolean
}

/** "tu contraseña, un código a tu email o un enlace nuevo de la Comisión": el enlace siempre existe. */
function entryMeans(hasPassword: boolean, hasVerifiedEmail: boolean): string {
  const means = [
    ...(hasPassword ? ['tu contraseña'] : []),
    ...(hasVerifiedEmail ? ['un código a tu email'] : []),
    'un enlace nuevo de la Comisión',
  ]
  return means.length === 1 ? (means[0] ?? '') : `${means.slice(0, -1).join(', ')} o ${means[means.length - 1]}`
}

/** "Cerrar sesión" con confirmación: la sesión no vence, así que cerrarla es una decisión que se explica. */
export function LogoutControl({ signOut, hasPassword, hasVerifiedEmail }: LogoutControlProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  // En la demo cerrar sesión solo vuelve al inicio: el aviso de cómo volver a entrar sería mentira.
  const demo = useIsDemo()

  return (
    <>
      <Button ref={triggerRef} variant="quiet" size="lg" fullWidth onClick={() => setOpen(true)}>
        <LogOut aria-hidden="true" className="size-5" strokeWidth={1.75} />
        Cerrar sesión
      </Button>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="¿Cerrar sesión?"
        closeLabel="Cerrar este aviso"
        returnFocusRef={triggerRef}
      >
        <form action={signOut} className="pt-2">
          {demo ? null : (
            <p className="text-base text-ink-soft">
              Para volver a entrar vas a necesitar {entryMeans(hasPassword, hasVerifiedEmail)}.
            </p>
          )}
          <div className={demo ? 'flex flex-col gap-3' : 'mt-6 flex flex-col gap-3'}>
            <SubmitButton variant="ink">Cerrar sesión</SubmitButton>
            <Button variant="quiet" size="lg" fullWidth onClick={() => setOpen(false)}>
              Cancelar
            </Button>
          </div>
        </form>
      </Sheet>
    </>
  )
}
