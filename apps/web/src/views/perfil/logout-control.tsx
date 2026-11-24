'use client'

import { LogOut } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button } from '@/views/ui/button'
import { Sheet } from '@/views/ui/sheet'
import { SubmitButton } from './submit-button'

interface LogoutControlProps {
  /** Server Action que cierra la sesión. */
  signOut: () => Promise<void>
  /** Si tiene contraseña, el aviso la nombra entre las formas de volver a entrar. */
  hasPassword: boolean
}

/** "Cerrar sesión" con confirmación: la sesión no vence, así que cerrarla es una decisión que se explica. */
export function LogoutControl({ signOut, hasPassword }: LogoutControlProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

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
        <form action={signOut} method="post" className="pt-2">
          <p className="text-base text-ink-soft">
            {hasPassword
              ? 'Para volver a entrar vas a necesitar tu contraseña, un código o un enlace del club.'
              : 'Para volver a entrar vas a necesitar un código o un enlace del club.'}
          </p>
          <div className="mt-6 flex flex-col gap-3">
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
